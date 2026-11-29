# HeyGen Video 1.0 — contest field guide

**Status:** researched 2026-11-29 from HeyGen's official docs, the model page, and the
Video Agent Challenge winners post · companion to [HEYGEN-CONTEST.md](HEYGEN-CONTEST.md)

Everything below is sourced from HeyGen's own materials (developers.heygen.com docs,
`heygen.com/models/heygen-video-1`, the MCP overview, and the October 2026 Video Agent
Challenge winners post), so it describes the tool the contest actually judges us on.

## 1. The primitive set

One model — `heygen-video-1`, built on **MiniMax H3**, post-trained by HeyGen — that
generates **the whole scene in one call: subject, setting, light, and its own sound**
(dialogue, ambience, effects — no separate speech pass, no avatar to pick). Three
ways to call it:

| Mode                 | You give it                    | You get                                                                                                    |
| -------------------- | ------------------------------ | ---------------------------------------------------------------------------------------------------------- |
| `text_to_video`      | a prompt                       | a new scene with its sound                                                                                 |
| `image_to_video`     | a prompt + one image           | a clip that **opens on your image as its first frame**                                                     |
| `reference_to_video` | a prompt + images/videos/audio | a new scene that **keeps the products, people or places you supplied** (colour, form and markings survive) |

**Parameters that matter to us:** `duration` (explicit — `"auto"` silently picks
8–15s; 5–30s only with `turbo`/`quality` prompt enhancement; reference mode,
`ultraquality` and `disabled` cap at 15s), `resolution` (480p–2K; free plan 768p),
`aspect_ratio` (16:9), and **`seed`** — set it and the same prompt returns an
identical file, so we iterate one clause at a time and record the seed in provenance.
Jobs are async: poll for status; the finished job reports the seed it used; the
download URL is signed and expires — re-poll to refresh before archiving.

**MCP tool surface** (the only qualifying route — see §6): the three video tools
above, plus the Video Agent family (`create_video_agent` in generate/chat modes,
`list_video_agent_styles` with tag filters like `cinematic`, `send_video_agent_message`
with an `edit_plan`, `get_video_agent_session`, stop/list tools), and avatar tools
(`create_video_from_avatar`; Cinematic Avatar can cast an avatar look inside a
Video 1.0 shot).

## 2. The official prompt grammar

HeyGen publishes explicit rules. Our shot prompts must follow all of them:

1. **Long prompts beat short ones** — hundreds to a few thousand characters; no
   penalty for detail.
2. **Name the camera, not the mood.** "Shot on an ARRI Alexa Mini LF, 50mm T2,
   locked off on a tripod" changes the image; "cinematic" and "high quality" do
   almost nothing.
3. **Ask for texture, then forbid the correction** — e.g. "no retouching, no
   beauty filter, no glamour lighting"; muted colour _plus_ "no teal-orange grade".
4. **Rule out marks you did not ask for** — "no logos, brand names, printed words
   or badges anywhere in frame."
5. **Lettering: short, capitalised, spelled exactly** — "The only lettering
   anywhere is the words …, spelled exactly …". Longer copy must be real type
   composited afterwards.
6. **Prefer stillness to manipulation** — a static camera with the subject
   wearing or holding an object is the most reliable composition. Close hand
   work degrades fastest.
7. **Say where things touch** — name the contact point and say it holds.
8. **Describe the sound** — room tone, specific effects, distance; add
   "no music" or a music bed may appear; dialogue ≈ 2.5 words/second.
9. **Iterate with a fixed seed.**

## 3. What the model is good and bad at

**Best at:** short, contained shots — one subject, one place, one action, a locked
or barely moving camera. Scenes hold together (objects keep size/shape/position,
obey physics, don't duplicate or vanish). It follows briefs literally (no
unrequested dialogue). Picture and sound are matched. It holds a supplied object
across a shot.

**Least reliable — plan around these:**

- **Long on-screen text.**
- **Soft organic motion: petals, hair — and PAPER.** ⚠️ Our signature material.
- **Close hand work** — assembling, operating, detailed handling.

## 4. Technique playbook (how the launch films did it)

- **Last-frame chaining:** the launch film's pencil→oil-paint→clay sequence was
  built as `image_to_video` shots, each starting **from the last frame of the
  previous shot**. This is the official continuity technique — and the honest way
  to do our photograph→room transformation without asking the model to animate paper.
- **Reference anchoring:** `reference_to_video` keeps supplied objects/places
  consistent across otherwise independent shots — feed it the room's establishing
  frame so shots 4–8 feel like the same place.
- **Cut, don't morph:** where the model is weak (paper folding), place the change
  on the cut and let framing sell continuity; morph only once, if at all.
- **In-shot titles:** the launch films' titles were generated inside the shot —
  painted, stamped, or pressed into paper, short phrases spelled exactly. Optional
  flourish: "SOMEONE SAVED YOU A SEAT" pressed into the paper; the graphics end
  card remains the clean fallback.
- **Sound comes with the picture** — direct it in every prompt (room tone, two or
  three specific effects, distances) and say "no music"; our licensed score and
  mix happen in the edit, on top of the generated diegetic beds.

## 5. Competitive intel (Video Agent Challenge winners, Oct 2026)

The previous challenge was judged on **creative ambition, effective tool use, and
process transparency** — winners published their prompts and iteration journeys,
and HeyGen says those write-ups directly shape the product. Patterns from the eight
category winners:

- Structure: five-beat arcs; the hook lands in the first three seconds.
- Iteration: revise from the first render with specific, surgical notes; reference
  timestamps for precision; B-roll specifically is worth several passes.
- Upload real assets (brand kit, UI screenshots, reference material) — "a
  noticeable jump in output quality."
- Style via contrasting keyword pairs per era/scene, never trademarks — legally
  safe but instantly recognisable.
- Small prompt additions (weather, atmosphere) change the whole feel, not just a
  layer.
- Finishing (covers, credits, music) happened in an editor — craft carries.

For this contest: judges score creativity (35%), craft (25%), storytelling (20%),
and how well the Video 1.0 footage carries the piece (20%). Publishing our prompt
sheets alongside the entry is cheap differentiation — our provenance table is
already that document.

## 6. Compliance traps (from HeyGen's own agent docs)

- HeyGen's "For AI Agents" doc tells agents to use **the API first, then the CLI,
  then MCP.** For the contest this is backwards and disqualifying: **only clips
  made through HeyGen MCP from the owner's own account qualify** — web-app, API
  and CLI clips do not count toward the 70%. All qualifying generation must go
  through the MCP connection, never the API key.
- MCP OAuth only works from supported agents on the owner's own account — no
  gateways, no automation tools.
- No other AI video models in any amount, including upscalers/enhancers.
- The free model page advertises 2 clips/day at 768p/5s; the contest grants
  entrants an MCP allowance "enough for up to 3 entries" (verify rules §4.1).

## 7. Shot-plan deltas for "Someone Saved You a Seat"

Apply against §7 of the brief:

1. **Rewrite every shot prompt in the official grammar** (long, camera-first,
   texture + forbidden corrections, marks clause, sound line). Draft prompts live
   with the shot list when generation starts.
2. **Shot 3 (hero transformation): do not ask the model to animate a paper fold.**
   Build it as the launch film built its style chain — an `image_to_video` or
   `reference_to_video` shot that starts from the last frame of shot 2, framed so
   the change reads as a reveal (the room _is_ the photograph), and place the
   transition on the cut if the continuous version fights the model. Judge the
   hero on whether the _idea_ lands, not on a continuous morph.
3. **Shots 1 and 9 (hands, envelope):** keep hands at the frame edge or still —
   "prefer stillness to manipulation" and "close hand work degrades fastest."
   The envelope can be _held_ or _rested on_; avoid asking for it being sealed.
4. **Shots 4–8:** feed the establishing room frame as a reference so the same
   room persists; locked or barely-moving camera; one subject, one action each.
5. **Sound:** every prompt carries a sound line (room tone, two-three effects,
   distance) and "no music"; the licensed piano/strings bed is added in the edit.
   This upgrades the brief's sound plan from "add foley later" to "generated
   diegetic beds + edit mix."
6. **Seeds:** explicit seed per shot, recorded in `provenance.csv`; one clause
   changed per iteration.
7. **Durations:** explicit per shot (no `auto`); all our shots are 5–12s, inside
   every mode's limits; keep `promptEnhancement` on `quality` (needed if any shot
   runs 16–30s; harmless otherwise).
