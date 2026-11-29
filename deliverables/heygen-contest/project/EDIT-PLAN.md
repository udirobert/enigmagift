# Edit plan — *Someone Saved You a Seat*

## Creative intent

A quiet miniature mystery: a gift is not explained; it is discovered as a place that has been kept for someone. The film must read muted, with sparse text and tactile sound. No faces, no horror, no celebrity likeness, no commercial music, no unreadable AI lettering.

Text spine candidates, in order:

1. “A gift can wait in a place.”
2. “A photograph can remember the way.”
3. “Every object is a clue.”
4. “Someone saved you a seat.”
5. “EnigmaGift”

Use at most four text moments. Keep them small and low in frame so full-frame qualifying footage still dominates screen area.

## Timeline draft

Timing assumes the six planned source clips. Final pacing can adjust after watching G4–G6, but do not drop below 75% qualifying screen-area runtime.

| time | source | duration in edit | treatment | sound |
| ---: | --- | ---: | --- | --- |
| 0.0–5.6 | G1 shot01-test | 5.6 | play at ~0.9 rate; full frame; small line 1 fade-in at 1.0 | generated paper/room bed under soft piano/pad |
| 5.6–15.0 | G2 shot02-establishing | 9.4 | play at ~0.85 rate; hard cut from G1; no overlay until final 2s | generated room tone; clock slightly forward |
| 15.0–27.5 | G3 shot03-hero | 12.5 | play at ~0.8 rate; let transformation play uninterrupted | lamp hum/dog breath emerge as room opens |
| 27.5–45.1 | G4 room evidence | 17.6 | play at ~0.85 rate; optional reframes/crop-ins count as qualifying editing | dog breathing, room tone, one clock tick |
| 45.1–62.7 | G5 note/time | 17.6 | play at ~0.85 rate; overlay line 3 briefly near 50s | lamp hum, sparse piano/pad swell |
| 62.7–72.1 | G6 return print | 9.4 | play at ~0.85 rate; overlay line 4 in final 3s if needed | sound narrows back to paper/clock |
| 72.1–78.0 | owned end card | 5.9 | matte warm black/paper texture; “EnigmaGift” and one-line product truth | music resolves; no additional AI footage |

Estimated final runtime: 78.0s. Estimated qualifying runtime before overlay deductions: 72.1s = 92.4%. Even with conservative opaque-overlay deductions, this leaves ample margin over the 75% acceptance target.

## HyperFrames implementation notes

- Copy source MP4s into `project/film/assets/` under stable names; originals remain untouched in `qualifying-clips/`.
- Use `data-playback-rate` per clip; retiming is expressly permitted and does not remove qualifying status.
- Videos keep generated sound with `data-has-audio="true"` unless the mix requires detaching audio. If detached, keep linked clip timing exact.
- Use `object-fit: cover` for 1344×768 inputs on 1920×1080 canvas. Do not upscale with AI; ordinary scaling/cropping in the edit is permitted.
- Do not cover or crop out the HeyGen watermark. Rules §9.3 prohibit stripping/falsifying/concealing supplied provenance marks.
- End card and text are owned vector/HTML graphics only.

## Post-reset generation runbook

1. Confirm allowance with HeyGen MCP `get_account_info`.
2. Submit G4 exactly as written in `prompts/batch-01.md` (`text_to_video`, 15s, seed `290104`).
3. Poll `get_model_video`; download the signed URL immediately to `qualifying-clips/shot04-06-room-evidence_g4_<video_id>.mp4`.
4. Submit G5 exactly as written (`text_to_video`, 15s, seed `290105`) and archive on completion.
5. Submit G6 exactly as written (`text_to_video`, 8s, seed `290106`) and archive on completion.
6. Update `provenance.csv` and `provenance.md` before editing; never overwrite originals.
7. If a submission fails because allowance is unavailable despite the reset, use the official-rules remedy: support@heygen.com, subject including “HeyGen Video Contest”, explaining that ordinary shared free allowance is insufficient for necessary contest participation and requesting contest access under §4.1/§4.6. Do not use API/CLI/web-app generation as a substitute.

## Owner approval gate

Stop after the master, provenance, captions/export, and submission metadata are ready. Do not post to X, submit Typeform, publish a preview link, or share WIP publicly without explicit owner approval.
