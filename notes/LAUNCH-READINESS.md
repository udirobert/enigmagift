# Consumer launch readiness — privacy, security and consent

**Status:** pre-launch working checklist · **Last reviewed:** 2026-11-30

This note is operational guidance, not legal advice. It exists because
EnigmaGift processes personal photographs before payment, may receive images of
people who are not the buyer, and delivers gifts through bearer links. The
terms checkbox is evidence and expectation-setting only; it does not excuse
incorrect privacy copy, insecure handling, statutory consumer rights, or
data-protection obligations.

## Controlled-beta owner decision — 2026-11-30

The owner explicitly chose a **small controlled beta** rather than waiting for
the full launch posture. Beta contact/support/privacy/abuse reports route to
`thepapajams@gmail.com`. This is sufficient for a tiny pilot if it is monitored
daily; it is not the long-term domain posture.

Beta constraints accepted with that decision:

- invite only a small controlled cohort; no paid acquisition, broad creator
  blast, Product Hunt/BetaList push, or marketplace scaling yet;
- checkout requires the implemented terms acceptance;
- email backup is hidden unless `RESEND_API_KEY` is actually configured in
  production, because collecting addresses for a delivery feature that cannot
  send would be misleading;
- buyers are told in the checkout UI to copy the recipient link and keep the
  gift-controls page;
- failed purchases, lost links, deletion requests, abuse reports and refunds
  are handled manually through the Gmail contact during beta;
- no sensitive-photo use cases are promoted; the terms prohibit documents,
  intimate imagery, harassment and unauthorised child photos;
- after the first handful of real gifts, review errors, refunds, recipient
  completion and support burden before widening distribution.

This decision does **not** make the items below disappear. They become scale
gates: fix them before broader public promotion, meaningful traffic, or any
use case likely to attract children, sensitive images or large volumes.

## Hard gates before scaling beyond the controlled beta

Do not run a broad public creator launch, Product Hunt/BetaList launch, paid
acquisition, or scaled referral push until every item in this section is either
**done** or has an explicit owner decision recorded here. The 2026-11-30 owner
decision above covers only a small controlled beta.

| #   | Gate                                                                                                                                                                       | Status / evidence needed                                                                                                                                                                                 |
| --- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | **Real contact routes** — monitored support, privacy and abuse addresses.                                                                                                  | **Beta-ready.** Public pages use `thepapajams@gmail.com`. Controlled-domain addresses remain a scale gate.                                                                                               |
| 2   | **Legal identity and consumer-law review** — trader identity, governing law, digital-content cancellation/refund language, liability cap, VAT/tax receipt position.        | **Owner accepted beta risk.** Placeholder text was removed and England & Wales/Gmail contact are live, but counsel review remains a scale gate.                                                          |
| 3   | **One controlled checkout end-to-end** — webhook, gift link, recipient access, manual support/refund path, deletion.                                                       | **Open.** Payment links are live. Email delivery is not part of beta proof unless Resend is genuinely configured.                                                                                        |
| 4   | **Processor register completed** — exact data, region, retention, training use, DPA and transfer mechanism for every provider.                                             | **Open.** Register template below. Do not claim “zero retention” or “not used for training” until the exact product/tier terms are checked.                                                              |
| 5   | **Lightweight DPIA completed and reviewed** — especially faces, children, homes, location-revealing images and international transfers.                                    | **Open.** Template below.                                                                                                                                                                                |
| 6   | **Deletion evidence** — verify active-system deletion, draft expiry, backup behaviour and provider-copy limits. Align privacy copy.                                        | **Partly done.** Frontend/privacy copy now avoids “gone for good” metaphysical claims; backend deletion-propagation evidence is still needed.                                                            |
| 7   | **Owner recovery/control** — a buyer who loses browser storage can recover management of a paid gift; destructive control is not merely possession of an easily leaked id. | **Beta mitigation only.** Email input is hidden while production email is unconfigured; buyers are told to copy links/keep controls and manual support uses Gmail. Proper recovery remains a scale gate. |
| 8   | **Abuse/takedown runbook** — recipient/person-in-photo report, intimate imagery, harassment/stalking, mistaken upload.                                                     | **Open.** Template below.                                                                                                                                                                                |
| 9   | **Incident-response minimum** — disable/contain, rotate keys, assess personal-data breach, notify, preserve evidence.                                                      | **Open.** Template below.                                                                                                                                                                                |
| 10  | **No committed bearer fixtures/secrets** — fixture-token guard and gitleaks remain green.                                                                                  | **Done for the known fixture issue:** live fixture token revoked; fixture tokens are now injected locally/through env; `scripts/check-fixture-tokens.mjs` is wired into CI.                              |

## Consent and acceptance model

Implemented in the checkout flow on 2026-11-30:

- Upload confirmation remains separate: the giver confirms they own the photos
  or have permission to share them. This is a contractual confirmation, not a
  claim that GDPR consent is the lawful basis for all processing.
- Before opening Stripe, the buyer must tick explicit terms acceptance. The
  payment button remains disabled otherwise.
- The client records only the document versions (`src/lib/legal.ts`) and the
  server stores a `terms_accepted` event plus bounded acceptance metadata in
  `checkout_intent`. It deliberately does **not** store IP address or user-agent
  for this event.
- If terms or privacy text changes materially, bump `TERMS_VERSION` and/or
  `PRIVACY_VERSION` in the same commit.

Do not bundle marketing consent into checkout. Transactional email is not
permission to send newsletters or launch marketing.

## Processor register template

Complete this table before scaling beyond the controlled beta. “Unknown” is a scale blocker, not a detail; for beta it is a consciously accepted limitation.

| Provider                          | Exact product/tier                 | Data received                                   | Region             | Retention                                         | Used for training?                                      | DPA/terms link | Transfer mechanism | Reviewed by/date |
| --------------------------------- | ---------------------------------- | ----------------------------------------------- | ------------------ | ------------------------------------------------- | ------------------------------------------------------- | -------------- | ------------------ | ---------------- |
| Firebase AI Logic / Google Gemini | exact API tier unknown             | downscaled image data for hybrid cloud fallback | unknown            | unknown                                           | unknown                                                 | TODO           | TODO               | TODO             |
| SandBase                          | exact API tier unknown             | normalized photos                               | unknown            | unknown                                           | unknown                                                 | TODO           | TODO               | TODO             |
| Cloudflare Workers AI             | exact models: Mistral/Qwen         | normalized photos                               | unknown            | zero-retention claim needs verification           | unknown                                                 | TODO           | TODO               | TODO             |
| Groq                              | exact API tier unknown             | normalized photos                               | unknown            | unknown                                           | unknown                                                 | TODO           | TODO               | TODO             |
| Google Gemini direct fallback     | exact API tier unknown             | normalized photos                               | unknown            | unknown                                           | unknown                                                 | TODO           | TODO               | TODO             |
| fal.ai                            | TRELLIS.2 queued API               | selected photo, generated outputs               | unknown            | input/output CDN behaviour needs written evidence | unknown                                                 | TODO           | TODO               | TODO             |
| Recraft                           | API, if enabled                    | selected photo                                  | unknown            | unknown                                           | unknown                                                 | TODO           | TODO               | TODO             |
| Stripe                            | Payment Links / Checkout / webhook | payment details, amount, gift reference         | Stripe-managed     | tax/payment retention                             | not applicable to model training, verify data use terms | TODO           | TODO               | TODO             |
| Fly.io                            | hosted API/volume, US              | database, uploads, logs                         | US primary         | backup/snapshot behaviour unknown                 | no AI training expected, verify                         | TODO           | TODO               | TODO             |
| Cloudflare Pages                  | static hosting/proxy               | page/API requests, logs                         | Cloudflare network | log retention unknown                             | no AI training expected, verify                         | TODO           | TODO               | TODO             |
| Resend                            | transactional email, once enabled  | delivery email, gift link, timing               | unknown            | unknown                                           | no AI training expected, verify                         | TODO           | TODO               | TODO             |

## Lightweight DPIA template

Complete this in the repo or a private compliance folder before launch. Keep it
short but honest.

1. **Processing purpose.** Read personal photos into clues, generate a 3D
   memory/portrait, deliver a digital gift, take payment, prevent abuse and
   operate support/recovery.
2. **Data map.** Uploads → browser hybrid first read where available →
   normalized server copy → legacy/provider vision chain if needed → derived
   clues/world/portrait → recipient token-scoped delivery → deletion/retention.
3. **People affected.** Buyer, recipient, people visible in photos, people
   whose homes or locations are visible.
4. **Lawful bases.** Contract for making/delivering the gift; legitimate
   interests for security/debugging; legal obligation for payment/tax records;
   consent only for genuinely optional processing such as marketing.
5. **Main risks.** Images of children; sensitive information visible in photos;
   location disclosure; bearer-link forwarding; prompt injection; provider
   retention/training; deletion not propagating; buyer account/control loss;
   recipient/photo-subject objections; international transfers.
6. **Mitigations already present.** EXIF/GPS stripping; downscaling; upload
   bounds; token-scoped assets; no answer key client-side; scrypt unlock-code
   hashes; signed payment webhook; rate limits; CSP/CORS; no analytics/ad
   trackers; first-party events; buyer review before sealing; revocation and
   deletion controls.
7. **Gaps requiring treatment.** Real contacts, processor evidence, backup
   deletion story, owner recovery, abuse workflow, incident workflow,
   children/sensitive-content rules, transfer documentation.
8. **Residual risk decision.** Owner signs and dates whether launch is
   acceptable after the hard gates. Do not launch on an unwritten judgment.

## Abuse and takedown runbook

Initial manual process:

1. **Intake.** Route reports to a monitored abuse address. Ask only for the
   minimum needed: gift link or identifying detail, reporter relationship, and
   what they want done. Do not ask them to upload more sensitive evidence than
   necessary.
2. **Immediate safety action.** If the report is credible and involves intimate
   imagery, harassment, stalking, children, or personal exposure, revoke the
   recipient link first and investigate second.
3. **Preserve minimal evidence.** Record the report time, action taken, gift id
   hash/token reference, and operator. Do not copy the photo content into the
   incident record.
4. **Assess.** Determine whether the uploader plausibly had permission, whether
   the content violates the acceptable-use rules, and whether deletion is
   required.
5. **Act.** Revoke, delete, retain temporarily for legal/safety reasons, or
   restore with explanation. Document the decision.
6. **Escalate.** Child sexual abuse material, credible threats, or unlawful
   content require immediate escalation under applicable law/platform guidance;
   do not improvise a process during the incident.
7. **Notify.** Reply to the reporter with the action taken without exposing the
   buyer’s personal data.

## Incident-response minimum

1. **Contain.** Tighten rate limits, disable creation/payment if needed,
   revoke exposed links/tokens, or stop deploys.
2. **Protect secrets.** Rotate provider keys, webhook secrets, management keys
   or bearer fixtures that may have been exposed. Revocation/rotation is the
   real containment; deleting a commit does not un-publish a secret.
3. **Assess personal-data impact.** What photos/messages/emails/payment
   metadata were affected, for whom, and over what period?
4. **Preserve evidence.** Keep relevant logs and timestamps without spreading
   sensitive data further.
5. **Decide notification.** Assess UK GDPR breach-notification duties and user
   notification with legal advice where needed. Record the reasoning even if no
   notification is made.
6. **Recover and verify.** Deploy the fix, prove containment, then restore.
7. **Post-incident.** Write cause, blast radius, fixes, deadlines and owner.
   Add regression tests/scanning where possible.

## Near-term technical hardening backlog

These are important but should not block the documentation gates above unless
the owner decides they do:

- Separate durable owner authority from the gift id/browser state; recovery by
  verified transactional email.
- Offer deletion of original uploaded photos after generated artifacts are
  approved, while retaining the generated gift.
- Consider buyer-selectable retention or auto-expiry for sealed gifts.
- Audit Fly/Cloudflare/application logs for token, URL and photo leakage.
- Verify backup/snapshot retention and restore behaviour.
- Add output moderation/injection checks for generated recipient-facing text.
- Move from public static Payment Links to server-created checkout sessions
  with legal-acceptance metadata attached server-side. Static links can always
  be opened outside the intended UI; the current reference-id flow means such
  orphan payments cannot seal a gift, but server-created sessions are the
  stronger evidence and abuse posture.
- Ephemeral test fixtures created and revoked per run, rather than standing
  production test objects.
