# HeyGen Video Contest — EnigmaGift production brief

Date: 2026-11-26 · Revised: 2026-11-29 (schedule collapsed — see §13)  
Status: **candidate film plan — do not publish or submit without the owner's final selection**

## 1. Purpose

Make a standalone candidate entry for the [HeyGen Video Contest](https://www.heygen.com/blog/video-contest), designed to be good enough to choose after comparing it with the parallel Future Selves and Mise en Mosh candidates.

This document is self-contained so an independent production agent can work from this repository alone. It is a production brief, not authorization to post or enter the contest. Paths in backticks are repo-relative unless otherwise stated.

**Owner decision gate:** produce the finished master, provenance table, captions, export, and submission-ready metadata — then stop. The owner decides which of the parallel candidates is actually posted to X and entered in Typeform.

## 2. Contest facts that control production

Authoritative sources:

- Contest hub: https://www.heygen.com/blog/video-contest
- Official rules: https://dynamic.heygen.ai/www/contest/heygen-video-contest/heygen-video-contest-official-rules.pdf?v=2
- Entry form: https://form.typeform.com/to/b5xP4O70
- Deadline: **Tuesday 2026-12-01, 11:59:59 PM Pacific Time**

The official rules control if the blog is looser.

### Non-negotiables

1. **At least 70% of final-video runtime** must be qualifying HeyGen Video 1.0 footage generated through the official **HeyGen MCP** integration, using the entrant's own HeyGen account, during the contest entry period.
2. **No other AI-generated video footage may appear at all.** This includes output from Runway, Pika, Luma, Kling, MiniMax, Hailuo outside the authorized route, or materially regenerated/upscaled output from another video model. Editing, cropping, grading, speed ramps, masks, and ordinary scaling of qualifying HeyGen clips are fine; do not run footage through another AI video enhancer or generator.
3. Up to 30% may be non-qualifying supplementary footage: product screen recordings, title cards, motion graphics, properly licensed still images, original live action, and certain supplementary HeyGen avatar segments.
4. The runtime calculation is based on **screen area over time**. A product capture shown full-screen for 10 seconds costs 10 seconds of the 30% budget; a small inset costs less but must still be documented.
5. The work must be original and unpublished before the contest entry post. **Do not publish the film, public WIP clips, or public teasers before the owner chooses an entry.** The Most Viral clock starts on the contest X post and cannot be restarted.
6. Disclose AI-generated/synthetic content clearly at first exposure in the post or video. If any synthetic performer resembles a real person, additional performer disclosure is required; easiest path is to avoid identifiable real people entirely.
7. Entrant must control rights to all footage, music, sound, images, names, trademarks, scripts, and contributions. No commercial music. No celebrity/public-figure likenesses. No private person's likeness without documented consent.
8. No paid promotion or artificial engagement. Do not buy views or engagement.
9. Keep original generated clips, video IDs, timelines/project files, prompts/versions, and provenance records until at least 90 days after winners are announced.
10. The X post and Typeform are both required only when the owner decides to submit. If submitting, the X post must begin with `#HeyGenVideoContest` on the first line, tag `@HeyGenMCP`, and the entrant account must **follow `@HeyGenMCP`** — the entry only counts with all three.
11. Up to 3 entries per person; a solo entrant running parallel candidate films must pick at most three to post. Each person can win only one main cash award (official rules §12.2).

### Practical generation constraint

Qualifying free-plan generations are short clips, historically **15 seconds max at 768p**, and ordinary free allowances are small (the model page advertises 2 clips/day free). The contest hub states free entrants receive an allowance through HeyGen MCP "enough for up to 3 entries" (exact amount lives in official rules §4.1 — verify the number before planning generation counts). Do not assume the access is already active.

**Compliance trap:** HeyGen's own agent-facing docs tell agents to use the API first, then the CLI. For this contest that route is disqualifying — **only footage generated through HeyGen MCP from the owner's own account counts toward the 70%**; web-app, API and CLI clips do not. Every qualifying generation goes through the MCP connection. Duration and enhancement limits, the official prompt grammar, the model's strengths and weaknesses (including its unreliability on paper motion and close hand work), and the launch films' last-frame-chaining technique are researched in [HEYGEN-CONTEST-RESEARCH.md](HEYGEN-CONTEST-RESEARCH.md) — read it before writing any shot prompt.

First production task: generate one harmless test clip through HeyGen MCP and record the returned video ID. If access or monthly allowance blocks production, email `support@heygen.com` with the contest in the subject immediately.

Design for modular 5–12 second shots rather than one long generation.

## 3. Differentiation contract

Three candidates are being developed in parallel. They must not converge into interchangeable AI montages.

- **EnigmaGift owns warm tactile mystery:** photographs, a real place, paper, objects, a miniature room, memory clues, seasonal gift emotion.
- **Future Selves owns intimate nocturnal interiority:** one person, one heavy word, voices from possible futures, indigo/gold paper-night cosmology.
- **Mise en Mosh owns loud kinetic comedy:** ticket-storm chaos, kitchen tyranny, the hidden inspector, playable-game energy, `YES, CHEF.`

Do not use another project's signature device. Do not share hero shots, generated clips, music beds, or end-card concepts across the candidates. In particular, EnigmaGift should not become a confessional app ad or a game trailer. Its center of gravity is **the emotional object in a place**.

## 4. Creative strategy

### Working title

**Someone Saved You a Seat**

### Target category

Primary: **Best Story or Skit**

This should be a complete emotional miniature first and a product revelation second. Do not optimize it into a feature tour. If the final cut becomes unusually product-led, the owner may recut it as a Product Ad, but that is not the base plan.

Most Viral and Audience Choice are automatic prize pools; do not design separately for them beyond making the opening legible and shareable.

### One-sentence story

A person follows photographs of a familiar room, where each object unfolds into a memory and finally reveals that someone has saved them a seat.

### Why this fits the judges

- **Creativity (35%)**: place-based gifting plus photograph-to-miniature-world imagery is more distinctive than generic app footage.
- **Craft (25%)**: strong object choreography, paper/photo transitions, miniature scale, controlled sound design, and typography.
- **Storytelling (20%)**: legible mystery → clues → emotional reveal in under 90 seconds.
- **Purposeful Video 1.0 showcase (20%)**: the generated footage is not decorative B-roll; it is the memory world itself.

### Voice and visual register

Warm, quiet, tactile, magical-realist. Not horror. Not puzzle-game neon. Not a sizzle reel.

References inside this repo:

- `notes/CONCEPT.md` — place, objects, meaning, memory
- `notes/DIGITAL-HUNT.md` — trail-first product truth and world-first ambition
- `notes/CRAFT.md` — animation, transitions, material cues
- `notes/MOTION.md` — motion grammar
- `notes/CANONICAL-GIFT.md` — canonical proof-of-concept objects and emotional logic

Palette direction: warm lamplight, wood, cream paper, deep green/brown shadows, small red or gold accents. Avoid Future Selves' indigo celestial register except where the project naturally uses it in product UI.

## 5. Product-truth boundaries

EnigmaGift's shipped product is a recipient-facing photo hunt/trail experience with real place-based clues. The full immersive world-first roadmap is not the same as the shipped product.

Rules for honesty:

1. The shipped product's reveal **does** contain an orbitable GLB world generated from the giver's approved photo at seal time (`server/world.js`, fal.ai TRELLIS.2 — see README "Architecture at a glance"). Showing that keepsake — including a genuine capture of it — is truthful and is the preferred product-grounding shot. What is **not** shipped is the full world-first navigable hunt of `notes/DIGITAL-HUNT.md`; that remains cinematic metaphor only and must not be presented as a live interface.
2. The miniature-room imagery may function as cinematic metaphor or concept glimpse, but do not present it as a literal shipped interface.
3. If any UI is shown, show the real recipient flow or real prototypes accurately.
4. Use invented recipient/giver names or the owner's own controlled materials. Do not use private family photos or identifiable people without explicit consent.
5. No scarcity, price, charity, or health claims. No crypto/AI buzzwords in the narration unless needed; this should be human first.

Safe core line:

> **Let the photographs lead them to it. EnigmaGift.**

Optional end-card support line:

> A memory-led gift hidden in the places you share.

If the final piece foregrounds the immersive world, add a restrained disclosure such as `concept glimpse` near that sequence rather than implying general availability.

## 6. Runtime and footage budget

Target final runtime: **75–90 seconds**  
Target aspect/master: **16:9, 1080p master**, built from 768p qualifying clips with tasteful cropping, grain, halation, and conventional scaling. Vertical cutdowns are optional and out of scope unless the master is finished early.

Budget target:

- **78–84%** qualifying HeyGen Video 1.0 footage
- **8–12%** original motion graphics/title cards/photo-paper transitions
- **6–10%** product capture or stills, only where they add truth
- Leave at least 2–4% headroom under the 30% cap in case overlapping picture-in-picture areas are judged conservatively

Do not try to hit exactly 70%. Make the qualifying share obviously compliant.

## 7. Shot plan

Use this as the baseline. Each shot should be a separate qualifying generation where possible, with at least one alternate generation for the hero transition.

|   # | Target duration | Footage type             | Shot                                                                                                                                                                                                                                                                                      | Purpose                                            |
| --: | --------------: | ------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------- |
|   1 |              5s | HeyGen                   | Close on a printed photograph or envelope on a wooden table; warm lamp light; a hand almost enters frame                                                                                                                                                                                  | Immediate tactile hook                             |
|   2 |              6s | HeyGen                   | Camera glides toward the photograph: a dining room, chairs, dog, folded note barely readable                                                                                                                                                                                              | Establish mystery and place                        |
|   3 |           9–12s | HeyGen                   | **Hero transformation:** the photograph becomes the room — built by last-frame chaining from shot 2 (see RESEARCH §4); the change may land on the cut. **Do not ask the model to animate a paper fold** — paper motion is its weakest suite                                               | Signature visual; must feel magical, not gimmicky  |
|   4 |              7s | HeyGen                   | Dog at the edge of the room; collar/tag/paw movement implies a clue                                                                                                                                                                                                                       | First object clue                                  |
|   5 |              8s | HeyGen                   | Empty chairs around the table; one chair slightly pulled out                                                                                                                                                                                                                              | Emotional implication: someone is missing/expected |
|   6 |              8s | HeyGen                   | Table details: plates, keys, coat, small objects arranged as if left mid-life                                                                                                                                                                                                             | Memory density                                     |
|   7 |              8s | HeyGen                   | Folded note under a plate or beside the dog; paper opens just enough to reveal handwriting shape, not necessarily readable text                                                                                                                                                           | Mystery tightens                                   |
|   8 |           9–12s | HeyGen                   | Memory vignette: the room breathes through time — daylight/lamplight shift, objects subtly rearranged, chair now occupied only by implication                                                                                                                                             | Emotional turn                                     |
|   9 |              6s | HeyGen                   | Photograph/room returns to a physical print; the print rests on or is held in the envelope — hands still, at the frame edge (close hand work is the model's fastest degradation). **Predetermined as a qualifying generation** — the 75%+ buffer must not depend on an edit-room decision | Return to the gift object                          |
|  10 |            6–8s | Graphics/product capture | Minimal recipient-flow glimpse: photos/clues on web, no feature tour                                                                                                                                                                                                                      | Product grounding inside 30% budget                |
|  11 |            5–7s | Graphics                 | End card: `Someone saved you a seat.` → `Let the photographs lead them to it.` → `EnigmaGift`                                                                                                                                                                                             | Resolution and attribution                         |

Expected generated footage: approximately 62–70 seconds. Expected total runtime: approximately 78–86 seconds. This leaves room for titles and product truth while staying comfortably above 70%.

### Generation style anchors

Every shot prompt must follow the **official HeyGen Video prompt grammar** — long and
specific; name a real camera body/lens/move, never "cinematic"; ask for texture and then
forbid the model's default corrections; rule out invented logos and lettering; say where
things touch; describe the sound (room tone, two or three effects, distance) and add
"no music"; set an explicit duration and a fixed seed, and record both in provenance.
The full grammar, the good-at/bad-at matrix, and the launch-film techniques are in
[HEYGEN-CONTEST-RESEARCH.md](HEYGEN-CONTEST-RESEARCH.md) §2 and §7 — including the two
hard rules for our material: **paper motion and close hand work are the model's weakest
suites** (hero transformation is built by last-frame chaining, changes land on the cut,
hands stay at the frame edge or still).

Consistent vocabulary across generations:

- `intimate cinematic miniature interior`
- `shot on an ARRI Alexa Mini LF, 50mm T2, locked off on a tripod, shallow depth of field`
- `handmade paper photograph texture`
- `real wooden dining-room objects, gently imperfect`
- `warm practical lamp light, muted colour, no teal-orange grade`
- `no logos, no printed words, no lettering anywhere in frame`
- `room tone + [two or three named effects], no music`
- `emotionally quiet, no horror`

Prefer rooms, hands at frame edges, objects, animals, paper, light, and camera movement over photorealistic human faces. Human faces are the highest uncanny-valley risk and are unnecessary.

## 8. Text, narration, and sound

Narration should be sparse or absent. If used, maximum 45–70 words. The film should be understandable muted.

Candidate text spine:

1. `A gift can wait in a place.`
2. `A photograph can remember the way.`
3. `Every object is a clue.`
4. `Someone saved you a seat.`
5. `EnigmaGift`

Sound matters more than narration — and Video 1.0 generates its own diegetic
sound from the same prompt, so the plan is two layers:

- **Generated beds (in every shot prompt):** room tone plus two or three named
  effects with distances (paper settle, wood creak, ceramic tap, dog-tag jingle),
  and an explicit "no music" clause — a music bed appears otherwise.
- **Edit layer:** restrained warm piano/strings or original ambient texture, no
  commercial tracks, no exaggerated magical risers, mixed over the generated beds.

Audio must be owned or properly licensed. Keep licence/source notes in the provenance
folder. Dialogue, if any, fits at roughly 2.5 words per second of generated speech.

## 9. Production workflow

Create a contest production folder inside this repo or an ignored asset workspace, whichever matches current repo conventions:

```text
deliverables/heygen-contest/
  README.md                  # local index and current status
  prompts/                   # one markdown/text file per generation batch
  qualifying-clips/          # untouched original HeyGen exports
  project/                   # HyperFrames/editor project files
  audio/                     # owned/licensed audio + licence notes
  graphics/                  # titles, paper assets, stills
  exports/                   # review exports and final master
  provenance.csv             # machine-readable record
  provenance.md              # human-readable summary + runtime math
```

Do not commit large generated media if the repo is not already structured for that; use `.gitignore` or external storage as appropriate, but preserve the files locally and in backups.

### Required provenance fields

For every clip:

```csv
shot_id,filename,heygen_video_id,prompt_version,generated_at,duration_sec,runtime_start,runtime_end,screen_area_pct,qualifying,notes
```

Also track every non-qualifying segment:

```csv
segment_id,source,type,runtime_start,runtime_end,screen_area_pct,rights_basis,notes
```

`provenance.md` must include:

- total runtime
- qualifying seconds and percentage
- non-qualifying seconds and percentage
- overlap/picture-in-picture assumptions
- video IDs in timeline order
- final export checksum or file size/date
- disclosure/copy draft

## 10. Editing guidance

HyperFrames, Editframe, or a conventional editor may be used for assembly. The contest hub explicitly names HyperFrames as an accepted finishing tool, so this is not a compliance risk. The edit system is not the contest differentiator; the footage, transitions, pacing, and finish are.

Principles:

1. Use paper/photo folds as the main transition grammar, consistent with `notes/MOTION.md` and `notes/CRAFT.md`.
2. Do not overuse morphs. One hero unfolding is enough; supporting transitions should feel physically motivated.
3. Grade toward warm print/lamplight. Hide 768p limitations with texture, grain, soft contrast, shallow focus, and deliberate framing rather than AI upscaling.
4. Keep text quiet and sparse. Instrument Serif or an already-used EnigmaGift typeface is acceptable if licensed/available; do not introduce a generic SaaS look.
5. Captions should be present if narration or dialogue exists, but the story must read visually without them.

## 11. Acceptance criteria before owner review

A production agent may call the candidate complete only when all are true:

- [ ] Final runtime is 75–90 seconds.
- [ ] Qualifying HeyGen MCP runtime is at least 75% of total runtime, not merely the 70% legal minimum.
- [ ] No other AI-generated video/upscaled/enhanced footage is present.
- [ ] Every qualifying clip has an original file and video ID recorded.
- [ ] `provenance.csv` and `provenance.md` are complete.
- [ ] First five seconds are visually understandable with sound off.
- [ ] The emotional turn is understandable without reading the repo.
- [ ] The product does not overclaim the unshipped world-first roadmap.
- [ ] No real identifiable person/private photo is used without consent.
- [ ] Music and sound sources are documented.
- [ ] AI-generated-content disclosure copy is drafted.
- [ ] X post copy and Typeform answers are drafted but not submitted.
- [ ] Final export, thumbnail/frame still, and provenance pack are stored in one folder for owner comparison.

## 12. Suggested X/Typeform copy — draft only, do not post

Draft X copy:

```text
#HeyGenVideoContest @HeyGenMCP

Someone saved you a seat.

A short film about photographs, places, and the objects that remember us — made for EnigmaGift.

AI-generated video disclosure: the majority of this film was generated with HeyGen Video 1.0 through HeyGen MCP during the contest period. Product captures, titles, sound, and graphics are original or controlled by the entrant.
```

Keep the final copy under X limits after the exact footage ratio and credits are known.

Draft category answer: `Best Story or Skit`

Draft tools answer:

> HeyGen Video 1.0 via HeyGen MCP for qualifying footage; HyperFrames/editor assembly; original motion graphics and product capture; owned/licensed sound. No other AI video-generation tools used for moving footage.

## 13. Timeline to the deadline

> **Revised 2026-11-29.** The original Nov 26–28 schedule did not start: as of
> this revision no MCP test clip or generation exists and `deliverables/heygen-contest/`
> has not been created. The contest closes **Tue Dec 1, 11:59:59 PM PT** — roughly
> three days from this revision. The descope decisions below are therefore part of
> the plan, not contingencies. Weekly Spotlight windows (Nov 13/20/25) are already
> gone; Most Viral counts only entries the judges score 70/100 or higher, so there
> is no prize reason to trade finish for speed.

### Fri Nov 28 → Sat Nov 29 (recovery window)

- Generate the harmless MCP test clip **first** and record the video ID.
- If access or monthly allowance blocks production, email `support@heygen.com`
  with the contest in the subject the same hour, and cut scope (below).
- Generate the shot 3 hero transition and one alternate immediately after.
- Lock the shot list and prompt language; no new concept work after this point.

### Sat Nov 29 → Sun Nov 30

- Generate remaining primary clips (shots 1–2, 4–9). No alternates except shot 3.
- Assemble rough cut, sound pass, grade, titles, captions, end card.
- Validate runtime/provenance math as you cut, not afterwards.

### Sun Nov 30

- Polish only. Export review master plus provenance pack.
- Deliver to the owner for comparison against the parallel candidates.

### Mon Dec 1

- Reserved for owner submission mechanics only. No generation, no new edits
  unless the owner explicitly asks.

### Descope ladder (apply top-down the moment any step slips)

1. Drop the shot 10 product capture; the end card carries attribution
   (graphics-only, still inside the 30% budget).
2. Drop the shot 8 alternate and shot 3's second alternate.
3. Compress shots 5 and 6 into one memory-density shot; target runtime ~75s.
4. If generation is unavailable entirely, this candidate is dead — do not
   substitute non-qualifying footage. Report to the owner instead.

## 14. Anti-goals

- No generic montage of unrelated cinematic shots.
- No feature tour.
- No fake live-product 3D interface.
- No real family member, celebrity, public figure, or recognizable private person.
- No horror corridor, uncanny face close-up, or melodramatic crying.
- No public WIP posts.
- No submission/posting without owner approval.

## Production progress log

### 2026-11-29 — MCP generation sprint started

- Devin's authenticated HeyGen MCP session is connected as Papa Jams; qualifying generation is therefore available without the separate Vibe login.
- Official rules re-check: ordinary free accounts receive 3 shared video generations/month, max 15s at 768p; contest access assistance is available when insufficient for necessary entries. Watermarks/provenance must not be stripped.
- Compressed sprint adopted: six generations total, three before the Nov 30 allowance reset and three after. The required harmless test is useful shot 1.
- G1 shot 1 completed and archived: video id `6255dc8bc9d94acb8e9c82b4f0e22108`, seed `290101`, 5s.
- G2 establishing photograph completed and archived: video id `73b9bf3436544e27a5a3de3bec89adca`, seed `290102`, 8s.
- G3 hero reveal completed and archived through `image_to_video` from G2's final frame: video id `1077bd47ee5d440e92d8bc64a1757802`, seed `290103`, 10s. Contact-sheet review shows the photograph frame receding into the room successfully.
- November free generation allowance is now exhausted (0/3). G4-G6 are ready in `deliverables/heygen-contest/prompts/batch-01.md` and wait for reset or contest-access assistance.


### 2026-11-29 — Claude/Codex contest-access test

- HeyGen support initially described the MCP route as free but did not confirm contest-specific overage access.
- Claude Code was connected successfully to HeyGen MCP using OAuth, but Claude Code itself could not run because its Anthropic API credit balance was too low.
- Codex was connected successfully to HeyGen MCP using OAuth. Codex could call `get_account_info`, confirming the same Papa Jams free account and 0/3 videos remaining.
- Codex was then configured with least-privilege approval for only `text_to_video`, `image_to_video`, and `reference_to_video`. A real G4 `text_to_video` submission reached HeyGen but was rejected with `402 insufficient_credit`: “You have used up your free videos for this month.”
- Conclusion: connecting through Claude/Codex does **not** bypass the account-level free allowance. Additional contest access still requires HeyGen support intervention or the Nov 30 allowance reset.
