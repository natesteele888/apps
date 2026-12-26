/* What a kid sees. It only ever has their own hits, and only compares them with themselves. */
import { today } from "./live.js";
export const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const avg = a => a.reduce((x, y) => x + y, 0) / a.length, r1 = n => n.toFixed(1), top = '<div class="logo">CAGE <i>NIGHT</i></div>';
const day = d => { const [y, m, n] = d.split("-").map(Number); return new Date(y, m - 1, n).toLocaleDateString("en-US", { month: "short", day: "numeric" }); };
export const note = (h, p, more = "") => `${top}<div class="mid"><h1>${h}</h1><p>${p}</p>${more}</div>`;

export const pad = (typed, msg, shut) => `${top}<div class="mid pin"><h1>Type your PIN</h1><div class="dots" role="img" aria-label="${typed.length} of 4 typed">${[0, 1, 2, 3].map(i => `<i class="${i < typed.length ? "f" : ""}"></i>`).join("")}</div><p class="msg" role="status">${msg}</p><div class="pad">${[1, 2, 3, 4, 5, 6, 7, 8, 9, "", 0, "Del"].map(n => n === "" ? "<span></span>" : `<button data-n="${n}" ${shut ? "disabled" : ""} ${n === "Del" ? 'class="del" aria-label="Delete"' : ""}>${n}</button>`).join("")}</div></div>`;

/* The hit chart. The field is sized once, by their longest hit of all nights, so it's the same field whichever night is picked. */
const placed = h => h.filter(x => x[2] != null && x[3] != null);
function spray(hits, all) {
  if (!placed(all).length) return ""; const h = placed(hits), far = h.length ? h.reduce((a, b) => b[3] > a[3] ? b : a) : null, R = Math.max(150, Math.ceil(Math.max(...placed(all).map(x => x[3])) / 50) * 50), k = 132 / R, A = 45, pt = (a, r) => [150 + Math.sin(a * Math.PI / 180) * r * k, 146 - Math.cos(a * Math.PI / 180) * r * k].map(v => v.toFixed(1)), arc = r => `M${pt(-A, r)}A${r * k} ${r * k} 0 0 1 ${pt(A, r)}`;
  const rings = [50, 100, 150, 200, 250, 300, 350, 400].filter(r => r < R);
  return `<h2>Where they went</h2><svg class="sp" viewBox="30 -4 240 164" role="img" aria-label="Hit chart. ${far ? `The farthest went ${Math.round(far[3])} feet.` : "No hits to show that night."}"><path d="${arc(R)}L150 146Z" fill="#1f6b3c"/><path d="${arc(Math.min(95, R * .6))}L150 146Z" fill="#a9713f"/><path d="M150 146L${pt(-A, 60)}L${pt(0, 85)}L${pt(A, 60)}Z" fill="#2c8049"/>${rings.map(r => `<path d="${arc(r)}" fill="none" stroke="#fff" stroke-opacity=".28" stroke-width=".7"/>`).join("")}<path d="M${pt(-A, R)}L150 146L${pt(A, R)}" fill="none" stroke="#fff" stroke-width="1.2"/><path d="${arc(R)}" fill="none" stroke="#f5a623" stroke-width="2"/>${[...rings.filter(r => r % 100 === 0), R].map(r => { const [x, y] = pt(A, r); return `<text x="${+x + 3}" y="${+y + 3}" class="ft">${r}</text>`; }).join("")}${h.map(x => { const [a, b] = pt(Math.max(-60, Math.min(60, x[2])), x[3]); return x === far ? "" : `<circle cx="${a}" cy="${b}" r="2.7" fill="#fff" stroke="#0a1628" stroke-width=".7"/>`; }).join("")}${far ? (([a, b]) => `<circle cx="${a}" cy="${b}" r="4.6" fill="#f5a623" stroke="#0a1628" stroke-width=".9"/>`)(pt(Math.max(-60, Math.min(60, far[2])), far[3])) : ""}</svg><p class="dim small">${far ? "The gold dot is the farthest one. Distances are estimates, in feet." : "The R10 didn't catch where these went, so there are no dots here."}</p>`;
}
/* nights: [{ d: "2026-12-28", h: [[mph, launch angle, degrees right of center, feet], ...], pts }], oldest first */
export function stats(data, pick) {
  let N = []; try { N = JSON.parse(data?.nights || "[]").filter(n => n.h?.length); } catch (e) {}
  const out = `<div class="end">${data?.example ? '<p class="dim">Rocket B. is made up, so you can see what a page looks like. A real one opens only with its card and its PIN.</p>' : '<button data-out="1">Sign out on this phone</button>'}</div>`, who = esc(data?.who || "");
  if (!N.length) return `${top}${who ? `<h1 class="who">${who}</h1>` : ""}<div class="mid"><h1>No swings yet</h1><p>They show up here after your next cage night.</p></div>${out}`;
  const at = N[pick] ? pick : -1, one = N[at], h = one ? one.h : N.flatMap(n => n.h), v = h.map(x => x[0]), fts = h.map(x => x[3]).filter(x => x != null), A = N.map(n => avg(n.h.map(x => x[0]))), B = N.map(n => Math.max(...n.h.map(x => x[0]))), best = Math.max(...B), gain = +(A.at(-1) - A[0]).toFixed(1), show = N.slice(-6), from = N.length - show.length, lo = Math.min(...A.slice(from)) - 4, hi = Math.max(...A.slice(from)), pts = one ? one.pts : Math.max(0, ...N.map(n => n.pts || 0));
  const fresh = N.length > 1 && B.at(-1) === best && B.slice(0, -1).every(x => x < best) && (at < 0 || at === N.length - 1);
  return `${top}<h1 class="who">${who}</h1><div class="velo">${r1(Math.max(...v))}</div><p class="lbl">mph, ${one ? one.d === today() ? "tonight's best" : `best on ${day(one.d)}` : "your best exit velo"}${fresh ? ` <b>New best!</b>` : ""}</p>
  <div class="trio"><div><b>${r1(avg(v))}</b><span>average mph</span></div><div><b>${fts.length ? Math.round(Math.max(...fts)) + " ft" : "--"}</b><span>farthest, est.</span></div><div><b>${h.length}</b><span>${h.length === 1 ? "hit" : "hits"}</span></div></div>
  <p class="last">Last hit: <b>${r1(h.at(-1)[0])}</b> mph${h.at(-1)[1] == null ? "" : `, ${Math.round(h.at(-1)[1])}°`}${h.at(-1)[3] == null ? "" : `, ${h.at(-1)[3]} ft`}</p>
  ${N.length > 1 ? `<div class="chips"><button data-night="-1" aria-pressed="${at < 0}">All</button>${N.map((n, i) => [n, i]).reverse().map(([n, i]) => `<button data-night="${i}" aria-pressed="${at === i}">${n.d === today() ? "Tonight" : day(n.d)}</button>`).join("")}</div>` : ""}
  ${spray(h, N.flatMap(n => n.h))}
  ${N.some(n => n.pts) ? `<p class="derby">${pts ? `Best derby turn: <b>${pts}</b> points` : "No derby that night"}</p>` : ""}
  ${N.length > 1 ? `<h2>${gain > 0 ? `Up ${r1(gain)} mph since your first night` : "Your average each night"}</h2><div class="bars">${show.map((n, i) => { const a = A[from + i]; return `<div><b>${r1(a)}</b><i style="height:${Math.round(14 + (a - lo) / (hi - lo) * 58)}%"></i>${day(n.d)}</div>`; }).join("")}</div><p class="dim small">Average mph</p>` : ""}${data.live ? `<p class="dim small">On a hit night, new hits show up here by themselves.</p>` : ""}${out}`;
}
