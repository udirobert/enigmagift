# #BuildHybridAI 2026 — active same-day workstream

Deadline: **2026-11-30 at 22:00 UTC / 14:00 PT**. Prize pool: **$30,000**.
Official surface: <https://firebasehybridaihackathon.devpost.com/>.

This note is the operating record for the contest implementation. It is not a
claim that the contest is already won or submitted.

## Product thesis

EnigmaGift's first AI task is deeply personal: reading a handful of the giver's
photos closely enough to build clues from visible details. That makes hybrid
inference a real product fit rather than a sponsor badge:

- when Chrome has the built-in multimodal model available, the first read can
  happen **on the giver's device**;
- when it cannot, Firebase AI Logic uses the cloud fallback;
- the server validates the structured result and does not re-send that photo
  through the legacy server vision chain;
- photos without a usable browser read still use the existing server chain, so
  the product never depends on a Chrome-only capability.

The scope deliberately stays inside the existing creation pipeline. It is not a
separate demo page and it does not bypass payment, privacy, deletion, or review.

## Implemented slice

Implemented on 2026-11-30:

- `src/lib/hybridVision.ts` — lazy-loaded Firebase AI Logic client:
  - `InferenceMode.PREFER_ON_DEVICE`;
  - multimodal on-device create options;
  - cloud fallback model `gemini-3.5-flash-lite`;
  - structured JSON prompt for 2–4 bounded observations with normalized bboxes;
  - response `inferenceSource` preserved as `on_device` or `in_cloud`;
  - defensive local parsing and clipping before anything is uploaded.
- `src/scenes/Door.tsx` — after photos are chosen, up to the first three are
  read sequentially in the background. The small “private first read” panel
  shows progress and, when complete, whether the first read happened on-device
  or in the cloud fallback. Creation is never blocked by this enhancement.
- `src/lib/api.ts` / `src/App.tsx` — completed reads are attached to the real
  multipart creation request as `hybridReads`.
- `server/hybrid.js` — server-side validation: bounded size, matching photo
  indexes, maximum three reads, maximum four observations each, normalized
  bboxes, clipped strings, no trust in browser-supplied extras.
- `server/index.js` + `server/db.js` — validated reads stored in
  `gifts.hybrid_reads` and counted in creation events without storing secrets.
- `server/pipeline.js` — for photos with a valid hybrid read, the pipeline
  consumes that structured read instead of making a duplicate legacy vision
  call; all other photos use the existing provider chain. Cross-image memory
  synthesis, clue derivation, hide spots, review, payment, and delivery remain
  server-side.
- `public/_headers` + API CSP — explicit allowances for Firebase AI Logic,
  Firebase App Check, and the reCAPTCHA Enterprise runtime.
- `server/test/security.test.mjs` — regression coverage that creation accepts
  and stores the bounded hybrid payload; the full security suite passes.

## Firebase/App Check state

Project: `enigmagift-hybrid-ai` (`921829716574`).

Completed setup:

- Firebase web app created.
- `firebasevertexai.googleapis.com` and `generativelanguage.googleapis.com`
  are enabled.
- Firebase AI Logic global config exists.
- App Check reCAPTCHA Enterprise provider is registered for the web app.
- Production score key allows only `enigmagift.pages.dev`.
- A UUIDv4 App Check debug token was created for local/judge testing and is in
  gitignored `.env.local` as `VITE_FIREBASE_APPCHECK_DEBUG_TOKEN`.
- The Firebase web API key and reCAPTCHA site key are public client
  identifiers. The API key is supplied through `VITE_FIREBASE_API_KEY` so the
  repository secret scanner does not confuse it with a private credential. The
  debug token is a secret and must not be committed.

Do not put provider keys, production backend keys, personal photos, or the App
Check debug token in the public repository, Devpost public description, demo
video, screenshots, or test fixtures. The debug token belongs only in private
judge testing instructions if the rules require it.

## Judge-safe local test path

1. Install dependencies: `npm install` and `cd server && npm install`.
2. Create a local `.env.local` with the Firebase web API key and a registered
   App Check debug token: `VITE_FIREBASE_API_KEY=<firebase-web-api-key>` and
   `VITE_FIREBASE_APPCHECK_DEBUG_TOKEN=<registered-uuid-v4>`. The web API key
   is a public client identifier, not a private credential; it is env-supplied
   so repository secret scanning does not confuse it with one.
3. Start the web app: `npm run dev`.
4. Open the local URL in Chrome, choose one to three ordinary non-sensitive
   test photos, and watch the “private first read” panel.
5. In Chrome with the built-in multimodal model available, the source should
   say the read happened on-device. Otherwise the same flow should complete
   through the cloud fallback.
6. Build the trail. The browser sends only structured observations, not extra
   prompt text or credentials. The server can still fall back to its legacy
   vision chain for photos without a hybrid read.
7. Useful checks: browser network panel shows the Firebase AI Logic request
   with the hybrid client tag; server events count `hybrid_read_received`;
   observations carry `readOrigin: firebase_ai_logic_hybrid` and an
   `inferenceSource`.

## Honest significant-update narrative

EnigmaGift existed before the contest window as a working product prototype.
The contest-day update is the hybrid first-read architecture described above:
browser-side Firebase AI Logic inference, inference-source surfacing, upload
validation, server pipeline consumption, CSP/App Check setup, and regression
coverage. Pre-existing server vision remains as a fallback and for cross-image
synthesis. AI coding assistance is used and must be disclosed. The repository
history and diff must not be presented as an all-new contest-day product.

## Verified production evidence — 2026-11-30

Production deployment is live:

- Fly API image `deployment-01M8PA2FQ3QKPXMDZD660TZGZ3` deployed successfully.
- Pages deployment `https://7a0e9c69.enigmagift.pages.dev` promoted to
  `https://enigmagift.pages.dev`.
- `/api/health` returns OK through both the API origin and Pages proxy.
- The deployed hybrid chunk contains the public Firebase web key but **not**
  the local App Check debug token.
- GitHub CI passed for commit `608df324402dee4d0025ca9f0109fb34200c281f`.

Controlled production browser proof, using the repository's public
`dog-gift-tabletop/public/room.jpg` test photo:

1. Chrome loaded `https://enigmagift.pages.dev` and selected one photo.
2. The "PRIVATE FIRST READ" panel completed through **cloud fallback** with:
   “A fluffy golden dog rests peacefully on the wooden floor near a dark
   dining table.”
3. Browser resource timing showed App Check token exchange followed by a
   `firebasevertexai.googleapis.com … gemini-3.5-flash-lite:generateContent`
   request.
4. The real `POST /api/gifts` succeeded through the Pages proxy; no offline
   demo fallback occurred.
5. The created gift reached `ready`; the browser showed three generated clues.
6. The production API response for that controlled gift carried
   `inferenceSource: "in_cloud"` and
   `readOrigin: "firebase_ai_logic_hybrid"` on the photo observation.

This proves the complete browser → Firebase/App Check → multipart create →
server validation → pipeline reuse path in production for the cloud fallback.
It does **not** yet prove on-device Gemini Nano because the available Chrome
is 157 while current stable Chrome is 158 and the local multimodal model was
not available. That limitation must remain in the submission.

## Still required before submission

- Record/assemble the short demo without private photos or secrets.
- Prepare private judge testing instructions containing the debug token.
- Submit through Devpost before 14:00 PT. Commits after the deadline do not
  count.
