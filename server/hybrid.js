// Validation for the optional structured first read produced in the browser
// by Firebase AI Logic. The object is user-controlled input, so it is treated
// as an untrusted hint: bounded, normalized, dropped when malformed, and used
// only for the gift being created.

const CATEGORIES = new Set([
  "detail",
  "sign",
  "text",
  "object",
  "layout",
  "lighting",
  "people",
]);
const clamp01 = (v) => Math.min(1, Math.max(0, v));
const cleanText = (v, max) =>
  typeof v === "string" ? v.trim().replace(/\s+/g, " ").slice(0, max) : "";

function cleanObservation(value) {
  if (!value || typeof value !== "object") return null;
  const raw = value;
  const description = cleanText(raw.description, 220);
  if (description.length < 4) return null;
  const bboxRaw = Array.isArray(raw.bbox) ? raw.bbox : [];
  if (
    bboxRaw.length !== 4 ||
    bboxRaw.some((v) => typeof v !== "number" || !Number.isFinite(v))
  )
    return null;
  const bbox = bboxRaw.map((v) => clamp01(Number(v)));
  if (bbox[2] < 0.01 || bbox[3] < 0.01) return null;
  const confidence =
    typeof raw.confidence === "number" && Number.isFinite(raw.confidence)
      ? clamp01(raw.confidence)
      : 0.5;
  return {
    description,
    category: CATEGORIES.has(String(raw.category))
      ? String(raw.category)
      : "object",
    bbox,
    confidence,
    hideSpotPotential: raw.hideSpotPotential === true,
  };
}

/**
 * Accepts either the multipart string or an already-parsed object and returns
 * a canonical `{ version, createdAt, reads }` payload, or null when unusable.
 */
export function sanitizeHybridPayload(input, photoCount) {
  let value = input;
  if (typeof value === "string") {
    if (!value || value.length > 50_000) return null;
    try {
      value = JSON.parse(value);
    } catch {
      return null;
    }
  }
  if (!value || typeof value !== "object" || !Array.isArray(value.reads))
    return null;
  const reads = [];
  const seen = new Set();
  for (const candidate of value.reads.slice(0, 8)) {
    if (!candidate || typeof candidate !== "object") continue;
    const photoIndex = Number(candidate.photoIndex);
    if (
      !Number.isInteger(photoIndex) ||
      photoIndex < 0 ||
      photoIndex >= photoCount ||
      photoIndex > 2 ||
      seen.has(photoIndex)
    )
      continue;
    const observations = (
      Array.isArray(candidate.observations) ? candidate.observations : []
    )
      .map(cleanObservation)
      .filter(Boolean)
      .slice(0, 4);
    if (!observations.length) continue;
    const summary =
      cleanText(candidate.summary, 220) || observations[0].description;
    const placeType = cleanText(candidate.placeType, 80) || null;
    reads.push({
      version: 1,
      photoIndex,
      source: candidate.source === "on_device" ? "on_device" : "in_cloud",
      modelMode: "prefer_on_device",
      summary,
      placeType,
      observations,
      createdAt: cleanText(candidate.createdAt, 40) || new Date().toISOString(),
    });
    seen.add(photoIndex);
    if (reads.length >= 3) break;
  }
  if (!reads.length) return null;
  return { version: 1, createdAt: new Date().toISOString(), reads };
}
