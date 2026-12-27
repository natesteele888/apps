/* The alert when a round is done. Off until the kid turns it on here, and only for a card on a shared team.
   What's kept online is one push code this browser made, beside the player it's for. The coaches' phones may read it; nobody else can. */
import { doc, setDoc, deleteDoc, serverTimestamp } from "firebase/firestore/lite";
const KEY = "cage.bell", MONTH = 30 * 864e5;
export const SENDER = "https://script.google.com/macros/s/AKfycbzEbDdKKngJSL3_Tzp1pgHVH6HhK9CHWjg3LPJWqbsuWd_JgJ-QSGrH3TWfjEixp4cMLg/exec";
const kept = () => { try { return JSON.parse(localStorage.getItem(KEY)) || null; } catch (e) { return null; } }, keep = v => { try { v ? localStorage.setItem(KEY, JSON.stringify(v)) : localStorage.removeItem(KEY); } catch (e) {} };
export const can = (w = window) => "Notification" in w && "PushManager" in w && "serviceWorker" in w.navigator;
export const state = () => !can() ? "none" : Notification.permission === "denied" ? "blocked" : Notification.permission === "granted" && kept() ? "on" : "off";
/* push: { token(reg), drop() }, handed in so this can be tested without Google */
export async function save(db, uid, live, push, now = Date.now()) {
  await navigator.serviceWorker.register("bell.js"); const k = await push.token(await navigator.serviceWorker.ready), was = kept();
  if (was && was.k === k && was.t === live.t && was.p === live.p && was.u === uid && now - was.at < MONTH) return k;
  if (was && (was.t !== live.t || was.u !== uid)) await deleteDoc(doc(db, "teams", was.t, "bells", was.u)).catch(() => {});
  await setDoc(doc(db, "teams", live.t, "bells", uid), { p: live.p, k, at: serverTimestamp() }); keep({ k, t: live.t, p: live.p, u: uid, at: now }); return k;
}
export async function turnOn(db, uid, live, push) { const p = await Notification.requestPermission(); if (p !== "granted") return state(); await save(db, uid, live, push); return "on"; }
export async function turnOff(db, push) { const was = kept(); keep(null); if (!was) return; await deleteDoc(doc(db, "teams", was.t, "bells", was.u)).catch(() => {}); await push.drop().catch(() => {}); }
/* Asks for the same alert a finished round sends, to this phone only. */
export async function tryIt() { const was = kept(); if (!was) return; await fetch(SENDER, { method: "POST", mode: "no-cors", body: JSON.stringify({ k: [was.k] }) }); }
