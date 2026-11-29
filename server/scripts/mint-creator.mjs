// Founding Creators — mint, list, or revoke an affiliate token. Runs against
// the live DB exactly like ops-report:
//
//   fly -a enigmagift-api ssh console -C "node /app/scripts/mint-creator.mjs <handle> <payout-email>"
//   fly -a enigmagift-api ssh console -C "node /app/scripts/mint-creator.mjs list"
//   fly -a enigmagift-api ssh console -C "node /app/scripts/mint-creator.mjs revoke <token>"
//
// (locally: DB_PATH=./enigmagift.db node scripts/mint-creator.mjs ...)
// There is deliberately no HTTP mint route: minting is an owner-only action.
import crypto from 'node:crypto';
import { db } from '../db.js';

const APP_ORIGIN = process.env.APP_ORIGIN || 'https://enigmagift.pages.dev';
const [cmd, handle, payoutEmail, ...rest] = process.argv.slice(2);

const usage = () => {
  console.log('usage: mint-creator.mjs mint <handle> <payout-email> [note]');
  console.log('       mint-creator.mjs list');
  console.log('       mint-creator.mjs revoke <token>');
  process.exit(1);
};

if (cmd === 'list') {
  const rows = db.prepare('SELECT token, handle, payout_email, created_at, revoked_at FROM creators ORDER BY created_at').all();
  for (const r of rows) {
    console.log(`${r.revoked_at ? '✗' : '✓'} ${r.token}  ${r.handle}  ${r.payout_email}  ${r.created_at}${r.revoked_at ? `  (revoked ${r.revoked_at})` : ''}`);
  }
  const owed = db.prepare("SELECT creator_token, COUNT(*) n, SUM(amount_minor) minor FROM commissions WHERE status='accrued' GROUP BY creator_token").all();
  if (owed.length) {
    console.log('\naccrued (payable after the 30-day refund window):');
    for (const o of owed) console.log(`  ${o.creator_token}  ${o.n} sales  £${(o.minor / 100).toFixed(2)}`);
  }
  process.exit(0);
}

if (cmd === 'revoke') {
  const token = handle;
  if (!token) usage();
  const r = db.prepare('UPDATE creators SET revoked_at=datetime(\'now\') WHERE token=? AND revoked_at IS NULL').run(token);
  console.log(r.changes ? `revoked ${token}` : `no live creator ${token}`);
  process.exit(r.changes ? 0 : 1);
}

if (cmd !== 'mint' || !handle || !payoutEmail || !/^[^@\s]+@[^@\s]+$/.test(payoutEmail)) usage();
const note = rest.length ? rest.join(' ') : null;

// c_ prefix keeps the namespace disjoint from trail tokens; base64url of
// 9 random bytes fits the shared ref regex [A-Za-z0-9_-]{6,64}
const token = `c_${crypto.randomBytes(9).toString('base64url')}`;
db.prepare('INSERT INTO creators (token, handle, payout_email, note) VALUES (?,?,?,?)').run(token, handle, payoutEmail.toLowerCase(), note);
console.log(`minted ${token} for ${handle}`);
console.log(`share link: ${APP_ORIGIN}/?ref=${token}`);
