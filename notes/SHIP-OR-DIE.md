# Ship or Die — closed contest archive

**Status:** closed — not entered · **Last reviewed:** 2026-11-30

> **Outcome (2026-11-30): EnigmaGift is not entering the contest.** The rules
> were accepted at 2026-11-30 11:11:47 UTC and the entry was created at
> 2026-11-30 08:45 UTC, while the product's first commit is 2026-11-17 14:16 UTC
> and its payment links went live 2026-11-21. That fails the acceptance gate, so
> the contest plan below is retained as a record, not as an active workstream.
> The business continues outside the contest; see [PLAN.md](PLAN.md).

This note is not a product roadmap and is no longer an operating plan. It
preserves the commercial and compliance analysis that was written for a possible
Ship or Die **$100K Hackathon** entry. **Every recommendation below was
conditional on eligibility and is now void as contest guidance.** Where it
conflicts with [PLAN.md](PLAN.md), PLAN wins. Current launch opportunities live
in [LAUNCH-OPPORTUNITIES.md](LAUNCH-OPPORTUNITIES.md).

Primary sources:

- Contest dashboard: <https://www.ship-or-die.com/100k-hackathon/dashboard>
- Official rules: <https://www.ship-or-die.com/100k-hackathon/rules>
- TrustMRR benchmark examples cited below, checked 2026-11-30.

---

## 1. What the contest actually rewards

This is not a demo-quality competition. Winners are ranked by **verified
profit**, not applause, product taste, sponsor usage, or technical ambition.

```text
profit = money received
       - refunds
       - chargebacks
       - payment fees
       - attributable paid marketing
```

Important consequences:

1. **Cash collected now beats theoretical MRR.** One-time and lifetime purchases
   count when received; subscription value does not help unless the cash is
   actually collected inside the window.
2. **High upfront prices beat tiny consumer prices.** A £49 buyer is worth ten
   £4.99 buyers before fees and support burden.
3. **Paid acquisition is dangerous until conversion is proven.** Every ad pound
   reduces contest profit whether or not it produces a buyer.
4. **Low delivery cost matters even though provider costs are not deducted.**
   Selling below the cost of fulfilling a gift is prohibited, and negative unit
   economics are not a real business even if the contest formula ignores some
   hosting/AI costs.
5. **The public leaderboard is provisional revenue.** Final ranking is manually
   verified profit. Do not optimise for screenshot revenue at the expense of
   refunds, chargebacks, affiliate waste, or compliance. Refunds issued after
   the window but before winners are confirmed still reduce profit.

---

## 2. Eligibility is the first gate

The contest requires a **brand-new digital product** started after both:

- the official contest start, **2026-11-16 13:00 UTC**; and
- the owner's acceptance of the rules in the dashboard.

The window is **30 days**, ending **2026-12-16 13:00 UTC**. As of 2026-11-30
that leaves 16 days, and joining later does not extend it.

Entry is **solo only**: one person, one entry, one active product. Paid
marketing help (creators, a VA) is allowed; a co-founder, partner, or anyone
with a stake in the business is not.

Prior code, prototypes, assets, landing pages, customers, or revenue for the
same business are disqualifying. Renaming or repackaging an existing product is
not a new product. Two things that are _not_ disqualifying: owning the domain or
business name earlier, and recreating an earlier design pattern in fresh code
after launch — [RESEARCH.md](RESEARCH.md) §5 already relies on that distinction.
Copying the code, assets, copy, or landing page itself is not allowed.

EnigmaGift's first local git commit is dated **2026-11-17** with the subject
“EnigmaGift: research log and concept”. That passes the official-start date,
but it does **not** by itself prove eligibility.

### Verified eligibility record (checked 2026-11-30)

- Rules accepted: **2026-11-30 11:11:47 UTC** (`acceptedRulesAt`, rules version
  2026-11-16).
- First local commit: **2026-11-17 14:16 UTC** — nearly 13 days earlier.
- Stripe payment links live: **2026-11-21** — 9 days earlier.
- Account pre-registered: **2026-11-15 15:01 UTC** (`userId` ObjectId);
  sign-up confirmation email 2026-11-15 15:01, launch email 2026-11-16 15:08.
- First dashboard visit: **2026-11-30 08:45:12 UTC** (Brave history; the
  `businessId` ObjectId is created at the same second). No dashboard visit in
  Brave or ego lite history between 2026-11-16 and 2026-11-29; on 2026-11-17
  the main marketing page was opened at 13:28, not the dashboard.
- Rules accepted **9 seconds after the magic-link login** at 11:11:38 on
  2026-11-30 (ego lite history), which is what a first acceptance looks like.
- Contest entry record created: **2026-11-30 08:45 UTC** (`businessId`
  ObjectId); `previousBusinesses` is empty.
- Entry state: `businessId 6b0d37987cd214d2a622c214`, `reviewStatus: pending`,
  no website saved, no traffic-tracker key, TrustMRR not connected.

On the recorded timestamp this fails the acceptance gate: the product and its
payment path existed before the rules were accepted.

**Conclusion: EnigmaGift does not qualify.** The acceptance gate was crossed on
**2026-11-30 11:11:47 UTC**, thirteen days after the first commit and nine days
after the payment links went live. The earlier registration (2026-11-15) was
only a sign-up; the contest dashboard was not opened until 2026-11-30 08:45, and
the rules were not accepted until 11:11:47.

**Residual uncertainty:** these are local browser histories. A phone or another
machine could in principle hold an earlier acceptance. The server record is the
only authority, and it currently says 2026-11-30 11:11:47; the page keeps no
history and the Accept button stays clickable, so do not click it again. If the
owner believes they accepted on 2026-11-16 from another device, ask the
organisers to confirm the original timestamp via the dashboard's "Ask a
question" or `crew@email.ship-or-die.com` before abandoning the entry. Absent that
confirmation, treat the entry as ineligible.

Do not attempt to launder existing work into eligibility. The rules explicitly
allow disqualification for pre-start work, and finalists are reviewed by hand
against code, domain, and Wayback history.

---

## 3. Contest measurement chain — archived and void

This was the measurement chain the contest would have required before public
distribution. It is retained to explain why the entry was high-risk; it is not
an instruction to add a contest tracker or connect TrustMRR now.

| Requirement                   | Why it matters                                     | State to reach                                                                                                                                                                                         |
| ----------------------------- | -------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Official traffic tracker      | Required before traffic or first payment           | `https://www.ship-or-die.com/hackathon/verify.js` with the dashboard `data-site` key on the SPA shell; CSP allows the script **and** its POST; a fresh browser shows a 200 to `/api/hackathon/traffic` |
| TrustMRR listing + connection | Revenue verification and leaderboard entry         | Listing created (decide anonymous mode deliberately); Stripe connected; the connection covers the whole window, not just from connection day                                                           |
| Stripe isolation              | Manual review must attribute payments cleanly      | EnigmaGift payments identifiable and separate from any other product in the account; no other product's revenue inside the window                                                                      |
| Pre-tracker activity check    | The tracker must precede traffic and first payment | Charges and visitors between 2026-11-21 (links went live) and tracker installation reviewed; disclose anything found                                                                                   |
| Payment links                 | Incorrect links destroy revenue and attribution    | Live production links only; `npm run verify:pages-build` passes                                                                                                                                        |
| Refund/chargeback handling    | These reduce final profit                          | Owner knows where refunds are issued and how commissions are clawed back                                                                                                                               |
| Marketing ledger              | Paid marketing reduces profit                      | Every ad, sponsorship, boost, paid placement, and affiliate/referral payout — **accrued or paid** — recorded against the customers it produced                                                         |
| Privacy notice                | The rules require the tracker to be disclosed      | `public/privacy.html` and `notes/API.md` no longer claim "no third-party trackers"; the tracker is described accurately                                                                                |

### Archived tracker implementation notes — do not execute

The tracker is a third-party script, and the current production headers block
it. If the entry had been eligible, making it record anything would have
required:

1. add `https://www.ship-or-die.com` to `script-src` and `connect-src` in
   `public/_headers` (and the mirror in `server/index.js` if the API ever
   serves HTML);
2. add the `<script defer src=".../verify.js" data-site="...">` tag to the SPA
   shell so recipient routes are covered, and to the static terms/privacy pages
   if you want full-site coverage;
3. update `public/privacy.html` and `notes/API.md`, which currently say "no
   third-party trackers — ever";
4. verify in a fresh browser that the script loads and that
   `POST https://www.ship-or-die.com/api/hackathon/traffic` returns 200.

The script sets no cookies and exits immediately when
`navigator.globalPrivacyControl` is true, so the privacy copy can stay honest:
one contest-verification script, no persistent identifiers.

If any meaningful traffic or payment had happened before tracker installation,
the compliant path would have been to resolve it transparently with the
organisers before scaling. None of this is active launch guidance now.

---

## 4. Current competitive benchmark

Checked 2026-11-30. These move daily; re-check before quoting them:

- `webdesign.so`, the current leading visible benchmark, showed **$18,248** in
  verified **revenue** on TrustMRR (the leaderboard is revenue, not profit). Its
  listed pricing was a **$219 one-time lifetime deal** followed by monthly
  plans.
- `MomCried`, a directly relevant emotional-gift entrant, sells narrated family
  memory films at **$49 / $89 / $149** with a free two-photo preview.
- `Bits & Bound`, another gift/keepsake entrant, positions around turning
  photos, messages, letters, and voice notes into a keepsake book.

The prize pool was raised on 2026-11-28 to **$150,000 across 10 places**
($45,000 for first) plus two hardware prizes; the event name is still the $100K
Hackathon. The ROI is better than the name suggests.

The lesson is not “copy those products.” The lesson is that credible competitors
are using **high-intent, high-upfront pricing**. EnigmaGift's current
£4.99–£19 ladder is emotionally accessible but commercially too small for a
30-day profit race.

Approximate sales needed to reach **£10,000 gross** at different average prices:

| Average order value | Required orders |
| ------------------: | --------------: |
|               £4.99 |          ~2,004 |
|               £9.99 |          ~1,001 |
|                 £19 |            ~527 |
|                 £29 |            ~345 |
|                 £49 |            ~205 |
|                 £79 |            ~127 |

Orders are only half the funnel. At a realistic 1–3% cold-traffic conversion,
those order counts imply:

| Orders | Visitors at 3% | Visitors at 1% | Visitors/day at 3% (16 days) |
| -----: | -------------: | -------------: | ---------------------------: |
|    527 |        ~17,600 |        ~52,700 |                       ~1,100 |
|    345 |        ~11,500 |        ~34,500 |                         ~720 |
|    205 |         ~6,800 |        ~20,500 |                         ~430 |
|    127 |         ~4,200 |        ~12,700 |                         ~260 |

That is the binding constraint, not the price. A £29 tier sold to nobody
changes nothing; 345 orders in 16 days means roughly 700–2,200 qualified
visitors every day.

This is why the contest changes the pricing conversation. Waiting for 25 paid
£4.99 gifts before testing price may be correct for a slow product experiment;
it is too slow for this contest.

---

## 5. Pricing implication for EnigmaGift

The current tiers are:

- **The Trail — £4.99**, fully digital
- **The Hide — £9.99**, digital trail plus a code the _buyer_ hides; EnigmaGift
  ships nothing physical
- **The Set — £19** for three hunts, so the per-hunt value is ~£6.33

They should not remain the primary commercial shape without an explicit owner
decision. The contest-shaped recommendation is:

1. Keep a low-friction simple trail if it helps conversion, but do not make it
   the visual default.
2. Make the **keepsake/value bundle** the default purchase.
3. Add or repackage a premium tier in the **£29–£79** range before launch.
4. Anchor value around emotional completeness, not feature count:
   - the finished trail;
   - the giver's words;
   - the memory world;
   - the print-at-home keepsake;
   - delivery scheduling;
   - extra hunts or future credits.
5. Do not sell anything below the real cost of generation, support, and
   delivery — selling at a loss to pump revenue is explicitly disqualifying.

A possible contest ladder to test, not a final decision:

| Tier          | Possible price | Role                                  |
| ------------- | -------------: | ------------------------------------- |
| Simple Trail  |          £9.99 | low-friction entry, not the default   |
| Keepsake      |            £29 | default: complete digital keepsake    |
| Grand Gesture |        £59–£79 | premium multi-photo / multi-hunt gift |

Raising price is not a copy change: `Seal.tsx`, `Door.tsx`, `Dash.tsx`,
`types.ts`, the three Stripe Payment Links, and the Set-pack entitlement all
encode the current ladder. In a 16-day window, prefer repackaging existing
fulfilment (raise or retire The Set, add a premium bundle of existing credits
plus the print-at-home keepsake) over inventing a new fulfilment path.

The exact implementation may change. The strategic requirement does not: at
£29–£49, EnigmaGift needs hundreds of buyers, not thousands. But the §4 table is
**gross revenue**. With a 30% creator commission deducted as ad spend, a £29
sale nets roughly £19.70 before card fees, so £10,000 of profit needs ~508
affiliate sales — not 345. Fewer, larger, higher-margin orders are still the
right shape; do not quote the gross table as profit.

---

## 6. Product truth to preserve while monetising

The price increase only works if the product feels more crafted than generated.
[RESEARCH.md](RESEARCH.md) already says the market is paying for sentimental,
personal gifts around a £25 band and that buyers respond to evidence of effort.

The recipient moment remains the product:

1. they open a private link;
2. they recognise a real place or photograph;
3. they play through small moments of uncertainty;
4. they reach the giver's own words;
5. they keep or share something that feels like an artefact.

Do not let contest urgency turn the product into an “AI slop gift.” The correct
premium claim is not “more AI.” It is:

> A personal treasure hunt and keepsake made from the places and words that
> already mean something.

---

## 7. Archived distribution plan — not active

When this was drafted, sixteen days remained. The plan below was conditional on
eligibility. It is preserved because some ordinary launch lessons survive —
creator fit, recipient emotion, and distrust of unproven paid traffic — but the
contest deadlines and Ship or Die community tactics are void. Distribution
should favour channels where the emotional recipient moment can be shown
directly.

### Highest priority: affiliate/creator distribution

EnigmaGift already has a 30% creator commission system. That is a strategic
asset because affiliate spend is performance-based. It reduces profit only when
it produces revenue.

Recruit creators whose audiences already buy sentimental gifts:

- Christmas gift-guide creators;
- long-distance relationship creators;
- family/photo-memory creators;
- thoughtful-gift newsletters;
- anniversary and wedding-adjacent creators;
- lifestyle TikTok/Instagram accounts with high trust, not just reach.

At £29, a 30% commission is about £8.70 per sale. At £59, it is about £17.70.
That is meaningful enough to pitch.

Set a recruitment deadline: **five creators locked and briefed by 2026-12-03**,
or affiliate becomes theoretical in the time left. Commissions are deducted as
ad spend when accrued, not when paid — the £10 threshold and 30-day hold mean
most contest-window commissions are paid after the window. Do not let a creator
or VA buy the product to demo it, and record any comped gift at retail as
marketing spend.

### Organic short-form

Show the recipient reaction, not the interface. The repeatable content format
is:

1. recipient opens a link;
2. recognises the place/photo;
3. reacts to a clue;
4. reaches the giver's words;
5. reacts emotionally;
6. viewer learns they can make one before Christmas.

Make separate variants for partners, parents, siblings, best friends, and
long-distance relationships. Post repeatedly; do not wait for one perfect video.

### Direct and community launches

Useful surfaces include:

- personal network announcements — announcing is allowed; friends, family, and
  anyone you pay _buying_ is disqualifying;
- the Ship or Die community and Discord, where the audience already understands
  the contest;
- gift-guide roundups;
- Product Hunt or similar launch surfaces if the product is stable;
- relevant Reddit/Facebook/Discord communities, following their self-promotion
  rules;
- direct outreach to creators and newsletter operators.

### Paid ads

Avoid paid ads until organic or affiliate traffic proves:

- landing-page-to-checkout conversion;
- checkout completion;
- refund rate;
- recipient completion;
- which emotional message converts.

Paid marketing is deducted from contest profit. Do not buy unproven traffic.

---

## 8. Archived launch-blocking production work

The contest would not have excused broken fulfilment. The ordinary parts of
this list — domain, email, £0 checkout proof, recipient access, recovery, and
refunds — still matter outside the contest. The tracker/privacy step itself is
void. The original contest sequence was:

1. Install the contest traffic tracker and update the privacy notice (§3) —
   **contest-only and no longer applicable**.
2. Verify an owned sending domain and configure Resend customer email. The
   current `enigmagift.com` addresses are placeholders and the domain does not
   resolve; a premium price needs a real domain and a working support address.
3. Exercise the full live checkout path with a **100%-off promotion code on a
   live Payment Link** — real Checkout Session, real webhook, £0 received. A
   real self-purchase is a contest violation; do not run one.
4. Confirm payment webhook delivery, entitlement, email delivery, and world
   generation status for that checkout.
5. Verify the recipient link in a fresh mobile browser with no local storage or
   operator state.
6. Exercise the gift-recovery path for a buyer who loses the tab.
7. Confirm refund/support ownership.
8. Finish legal review of privacy, terms, provider retention claims, contact
   addresses, and governing law.
9. Record provider cost per paid gift for every tier, including abandoned
   pre-payment vision drafts, and compare it with price.
   [DIGITAL-HUNT.md](DIGITAL-HUNT.md) models 88–90% contribution; that excludes
   acquisition, VAT, refunds, and support.
10. If a new premium tier is added, build and test it before promotion — not
    during it.

Do not scale traffic while a buyer can pay and then fail to receive the gift.

---

## 9. Archived contest measurement rhythm

This was the measurement rhythm the contest would have required. The ordinary
business versions of these metrics remain useful, but there is no contest
leaderboard to feed. In addition to technical health, the original list was:

| Metric                       | Question it answers                            |
| ---------------------------- | ---------------------------------------------- |
| Unique tracked visitors      | Is distribution arriving?                      |
| Visitors needed vs received  | Can the channel produce the order count in §4? |
| Creation starts              | Does the promise make people try?              |
| Checkout starts              | Is the price/value proposition plausible?      |
| Paid gifts by tier           | Which package is carrying profit?              |
| Gross revenue                | Contest top-line before deductions             |
| Refunds/chargebacks          | Quality and expectation mismatch               |
| Affiliate-attributed revenue | Which creators deserve more attention?         |
| Marketing spend by channel   | What must be deducted?                         |
| Accrued commissions          | Is all marketing spend captured before payout? |
| Estimated contribution       | Are delivery and support costs covered?        |
| Recipient completion         | Is the product fulfilling the promise?         |
| Note-back/share-back         | Is the emotional loop strong enough to spread? |

The archived warning stands beyond the contest too: do not inflate numbers with
self-purchases, fake users, circular payments, hidden refunds, or undisclosed
marketing.

---

## 10. Closed decision summary

**Contest window:** 2026-11-16 13:00 UTC → 2026-12-16 13:00 UTC.

**Final decision:** **not entered — ineligible on the record.** Rules
acceptance was **2026-11-30 11:11:47 UTC**, thirteen days after the first
commit (2026-11-17 14:16 UTC) and nine days after the payment links went live.
The contest entry itself was created on 2026-11-30 08:45 UTC. Browser history
corroborates that the dashboard was first opened that morning.

There is no remaining contest go/no-go. Do not install the contest tracker,
connect TrustMRR for the contest, alter the privacy policy for that tracker,
hold back payments, or promote EnigmaGift as a Ship or Die entrant. The only
theoretical reopening path would be the organisers confirming an earlier
acceptance from another device; absent that confirmation, this chapter is
closed.

The ordinary business lessons that survive are:

- payment, delivery, recovery, refund, legal, and support trust come before
  traffic;
- creator/affiliate distribution is more aligned than unproven paid ads;
- the recipient's emotional reaction is the marketing asset, not AI capability;
- premium packaging is an ordinary unit-economics decision, not a leaderboard
  tactic;
- do not contort the product around a sponsor or contest integration.

Current sequencing lives in [PLAN.md](PLAN.md); current legitimate launch
opportunities live in [LAUNCH-OPPORTUNITIES.md](LAUNCH-OPPORTUNITIES.md).
