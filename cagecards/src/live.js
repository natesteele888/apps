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
