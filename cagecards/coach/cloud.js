/* The coach's half of the kids' cards. Only the owner's sign-in can write any of this; the storage's own rules check that. */
import { doc, collection, getDocs, writeBatch, serverTimestamp } from "firebase/firestore/lite";

/* A code nobody could guess, and a PIN that isn't an easy one. */
const rand = n => crypto.getRandomValues(new Uint8Array(n));
export const newCode = () => btoa(String.fromCharCode(...rand(16))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const easy = p => /^(\d)\1{3}$/.test(p) || /^(19|20)\d\d$/.test(p) || /^(\d\d)\1$/.test(p) || "01234567890".includes(p) || "09876543210".includes(p) || ["2580", "0852", "1212", "1122"].includes(p);
export const newPin = (not = "") => { for (;;) { const [a, b] = rand(2), n = a * 256 + b; if (n >= 60000) continue; const p = String(n % 10000).padStart(4, "0"); if (!easy(p) && p !== not) return p; } };
/* First name and last initial, so a full last name can't go online by accident. */
export const shortName = n => { const w = String(n).trim().split(/\s+/); return (w.length > 1 && /^\p{L}{2,}/u.test(w.at(-1)) ? `${w.slice(0, -1).join(" ")} ${w.at(-1)[0].toUpperCase()}.` : w.join(" ")).slice(0, 20); };

/* One kid's hits as their page reads them: a night a day, oldest first. Only the numbers and the date. */
export function nightsOf(hits, { date, side, feet }) {
  const by = new Map(), turns = new Map(), r1 = v => v == null || !isFinite(v) ? null : +(+v).toFixed(1);
  for (const h of [...hits].sort((a, b) => a.t - b.t)) { const d = date(h); if (!by.has(d)) by.set(d, []); const f = feet(h); by.get(d).push([r1(h.mph), r1(h.up), r1(side(h)), f == null ? null : Math.round(f)]); if (h.g && h.pts) { const k = d + "|" + h.g; turns.set(k, (turns.get(k) || 0) + h.pts); } }
  return [...by].map(([d, h]) => { const pts = Math.max(0, ...[...turns].filter(([k]) => k.startsWith(d + "|")).map(x => x[1])); return { d, h, ...(pts ? { pts } : {}) }; }).sort((a, b) => a.d < b.d ? -1 : 1);
}
/* fresh: a new card or a new PIN. It starts the count of tries over and shuts out every phone let in before. */
export async function sendCard(db, w, nights) {
  if (!w.yes) throw new Error("no yes");   /* never without a parent's yes */
  const b = writeBatch(db), live = w.live || null, card = { pin: w.pin, on: w.on !== false, t: live && live.t, p: live && live.p };   /* live: the shared team and player whose hits this card may see as they come in */
  if (w.fresh) { b.set(doc(db, "cards", w.c), { ...card, since: serverTimestamp() }); b.delete(doc(db, "tries", w.c)); b.delete(doc(db, "counts", w.c)); } else b.set(doc(db, "cards", w.c), card, { merge: true });
  b.set(doc(db, "stats", w.c), { who: w.who, lvl: w.lvl || null, nights: JSON.stringify(nights), live });
  await b.commit();
}
/* Everything there is about one card, gone for good. */
export async function eraseCard(db, c) {
  const ph = await getDocs(collection(db, "cards", c, "phones")), all = [doc(db, "stats", c), doc(db, "tries", c), doc(db, "counts", c), ...ph.docs.map(d => d.ref), doc(db, "cards", c)];
  for (let i = 0; i < all.length; i += 400) { const b = writeBatch(db); all.slice(i, i + 400).forEach(r => b.delete(r)); await b.commit(); }
}
/* Cards that are online but not on this phone, like after a new phone or a cleared browser. */
export const strays = async (db, mine) => { const m = new Set(mine), ids = new Set(); for (const k of ["cards", "stats"]) (await getDocs(collection(db, k))).docs.forEach(d => m.has(d.id) || ids.add(d.id)); return [...ids]; };
