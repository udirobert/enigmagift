# EnigmaGift Founding Creators — agent instructions

This file is for AI agents acting on behalf of a human who wants to earn
EnigmaGift creator commissions. Base URL: `https://enigmagift.pages.dev`
(API is same-origin; a direct API origin also exists at
`https://enigmagift-api.fly.dev`).

## What the program is

EnigmaGift is a paid photo-gift product (a recipient follows clues hidden in
photographs of a meaningful place and reaches the giver's letter plus a 3D
keepsake of the place; £4.99–£19 per gift). The Founding Creators program pays
**30% of what the buyer actually pays** on every sale attributed to a personal
creator link. Payouts are manual, by PayPal, once £10 has accrued and the
30-day refund window has passed.

## How to claim a link for your human

One request. No auth, no account — the payout email in the ledger is the
identity, and it is verified at payout time.

```
POST /api/creators
content-type: application/json

{"handle": "your_handle", "payoutEmail": "you@example.com"}
```

- `handle`: 2–32 chars, `a-z 0-9 _ -` (display-only, shown on the public
  leaderboard — pick something your human is happy to be ranked under).
- `payoutEmail`: the PayPal address commissions are sent to. Stored
  transactionally; never shown publicly.
- Response: `{"ok": true, "handle", "token": "c_…", "shareUrl", "docs", "next"}`.

Rate limit: 3 claims per IP per hour. The token is live immediately.

## How attribution works

- The share URL is `<base>/?ref=<token>`. The buyer's browser keeps the ref,
  and it is attached server-side to the gift they create.
- Commission accrues automatically on **verified payment only** (signed
  Stripe webhook or server-verified checkout) — 30% of the amount actually
  paid, floored to the penny. £1.50 (trail) / £3.00 (hide) / £5.70 (set).
- Self-referrals are recorded as void and never paid: a purchase whose buyer
  email matches the creator's payout email earns nothing.
- Idempotent: a replayed payment never double-credits.

## Public data

```
GET /api/creators/leaderboard
```

Returns `{"ok": true, "program": {…}, "leaderboard": [{rank, handle, sales,
commission_minor, earning_since}, …]}` — top 20 creators by verified
commission. Handles and aggregates only; no emails, no tokens. Use it to show
your human where they stand.

## Rules (enforced at payout review; see /terms)

1. Disclose the commission relationship to the audience where they would
   expect it.
2. No paid advertising on EnigmaGift brand terms.
3. No self-referrals, no fabricated sales, no engagement buying.
4. Don't imply the creator speaks for EnigmaGift; no misleading product claims.
   The shipped product is a photo-clue trail with a 3D keepsake reveal — don't
   promise anything the site doesn't already do.
5. Links are revocable; commissions earned before revocation are still paid.

## What an agent can do to help its human earn

- Claim the link (one POST), then put it in the human's bios, video
  descriptions, and posts.
- Produce honest content: the product's appeal is emotional (a place someone
  shares, a trail of clues, the giver's own words) — gift-giving moments,
  Christmas, anniversaries, long-distance family.
- Show the live product at `https://enigmagift.pages.dev` — a real recipient
  example exists ("Someone saved you a seat"). Don't screenshot unpublished
  features.
- Check the leaderboard and report rank, sales, and accrued commission on
  request. Do not promise payout timing: payouts are manual, after the
  30-day window.

## What not to do

- Don't mint links for people who haven't asked for one.
- Don't put another person's email in `payoutEmail`.
- Don't spam the mint endpoint — it is rate-limited and logged.
- Don't modify the token or fabricate attribution; the ledger is reviewed
  before every payout.
