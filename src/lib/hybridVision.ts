import { initializeApp, getApp, getApps } from "@firebase/app";
import {
  initializeAppCheck,
  ReCaptchaEnterpriseProvider,
} from "@firebase/app-check";
import {
  getAI,
  getGenerativeModel,
  GoogleAIBackend,
  InferenceMode,
} from "@firebase/ai";

// Firebase web config is a public client identifier, not a server secret. The
// App Check token/debug token are the sensitive pieces and must never be
// committed. The project was created for the #BuildHybridAI implementation.
const firebaseConfig = {
  projectId: "enigmagift-hybrid-ai",
  appId: "1:921829716574:web:28e66e7a1d16a57d42facf",
  storageBucket: "enigmagift-hybrid-ai.firebasestorage.app",
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "",
  authDomain: "enigmagift-hybrid-ai.firebaseapp.com",
  messagingSenderId: "921829716574",
};

const RECAPTCHA_ENTERPRISE_SITE_KEY =
  "6Le9BjouAAAAAJoOM3hKYiaUY9IRzlIF2IUctKnh";

export type HybridObservationCategory =
  "detail" | "sign" | "text" | "object" | "layout" | "lighting" | "people";

export interface HybridObservation {
  description: string;
  category: HybridObservationCategory;
  bbox: [number, number, number, number];
  confidence: number;
  hideSpotPotential: boolean;
}

export interface HybridPhotoRead {
  version: 1;
  photoIndex: number;
  source: "on_device" | "in_cloud";
  modelMode: "prefer_on_device";
  summary: string;
  placeType: string | null;
  observations: HybridObservation[];
  createdAt: string;
}

type HybridModel = ReturnType<typeof getGenerativeModel>;

let modelPromise: Promise<HybridModel> | null = null;

function appCheckDebugToken(): string | null {
  // Debug tokens are powerful local/judge credentials. They must exist only in
  // development builds; production uses reCAPTCHA Enterprise and must never
  // embed the gitignored debug token merely because it is present locally.
  if (!import.meta.env.DEV) return null;
  const value = import.meta.env.VITE_FIREBASE_APPCHECK_DEBUG_TOKEN;
  return typeof value === "string" && value.trim() ? value.trim() : null;
}

async function hybridModel(): Promise<HybridModel> {
  if (modelPromise) return modelPromise;
  modelPromise = Promise.resolve().then(() => {
    const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

    // App Check is required for Firebase AI Logic. Local development may use a
    // registered debug token supplied through a gitignored env file; production
    // uses the reCAPTCHA Enterprise provider below.
    const debugToken = appCheckDebugToken();
    if (debugToken) {
      (
        self as unknown as { FIREBASE_APPCHECK_DEBUG_TOKEN?: string }
      ).FIREBASE_APPCHECK_DEBUG_TOKEN = debugToken;
    }
    try {
      initializeAppCheck(app, {
        provider: new ReCaptchaEnterpriseProvider(
          RECAPTCHA_ENTERPRISE_SITE_KEY,
        ),
        isTokenAutoRefreshEnabled: true,
      });
    } catch {
      // Vite hot reload can re-enter this module after App Check already exists.
    }

    const ai = getAI(app, { backend: new GoogleAIBackend() });
    return getGenerativeModel(ai, {
      mode: InferenceMode.PREFER_ON_DEVICE,
      onDeviceParams: {
        createOptions: {
          expectedInputs: [
            { type: "text", languages: ["en"] },
            { type: "image" },
          ],
          expectedOutputs: [{ type: "text", languages: ["en"] }],
        },
      },
      inCloudParams: {
        model: "gemini-3.5-flash-lite",
        generationConfig: {
          temperature: 0.2,
          maxOutputTokens: 1024,
          responseMimeType: "application/json",
        },
      },
    });
  });
  return modelPromise;
}

async function downscaleForHybrid(file: File): Promise<Blob> {
  const MAX = 768;
  const bmp = await createImageBitmap(file);
  try {
    const scale = Math.min(1, MAX / Math.max(bmp.width, bmp.height));
    const w = Math.max(1, Math.round(bmp.width * scale));
    const h = Math.max(1, Math.round(bmp.height * scale));
    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("canvas unavailable");
    ctx.drawImage(bmp, 0, 0, w, h);
    const blob = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob((b) => resolve(b), "image/jpeg", 0.82),
    );
    if (!blob) throw new Error("image encoding failed");
    return blob;
  } finally {
    bmp.close();
  }
}

function blobToBase64(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("could not read image"));
    reader.onload = () => {
      const result = typeof reader.result === "string" ? reader.result : "";
      resolve(result.slice(result.indexOf(",") + 1));
    };
    reader.readAsDataURL(blob);
  });
}

const PROMPT = `You are reading one personal photograph for a memory treasure-hunt gift.
Return only one JSON object, with no markdown and no commentary, in exactly this shape:
{
  "placeType": "short neutral place type or null",
  "summary": "one warm but plain sentence naming the most gift-worthy visible detail",
  "observations": [
    {
      "description": "specific visible detail, 8-24 words",
      "category": "detail|sign|text|object|layout|lighting|people",
      "bbox": [x, y, width, height],
      "confidence": 0.0,
      "hideSpotPotential": false
    }
  ]
}
Rules: include 2 to 4 observations; use normalized bbox coordinates from 0 to 1; boxes must be tight around visible details; never identify a person or infer sensitive attributes; do not mention exact location even if a sign reveals it; prefer details someone could recognise later.`;

function extractJson(text: string): unknown {
  const cleaned = text
    .trim()
    .replace(/^```(?:json)?/i, "")
    .replace(/```$/i, "")
    .trim();
  try {
    return JSON.parse(cleaned);
  } catch {
    const start = cleaned.indexOf("{");
    const end = cleaned.lastIndexOf("}");
    if (start >= 0 && end > start)
      return JSON.parse(cleaned.slice(start, end + 1));
    throw new Error("hybrid response was not json");
  }
}

const CATEGORIES = new Set([
  "detail",
  "sign",
  "text",
  "object",
  "layout",
  "lighting",
  "people",
]);
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

function cleanObservation(value: unknown): HybridObservation | null {
  if (!value || typeof value !== "object") return null;
  const raw = value as Record<string, unknown>;
  const description =
    typeof raw.description === "string"
      ? raw.description.trim().replace(/\s+/g, " ")
      : "";
  if (description.length < 8) return null;
  const bboxRaw = Array.isArray(raw.bbox) ? raw.bbox : [];
  if (
    bboxRaw.length !== 4 ||
    bboxRaw.some((v) => typeof v !== "number" || !Number.isFinite(v))
  )
    return null;
  const bbox = bboxRaw.map((v) => clamp01(Number(v))) as [
    number,
    number,
    number,
    number,
  ];
  if (bbox[2] < 0.01 || bbox[3] < 0.01) return null;
  const category = CATEGORIES.has(String(raw.category))
    ? (String(raw.category) as HybridObservationCategory)
    : "object";
  const confidence =
    typeof raw.confidence === "number" && Number.isFinite(raw.confidence)
      ? clamp01(raw.confidence)
      : 0.5;
  return {
    description: description.slice(0, 220),
    category,
    bbox,
    confidence,
    hideSpotPotential: raw.hideSpotPotential === true,
  };
}

function cleanPayload(
  value: unknown,
  photoIndex: number,
  source: HybridPhotoRead["source"],
): HybridPhotoRead {
  if (!value || typeof value !== "object")
    throw new Error("hybrid response was empty");
  const raw = value as Record<string, unknown>;
  const observations = (Array.isArray(raw.observations) ? raw.observations : [])
    .map(cleanObservation)
    .filter((o): o is HybridObservation => !!o)
    .slice(0, 4);
  if (!observations.length)
    throw new Error("hybrid response had no usable observations");
  const summary =
    typeof raw.summary === "string" && raw.summary.trim()
      ? raw.summary.trim().replace(/\s+/g, " ").slice(0, 220)
      : observations[0].description;
  const placeType =
    typeof raw.placeType === "string" && raw.placeType.trim()
      ? raw.placeType.trim().slice(0, 80)
      : null;
  return {
    version: 1,
    photoIndex,
    source,
    modelMode: "prefer_on_device",
    summary,
    placeType,
    observations,
    createdAt: new Date().toISOString(),
  };
}

/**
 * Read one photo through Firebase AI Logic hybrid inference. Chrome uses the
 * built-in on-device multimodal model when available; otherwise the SDK falls
 * back to the cloud model. The response's inferenceSource is preserved because
 * it is product-facing privacy information and contest evidence.
 */
export async function analyzePhotoHybrid(
  file: File,
  photoIndex: number,
): Promise<HybridPhotoRead> {
  const [model, image] = await Promise.all([
    hybridModel(),
    downscaleForHybrid(file),
  ]);
  const data = await blobToBase64(image);
  const result = await model.generateContent([
    { type: "text", text: PROMPT },
    { type: "inlineData", inlineData: { mimeType: "image/jpeg", data } },
  ]);
  const source =
    result.response.inferenceSource === "on_device" ? "on_device" : "in_cloud";
  return cleanPayload(extractJson(result.response.text()), photoIndex, source);
}
