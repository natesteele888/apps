/* Talks to the locked storage. A phone can only try a PIN, and then read its own one card. */
import { doc, getDoc, setDoc, writeBatch, serverTimestamp } from "firebase/firestore/lite";
const ROUND = 5, ALL = 20, WAIT = 15 * 6e4;
export const isCode = c => /^[A-Za-z0-9_-]{22}$/.test(c || "");
const no = e => e && (e.code === "permission-denied" || e.code === "firestore/permission-denied");
const denied = async p => { try { return [await p]; } catch (e) { if (no(e)) return null; throw e; } };

/* What this card shows right now: the stats, the PIN pad, or a card that's off. */
export async function look(db, c) {
  const s = await denied(getDoc(doc(db, "stats", c)));
  if (s) return { is: "stats", data: s[0].exists() ? s[0].data() : null };
  return (await denied(getDoc(doc(db, "counts", c)))) ? { is: "pin" } : { is: "off" };
}
/* One try at the PIN. Every try is counted by the storage itself, in the same write. */
export async function tryPin(db, uid, c, pin, now = Date.now()) {
  const got = await denied(getDoc(doc(db, "counts", c))); if (!got) return { is: "off" };
  const was = got[0].exists() ? got[0].data() : null;
  const put = (n, t) => { const b = writeBatch(db); b.set(doc(db, "counts", c), { n, t, at: serverTimestamp() }); b.set(doc(db, "tries", c), { pin, uid, at: serverTimestamp() }); return denied(b.commit()); };
  let n = 1, t = 1, ok = await put(1, 1);   /* the first try ever, or the first since a right one */
  if (!ok && was) {
    const gone = now - was.at.toMillis();
    if (was.t >= ALL) return { is: "locked" };
    n = was.n >= ROUND || gone > WAIT ? 1 : was.n + 1; t = was.t + 1; ok = await put(n, t);
    if (!ok) return was.n >= ROUND ? { is: "wait", mins: Math.max(1, Math.ceil((WAIT - gone) / 6e4)) } : { is: "again" };
  }
  if (!ok) return { is: "again" };
  if (await denied(setDoc(doc(db, "cards", c, "phones", uid), { at: serverTimestamp() }))) return { is: "in" };
  return t >= ALL ? { is: "locked" } : n >= ROUND ? { is: "wait", mins: 15 } : { is: "wrong", left: ROUND - n };
}
