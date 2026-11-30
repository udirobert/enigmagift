# Verification suite (Kane CLI)

The photo-gift journey is verified by an assurance-designed Kane suite.
Tests are not hand-written: `photo-gift.md` is the requirements source the
suite was designed from, and every `_test.md` in `.testmuai/tests/` is tagged
with the acceptance criteria it verifies (`@verifies ac-…`).

For the 2026 KaneCLI Online Hackathon eligibility rules, repo-age evidence,
submission gaps and judging fit, see
[`../notes/KANECLI-HACKATHON.md`](../notes/KANECLI-HACKATHON.md). That file is
a time-boxed event snapshot; this file remains the operator guide for the
suite itself.

## Layout

- `photo-gift.md` — requirements the suite was designed from
- `fixtures.json` — fixture constants the gate turns into run variables
- `fixtures/not-jpeg.png` — non-JPEG input fixture
- `../.testmuai/tests/` — the designed, runnable release-blocking suite
- `../.testmuai/tests/superseded/` — superseded or invalidated designs kept for audit, not run by the gate
- `../scripts/verify-room.mjs` — the deploy gate

## Running the gate

```bash
npm run verify:room   # serve dist + replay the suite, block on failure
npm run deploy:room   # build → verify → deploy (refuses to deploy on failure)
```

`verify:room` serves `dog-gift-tabletop/dist` locally and proxies `/api` to
the production API — the same shape the deployed worker serves. It groups
suite members by the URL their Step 1 opens and replays each group with
`--override-start-url`, so the same tests work against any local port.
On failure it writes an agent-readable digest to
`.testmuai/verify-report.json` and exits 1, blocking the deploy.
Emergency bypass: `EG_SKIP_VERIFY=1 npm run deploy:room`.

Requires `kane-cli` signed in (`kane-cli login --oauth`) with credits for
replay.

## Fixtures

`fixtures.json` must never contain live recipient bearer tokens. Recipient
links are capabilities even when their contents are synthetic. The committed
file names the injection mechanism instead:

- `EG_TEST_VALID_GIFT_TOKEN` — a live non-sensitive seeded recipient token;
- `EG_TEST_REVOKED_GIFT_TOKEN` — a revoked seeded recipient token;
- or gitignored `.testmuai/fixtures.local.json` with `validGiftToken` and
  `revokedGiftToken` keys for local runs.

Unknown and broken-photo tokens are generated fresh for each verification run.
The broken-photo fixture remains synthetic but explicit: the local verification
proxy serves metadata from the live seeded gift while making its image endpoint
return 404, reproducing the damaged-image state without mutating production
data. `npm run verify:fixture-tokens` blocks 43-character token-shaped values
in the committed fixture file and runs in CI and before the room gate.

To reseed, create a non-sensitive gift through the creator, record its
recipient token only in the local file or CI secret, then create and close a
second non-sensitive gift for the revoked fixture. Do not commit either token.
Longer term, prefer ephemeral fixtures created and revoked during the run over
standing production fixtures.

## Superseded designs

Deadline-day Kane failures exposed three stale requirements/designs: JPEG-only
input language after the product learned PNG/WebP normalization, “local
storage” when the implementation uses IndexedDB-backed persistent storage, and
an ambiguous assertion that `Open the note` was an initial recipient control
when the shipped design reveals it only after the note is found. The affected
`_test.md` files are kept in `.testmuai/tests/superseded/` for audit rather
than silently deleted. Corrected recipient tests were regenerated through the
assurance workflow; replacement creator-side storage/format tests and the saved-recipient preview design remain
explicit coverage debt until they are redesigned and authored.

## Coverage

Run `kane-cli cover gaps` to see which use-cases and criteria have passing
tests versus designed debt.
