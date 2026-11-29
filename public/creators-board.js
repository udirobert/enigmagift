// Founding Creators leaderboard — fetches the public API and renders the
// table in /creators. External file because the Pages CSP allows no inline
// scripts. Escapes nothing because the API returns server-validated
// handles ([a-z0-9_-]) and numbers only.
(async () => {
  const board = document.getElementById("board");
  try {
    const r = await fetch("/api/creators/leaderboard");
    const j = await r.json();
    if (!j.leaderboard?.length) {
      board.innerHTML =
        '<tr><td colspan="4" class="empty">no sales yet — the first creator on the board makes history.</td></tr>';
      return;
    }
    board.innerHTML = j.leaderboard
      .map(
        (row) =>
          `<tr><td class="num">${row.rank}</td><td class="handle">${row.handle}</td><td class="num">${row.sales}</td><td class="num">£${(row.commission_minor / 100).toFixed(2)}</td></tr>`,
      )
      .join("");
  } catch {
    board.innerHTML =
      '<tr><td colspan="4" class="empty">the leaderboard is offline — refresh in a moment.</td></tr>';
  }
})();
