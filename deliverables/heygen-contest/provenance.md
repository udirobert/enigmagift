# Provenance and runtime budget

## Qualifying generation ledger

Machine-readable ledger: [`provenance.csv`](provenance.csv).

| shot                | video id                           | prompt version | duration | status             | notes                                                                                                                                                                       |
| ------------------- | ---------------------------------- | -------------- | -------: | ------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| shot01-test         | `6255dc8bc9d94acb8e9c82b4f0e22108` | v1             |       5s | completed/archived | Required harmless MCP test, designed as the shot-1 tactile hook. Seed `290101`. Watermarked original retained.                                                              |
| shot02-establishing | `73b9bf3436544e27a5a3de3bec89adca` | v1             |       8s | completed/archived | Establishing photograph; final frame is the hero-chain input. Seed `290102`.                                                                                                |
| shot03-hero         | `1077bd47ee5d440e92d8bc64a1757802` | v1             |      10s | completed/archived | Hero reveal via `image_to_video` from shot02 final frame asset `a163da6e5da14f6cbead9556bf331bba`. Seed `290103`. Output labelled 7:4 at 1344×768; edit will frame to 16:9. |

## Runtime budget assumptions

Planned qualifying runtime: 61 seconds (5 + 8 + 10 + 15 + 15 + 8). Planned final runtime: approximately 79–84 seconds. If 61 seconds is full-frame qualifying footage, qualifying share is 72.6–77.2%. The acceptance target of 75% requires keeping non-qualifying full-screen material to roughly 16–20 seconds or overlaying titles over qualifying footage while documenting screen-area deductions.

Screen-area method: full-frame qualifying footage counts as 100% screen area. If opaque non-qualifying material covers part of the frame, deduct the covered area conservatively. Transparent or partially transparent overlays will be documented from the final timeline.

## Non-qualifying segment ledger

| segment_id       | source                    | type           | runtime_start | runtime_end | screen_area_pct | rights_basis           | notes               |
| ---------------- | ------------------------- | -------------- | ------------: | ----------: | --------------: | ---------------------- | ------------------- |
| planned-end-card | EnigmaGift-owned graphics | title/end card |           TBD |         TBD |             100 | original owned artwork | No external assets. |

## Verification notes

- Authenticated HeyGen MCP account observed: Papa Jams (`papaandthejimjams@gmail.com`).
- Account allowance observed before generation: Free plan, 3 of 3 videos left this month, reset 2026-11-30.
- Account allowance observed after G1-G3: 0 of 3 videos left this month; G4-G6 must wait for reset or HeyGen contest-access assistance.
- Codex/ChatGPT-side MCP connection also reached HeyGen successfully but G4 was rejected with `402 insufficient_credit`; this proves the exhaustion is account-level rather than Devin-client-specific.
- Official rules §4.6: ordinary free accounts receive 3 video generations/month, max 15s at 768p, shared with web-app usage; insufficient allowance for necessary contest participation can be escalated to HeyGen support.
- Official rules §5.1: only clips generated through `mcp.heygen.com/mcp/v1/` using OAuth in a compatible agent qualify.
- Official rules §9.3: do not strip, falsify, or conceal supplied watermarks/content credentials; retain original exports.
