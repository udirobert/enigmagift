// Ops report — volume, funnel, revenue estimate, and the health signals to
// reconcile against provider dashboards. Runs against the live DB on Fly:
//
//   fly -a enigmagift-api ssh console -C "node /app/scripts/ops-report.mjs"
//
// (locally: DB_PATH=./enigmagift.db node scripts/ops-report.mjs)
import { DatabaseSync } from 'node:sqlite';

const DB_PATH = process.env.DB_PATH || '/data/enigmagift.db';
const PRICES_PENCE = { trail: 499, hide: 999, set: 1900 };

let db;
try {
  db = new DatabaseSync(DB_PATH, { readOnly: true });
} catch (e) {
  console.error(`cannot open ${DB_PATH}: ${e.message}`);
  process.exit(1);
}

const q = (sql, ...args) => db.prepare(sql).all(...args);
const one = (sql, ...args) => db.prepare(sql).get(...args);
// older DBs may miss newer columns — degrade gracefully instead of dying
const hasCol = (table, col) => q(`PRAGMA table_info(${table})`).some((r) => r.name === col);
const safeOne = (sql, ...args) => { try { return one(sql, ...args); } catch { return { c: 'n/a' }; } };

console.log('=== enigmagift ops report —', new Date().toISOString(), '===\n');

console.log('-- configured capabilities (presence only, never values) --');
for (const key of [
  'SANDBASE_API_KEY',
  'GROQ_API_KEY',
  'CLOUDFLARE_API_TOKEN',
  'CLOUDFLARE_ACCOUNT_ID',
  'GEMINI_API_KEY',
  'STRIPE_WEBHOOK_SECRET',
  'STRIPE_API_KEY',
  'RESEND_API_KEY',
  'RECRAFT_API_KEY',
  'FAL_KEY',
]) console.log(`${key}:`, process.env[key] ? 'configured' : 'missing');
console.log('VISION_PROVIDERS:', process.env.VISION_PROVIDERS ? process.env.VISION_PROVIDERS : 'all (default)');
console.log('ENABLE_EXPERIMENTAL_ROUTES:', process.env.ENABLE_EXPERIMENTAL_ROUTES === 'true' ? 'true' : 'false');
console.log('ALLOW_UNPAID_SEAL:', process.env.ALLOW_UNPAID_SEAL === 'true' ? 'true — dangerous in production' : 'false');
console.log('MAIL_FROM:', process.env.MAIL_FROM ? 'configured' : 'missing');

console.log('\n-- provider balances (read-only, values never keys) --');
if (process.env.SANDBASE_API_KEY) {
  try {
    const r = await fetch('https://api.sandbase.ai/v1/account/balance', {
      headers: { authorization: `Bearer ${process.env.SANDBASE_API_KEY}` },
      signal: AbortSignal.timeout(5000),
    });
    const j = await r.json().catch(() => ({}));
    console.log('SandBase balance:', r.ok ? `$${j.balance ?? 'unknown'}` : `unavailable (${r.status}${j.error ? `: ${String(j.error).slice(0, 80)}` : ''})`);
  } catch (e) {
    console.log('SandBase balance: unavailable (', e.message, ')');
  }
} else console.log('SandBase balance: key missing');
if (process.env.FAL_KEY) {
  try {
    const r = await fetch('https://api.fal.ai/v1/account/billing?expand=credits', {
      headers: { authorization: `Key ${process.env.FAL_KEY}` },
      signal: AbortSignal.timeout(5000),
    });
    const j = await r.json().catch(() => ({}));
    const balance = j.credits?.current_balance;
    console.log('fal.ai balance:', r.ok && Number.isFinite(Number(balance))
      ? `$${balance} ${j.credits?.currency || 'USD'}`
      : `unavailable (${r.status}${r.status === 403 ? ': scoped runtime key; use dashboard for balance' : ''})`);
  } catch (e) {
    console.log('fal.ai balance: unavailable (', e.message, ')');
  }
} else console.log('fal.ai balance: key missing');
if (process.env.RECRAFT_API_KEY) {
  try {
    const r = await fetch('https://external.api.recraft.ai/v1/users/me', {
      headers: { authorization: `Bearer ${process.env.RECRAFT_API_KEY}` },
      signal: AbortSignal.timeout(5000),
    });
    const j = await r.json().catch(() => ({}));
    const credits = Number(j.credits);
    console.log('Recraft API units:', r.ok && Number.isFinite(credits) ? `${credits} (~$${(credits / 1000).toFixed(2)})` : `unavailable (${r.status})`);
  } catch (e) {
    console.log('Recraft API units: unavailable (', e.message, ')');
  }
} else console.log('Recraft API units: key missing');

console.log('-- gifts --');
console.log('by status:', q("SELECT status, COUNT(*) c FROM gifts GROUP BY status ORDER BY c DESC"));
console.log('by tier/mode:', q("SELECT COALESCE(tier,'-') tier, mode, COUNT(*) c, SUM(paid) paid FROM gifts GROUP BY tier, mode ORDER BY c DESC"));
const paid = q("SELECT COALESCE(tier,'-') tier, COUNT(*) c FROM gifts WHERE paid=1 GROUP BY tier");
const revenuePence = paid.reduce((s, r) => s + (PRICES_PENCE[r.tier] ?? 0) * r.c, 0);
console.log('paid by tier:', paid, `→ estimated gross £${(revenuePence / 100).toFixed(2)}`);
console.log('drafts (unsealed) total:', one("SELECT COUNT(*) c FROM gifts WHERE status IN ('reading','ready','error')").c,
  '| in last 7d:', one("SELECT COUNT(*) c FROM gifts WHERE status IN ('reading','ready','error') AND created_at > datetime('now','-7 days')").c,
  ' ← drafts burn vision $ before payment');

console.log('\n-- hybrid first read (Firebase AI Logic) --');
if (hasCol('gifts', 'hybrid_reads')) {
  console.log('gifts with supplied hybrid reads:', one('SELECT COUNT(*) c FROM gifts WHERE hybrid_reads IS NOT NULL').c);
  const useRows = q("SELECT data FROM events WHERE name='hybrid_read_use'");
  const totals = { supplied: 0, used: 0, legacyVisionUsed: 0, onDevice: 0, cloudFallback: 0 };
  for (const row of useRows) {
    try {
      const d = JSON.parse(row.data || '{}');
      for (const k of Object.keys(totals)) totals[k] += Number(d[k]) || 0;
    } catch {}
  }
  console.log('pipeline use totals:', totals, '| events:', useRows.length);
  if (totals.supplied) {
    console.log('hybrid reuse rate:', `${Math.round((100 * totals.used) / totals.supplied)}%`, '— low values mean validation/photo-index fallback is absorbing client reads');
  }
} else {
  console.log('hybrid_reads column not present (old schema)');
}

console.log('\n-- trails --');
console.log('total:', one('SELECT COUNT(*) c FROM trails').c,
  '| unlocked:', one('SELECT COUNT(*) c FROM trails WHERE unlocked=1').c,
  '| expired:', hasCol('trails', 'expires_at')
    ? one("SELECT COUNT(*) c FROM trails WHERE expires_at IS NOT NULL AND expires_at < datetime('now')").c
    : 'n/a (old schema)');

console.log('\n-- packs --');
console.log(q('SELECT id, credits_left, purchase_gift_id FROM packs'));

// Founding Creators — attribution and the commission ledger. Degrades
// gracefully on a DB predating the tables.
try {
  console.log('\n-- founding creators --');
  console.log('live creators:', one('SELECT COUNT(*) c FROM creators WHERE revoked_at IS NULL').c,
    '| revoked:', one('SELECT COUNT(*) c FROM creators WHERE revoked_at IS NOT NULL').c);
  console.log('creator-referred gifts:', one("SELECT COUNT(*) c FROM gifts WHERE referred_by LIKE 'c_%'").c,
    '| of which paid:', one("SELECT COUNT(*) c FROM gifts WHERE referred_by LIKE 'c_%' AND paid=1").c);
  console.log('commissions by status:', q('SELECT status, COUNT(*) n, SUM(amount_minor) minor FROM commissions GROUP BY status'));
  const payable = q("SELECT creator_token, COUNT(*) n, SUM(amount_minor) minor FROM commissions WHERE status='accrued' AND created_at <= datetime('now','-30 days') GROUP BY creator_token");
  console.log('payable now (accrued >30 days):', payable.length ? payable : 'none');
} catch {
  console.log('\n-- founding creators: tables not present (old schema) --');
}

console.log('\n-- entitlement/payoff integrity --');
console.log('paid but not delivery-entitled:', safeOne('SELECT COUNT(*) c FROM gifts WHERE paid=1 AND COALESCE(delivery_entitled,0)=0').c);
console.log('sealed but not delivery-entitled (legacy rows blocked at read time):', safeOne("SELECT COUNT(*) c FROM gifts WHERE status='sealed' AND COALESCE(delivery_entitled,0)=0").c);
console.log('recipient links attached to unentitled gifts (legacy rows blocked at read time):', safeOne('SELECT COUNT(*) c FROM trails t JOIN gifts g ON g.id=t.gift_id WHERE COALESCE(g.delivery_entitled,0)=0').c);
console.log('worlds ready/failed/worlding/pending:', q("SELECT COALESCE(world_status,'pending') s, COUNT(*) c FROM gifts GROUP BY s ORDER BY c DESC"));
console.log('portraits ready/failed/painting/skipped/pending:', q("SELECT COALESCE(portrait_status,'pending') s, COUNT(*) c FROM gifts GROUP BY s ORDER BY c DESC"));
console.log('stale worlds marked worlding >10min:', safeOne("SELECT COUNT(*) c FROM gifts WHERE world_status='worlding' AND world_started_at < datetime('now','-10 minutes')").c);
console.log('stale portraits marked painting >10min:', safeOne("SELECT COUNT(*) c FROM gifts WHERE portrait_status='painting' AND portrait_started_at < datetime('now','-10 minutes')").c);

console.log('\n-- funnel events (all time) --');
console.log(q("SELECT name, COUNT(*) c FROM events GROUP BY name ORDER BY c DESC LIMIT 25"));
const picks = q("SELECT name, data FROM events WHERE name LIKE 'round_%_picked'");
let right = 0;
for (const p of picks) { try { if (JSON.parse(p.data || '{}').correct) right++; } catch {} }
console.log(`round picks: ${picks.length}, correct: ${right} (${picks.length ? Math.round((100 * right) / picks.length) : 0}%)`);
const webhookRows = q("SELECT data FROM events WHERE name='webhook_ok'");
const syntheticWebhooks = webhookRows.filter((r) => String(r.data || '').includes('evt_ops_smoke_')).length;
console.log('webhook_ok (verified Stripe events that landed):', webhookRows.length, `of which synthetic ops smoke: ${syntheticWebhooks}`);
console.log('markpaid_pending (client claims we could NOT verify — fine, webhook is truth):', one("SELECT COUNT(*) c FROM events WHERE name='markpaid_pending'").c);
console.log('seal_blocked_unpaid (payment boundary held):', one("SELECT COUNT(*) c FROM events WHERE name='seal_blocked_unpaid'").c);
console.log('shared_back (recipients sent a note back):', one("SELECT COUNT(*) c FROM events WHERE name='shared_back'").c);
const dwellRows = q("SELECT name, data FROM events WHERE name LIKE 'round_%_dwell'");
const dwellMs = [];
for (const row of dwellRows) {
  try {
    const ms = Number(JSON.parse(row.data || '{}').ms);
    if (Number.isFinite(ms)) dwellMs.push(ms);
  } catch {}
}
console.log('round dwell events:', dwellRows.length, dwellMs.length
  ? `avg ${Math.round(dwellMs.reduce((a, b) => a + b, 0) / dwellMs.length / 1000)}s, max ${Math.round(Math.max(...dwellMs) / 1000)}s`
  : 'no timing data yet');
for (const name of ['reveal_complete', 'letter_read', 'world_loaded', 'world_failed', 'client_error']) {
  console.log(`${name}:`, one('SELECT COUNT(*) c FROM events WHERE name=?', name).c);
}

console.log('\n-- reconcile (manual steps) --');
console.log('1. Stripe dashboard → Developers → Webhooks → we_… → "Recent deliveries": all 2xx?');
console.log('   Compare count with non-synthetic webhook_ok above — a gap means lost paid events.');
console.log('2. Stripe → Balance → payouts for the same window vs estimated gross above.');
console.log('3. fal.ai + SandBase + Recraft dashboards → spend in the same window (drafts included).');
console.log('   DIGITAL-HUNT.md models ~10p/read per draft; if drafts(7d) × 10p is large vs paid revenue, tighten or gate the read behind payment.');
