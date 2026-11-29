# HeyGen Video Contest — production workspace

**Film:** _Someone Saved You a Seat_  
**Deadline:** Tuesday 2026-12-01, 11:59:59 PM Pacific  
**Qualifying route:** HeyGen Video 1.0 (`heygen-video-1`) through the official HeyGen MCP server only.

## Compliance posture

- Target final runtime: **75–90 seconds**.
- Target qualifying runtime: **at least 75%** (stricter than the 70% minimum).
- No other AI-generated moving-image footage in any amount.
- No AI upscaling or enhancement of footage.
- Watermarks/provenance supplied with outputs must not be stripped, falsified, or concealed.
- Non-qualifying material is limited to owned/licensed screen capture, title cards, graphics, licensed stills, original live action, and disclosed supplementary HeyGen avatar segments.
- Do not publish, post, submit, or share WIP publicly before the owner selects and approves the entry.
- Preserve generated clips, prompts, seeds, versions, project files, timelines, and provenance for at least 90 days after winners are announced.

## Directory map

- `prompts/` — versioned prompt sheets and iteration notes.
- `qualifying-clips/` — original downloaded HeyGen MCP generations, kept unmodified.
- `project/` — edit project/source files and frame inspections.
- `audio/` — owned/licensed edit-layer audio and sound documentation.
- `graphics/` — owned title cards/end cards/motion graphics.
- `exports/` — final and review exports.
- `provenance.csv` — machine-readable qualifying clip ledger.
- `provenance.md` — human-readable provenance, runtime budget, and non-qualifying segment ledger.

## Compressed generation plan

The authenticated free account currently has 3 generations available before the monthly reset and ordinary free generations are limited to 15 seconds at 768p. The sprint therefore uses six carefully planned generations: three before reset and three after reset. The required harmless connectivity test is designed as shot 1 so it remains useful.

| generation | shots covered                  | mode             | duration | dependency                              |
| ---------- | ------------------------------ | ---------------- | -------- | --------------------------------------- |
| G1         | shot 1 hook / required test    | `text_to_video`  | 5s       | complete                                |
| G2         | shot 2 establishing photograph | `text_to_video`  | 8s       | pending                                 |
| G3         | shot 3 hero reveal             | `image_to_video` | 10s      | last frame of G2                        |
| G4         | shots 4–6 room evidence        | `text_to_video`  | 15s      | one wide master can be reframed in edit |
| G5         | shots 7–8 note/time breathing  | `text_to_video`  | 15s      | none                                    |
| G6         | shot 9 return print            | `text_to_video`  | 8s       | none                                    |

Alternates are intentionally deferred under the descope ladder. If any generation fails technically before consuming allowance, retry only after checking status. If allowance becomes insufficient because retries are reasonably necessary, official rules §4.1/§4.6 direct the entrant to contact support@heygen.com with “HeyGen Video Contest” in the subject line for additional qualifying access.
