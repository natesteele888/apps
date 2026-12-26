/* Tonight, as it happens. When this kid's team is shared, whichever coach's phone is reading the R10 already sends the team's hits
   to the locked storage. This reads this one kid's, straight from there, so no coach has to tap Send and it doesn't matter whose phone it is.
   The storage checks the PIN and the card each time, and answers with this kid's hits only. */
import { doc, setDoc, getDocs, collection, query, where } from "firebase/firestore/lite";
import { flight } from "./flight.js";
export const claim = (db, uid, c) => setDoc(doc(db, "me", uid), { c });   /* which card this phone is on, so the storage can look up whose hits it may see */
/* All of this kid's nights, or only one day's. */
export async function nights(db, live, day) { const at = collection(db, "teams", live.t, "nights"), r = await getDocs(day ? query(at, where("p", "==", live.p), where("day", "==", day)) : query(at, where("p", "==", live.p))); return r.docs.map(d => [d.id, d.data()]); }
/* A night that runs past midnight still belongs to the day it began. */
export const today = (now = Date.now()) => new Date(now - 5 * 36e5).toLocaleDateString("en-CA");
const r1 = v => v == null || !isFinite(v) ? null : +(+v).toFixed(1);
export function row(h, s) { const side = h.d == null ? null : h.d + (s?.aim || 0), ft = h.u != null && s?.ball !== "Plastic ball" ? Math.round(flight(h.m, h.u, side ?? 0).ft) : null; return [r1(h.m), r1(h.u), r1(side), ft]; }
/* What the coach last sent, with every day that came in live put in its place. */
export function blend(sent, docs) {
  const by = new Map(); for (const v of docs.values()) { if (v.gone || !v.day) continue; for (const h of Object.values(v.hits || {})) if (h && h.m > 0) { if (!by.has(v.day)) by.set(v.day, []); by.get(v.day).push([h.t, row(h, v.s)]); } }
  const out = new Map(sent.map(n => [n.d, n])); for (const [d, h] of by) { const was = out.get(d); out.set(d, { d, h: h.sort((a, b) => a[0] - b[0]).map(x => x[1]), ...(was?.pts ? { pts: was.pts } : {}) }); }
  return [...out.values()].sort((a, b) => a.d < b.d ? -1 : 1);
}

/* The last round that ended today, and what was better in it. Only ever against this kid's own earlier hits. */
const mean = a => a.reduce((x, y) => x + y, 0) / a.length, spread = a => { const m = mean(a); return a.reduce((s, x) => s + (x - m) ** 2, 0) / (a.length - 1); };
export function lastRound(docs, sent, now) {
  const day = today(now), all = [], ends = []; for (const v of docs.values()) { if (v.gone || !v.day) continue; for (const h of Object.values(v.hits || {})) if (h && h.e) { if (v.day === day) ends.push(h); } else if (h && h.m > 0) all.push({ t: h.t, n: h.n || "", d: v.day, soft: v.s?.ball === "Plastic ball", x: row(h, v.s) }); }
  const end = ends.filter(e => all.some(h => h.n === e.n)).sort((a, b) => b.t - a.t)[0]; if (!end) return null;
  const mine = all.filter(h => h.n === end.n), start = Math.min(...mine.map(h => h.t)), had = new Set(all.map(h => h.d)), old = all.filter(h => h.n !== end.n && h.t < start && h.soft === mine[0].soft);
  const past = [...old.map(h => h.x), ...(mine[0].soft ? [] : sent.filter(n => !had.has(n.d) && n.d < day).flatMap(n => n.h))], top = l => Math.max(...l.map(x => x[0])), far = l => { const f = l.map(x => x[3]).filter(v => v != null); return f.length ? Math.max(...f) : null; };
  const X = mine.map(h => h.x), up = [], r = v => v.toFixed(1), nos = [...new Set(all.filter(h => h.d === day && h.n).sort((a, b) => a.t - b.t).map(h => h.n))];
  if (past.length >= 5) {
    if (top(X) > top(past)) up.push(`Your hardest ever: ${r(top(X))} mph. The old best was ${r(top(past))}.`);
    if (far(X) != null && far(past) != null && far(X) > far(past)) up.push(`Your farthest ever: about ${far(X)} feet. The old best was ${far(past)}.`);
    const before = old.filter(h => h.n && h.d === day).sort((a, b) => b.t - a.t)[0], prev = before ? old.filter(h => h.n === before.n).map(h => h.x[0]) : [], now_ = X.map(x => x[0]);
    if (prev.length >= 5 && now_.length >= 5) { const e = Math.sqrt(spread(now_) / now_.length + spread(prev) / prev.length), g = mean(now_) - mean(prev); if (g >= 1 && e && g / e >= 2) up.push(`Your average went up to ${r(mean(now_))} mph, from ${r(mean(prev))} in your round before.`); }
  }
  return { id: end.n, no: nos.indexOf(end.n) + 1, n: X.length, tops: [...X].sort((a, b) => b[0] - a[0]).slice(0, 3), up, first: past.length < 5 };
}
