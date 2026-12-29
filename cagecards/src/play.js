/* Watching a hit again, on the field for the kid's level. The park is the app's own 3D one, fetched only when somebody taps a hit.
   A phone that can't draw it, or can't keep up, gets the same flight over the drawn field instead. */
import { flight, brg } from "./flight.js"; import { YARDS, chart } from "./field.js"; import PARKS from "./parks.json";
const pol = (r, d) => [Math.sin(d * Math.PI / 180) * r, Math.cos(d * Math.PI / 180) * r], FENCE = 4, r1 = n => n.toFixed(1);
/* How far the fence is in one direction. */
export function fenceAt(Y, deg) {
  const d = Math.max(-45, Math.min(45, deg)), q = Y.q; let i = 0; while (i < q.length - 4 && d > q[i + 2]) i += 2;
  const [ax, ay] = pol(q[i + 1], q[i]), [bx, by] = pol(q[i + 3], q[i + 2]), [ux, uy] = pol(1, d); return (ax * (by - ay) - ay * (bx - ax)) / (ux * (by - ay) - uy * (bx - ax));
}
/* One hit at this field: over the fence, off it or in the park, and the path to draw. The same sums as trip() in cagenight/app.js; play.test.mjs checks that the two agree. */
export function trip(Y, [mph, up, side]) {
  const f = flight(mph, up, side), out = { pts: f.path, cut: Infinity, call: "in", text: "" };
  if (Math.abs(side) > 45) { out.call = "foul"; out.text = "Foul ball"; }
  else {
    const i = f.path.findIndex(p => Math.hypot(p[0], p[1]) >= fenceAt(Y, brg(p))), at = i > 0 ? brg(f.path[i]) : side, w = fenceAt(Y, at), tall = Y.base > 80 ? 8 : FENCE;
    if (i > 0) {
      const A = f.path[i - 1], B = f.path[i], ra = Math.hypot(A[0], A[1]), rb = Math.hypot(B[0], B[1]), t = (w - ra) / (rb - ra || 1), z = A[2] + (B[2] - A[2]) * t;
      if (z > tall) { out.call = "over"; out.cut = i; const by = z - tall; out.text = by < 1 ? "Home run! Just over the fence" : `Home run! Over the fence by ${Math.round(by)} ft`; }
      else { out.call = "wall"; out.text = "Off the fence!"; out.pts = f.path.slice(0, i); out.pts.push([...pol(w - .4, at), z]); out.hit = out.pts.length - 1; for (let s = .01, y = z; y > 0; s += .01) { y = z - 16.1 * s * s; out.pts.push([...pol(w - .4 - 11 * s, at), Math.max(0, y)]); } }
    }
  }
  out.secs = out.pts.length * .01; return out;
}
const kind = up => up < 10 ? "Grounder" : up < 25 ? "Line drive" : up < 50 ? "Fly ball" : "Pop-up", to = d => Math.abs(d) > 45 ? "" : d < -15 ? " to left" : d > 15 ? " to right" : " up the middle";
const says = (T, h) => T.text || `${kind(h[1])}${to(h[2])}`;
let on = null, file = null;
const load = () => file ||= new Promise((ok, no) => { if (window.Park3D) return ok(); const e = document.createElement("script"); e.src = "park3d.js?v=2"; e.onload = ok; e.onerror = () => { file = null; no(new Error("no file")); }; document.head.append(e); });
/* A phone too slow for the 3D field gets the drawn one, until the page is closed. */
const SLOW = "cage.drawn", slow = v => { try { localStorage.removeItem("cage.flat"); if (v) sessionStorage.setItem(SLOW, "1"); return sessionStorage.getItem(SLOW); } catch (e) { return v || null; } };
/* list: [{ h: [mph, up, side, feet], when, name }], in the order to play them. */
export function open(list, Y) {
  close(true); const box = document.createElement("div"); box.className = "play"; box.setAttribute("role", "dialog"); box.setAttribute("aria-modal", "true"); box.setAttribute("aria-label", "Watch the hit");
  box.innerHTML = `<div class="scene"></div><header><div class="pn"></div><button data-play="shut" aria-label="Close">Close</button></header><footer><p class="pt" role="status"></p><div class="pb"><button data-play="again">Again</button><button class="on" data-play="next">Next</button></div></footer>`;
  document.body.append(box); document.documentElement.style.overflow = "hidden";
  on = { box, list, Y, i: 0, raf: 0, park: null, from: document.activeElement, level: 0, gaps: [], key: 0 }; history.pushState({ play: 1 }, ""); show(0); box.querySelector('[data-play="shut"]').focus({ preventScroll: true });
}
/* Which way it's drawn, decided once for each time the player opens. */
async function start() {
  const me = on, key = Object.keys(YARDS).find(k => YARDS[k] === me.Y), spec = PARKS[key]; if (me.how) return;
  if (!spec || slow() || !window.WebGL2RenderingContext) { me.how = "flat"; return; }
  me.how = "wait"; try { await new Promise(r => setTimeout(r, 30)); const P = await build(key); if (on !== me) return; me.park = P.park; me.cv = P.cv; me.how = "3d"; me.box.querySelector(".scene").replaceChildren(P.cv); size(); }
  catch (e) { if (on === me) { me.park = me.cv = null; me.how = "flat"; } }
}
/* The park is built once and kept, so only the first replay can have a wait in it, and warm() takes that away too: it builds the park quietly while somebody is still reading a hit's numbers. */
let kept = null;
function build(key) {
  if (kept?.key === key) return kept.is; lose(); const me = kept = { key };
  return me.is = Promise.all([load(), document.fonts?.load("20px 'Bebas Neue'").catch(() => {})]).then(() => { const cv = document.createElement("canvas"); cv.addEventListener("webglcontextlost", e => { e.preventDefault(); if (kept === me) lose(); if (on?.cv === cv) flatten(on); }); const park = window.Park3D.stadium(cv, PARKS[key]); park.back = park.low = true; return Object.assign(me, { cv, park }); }).catch(e => { if (kept === me) kept = null; throw e; });
}
function lose() { try { kept?.park?.stop(); } catch (e) {} kept = null; }
export const fetchAhead = () => { if (!slow() && window.WebGL2RenderingContext) load().catch(() => {}); };
export async function warm(Y) {
  const key = Object.keys(YARDS).find(k => YARDS[k] === Y); if (on || !PARKS[key] || slow() || !window.WebGL2RenderingContext || kept?.shown) return;
  try { const P = await build(key); if (on || P.shown) return; P.shown = true; const w = document.documentElement.clientWidth, h = innerHeight; P.park.size(w, h, Math.min(devicePixelRatio || 1, DETAIL[0][0]), { y: 90, h: h - 200, left: 0, right: 1 }); P.park.crowd(1); P.park.men([]); P.park.targets([]); const T = trip(Y, [60, 25, 5]); P.park.calm = false; P.park.play(T, "WARM"); P.park.frame(.5, T.secs / 2, 0); } catch (e) {}
}
const DETAIL = [[1.5, 1], [1, .7], [.75, .4]];
function size() {
  if (!on?.park) return; const b = on.box, w = b.clientWidth, h = b.clientHeight, top = b.querySelector("header").offsetHeight, end = h - b.querySelector("footer").offsetHeight, [dpr, crowd] = DETAIL[on.level]; if (!w || !h) return;
  on.cv.style.cssText = "width:100%;height:100%;display:block"; on.park.size(w, h, Math.min(devicePixelRatio || 1, dpr), { y: top, h: Math.max(120, end - top), left: 0, right: 1 }); on.park.crowd(crowd); on.park.bags?.(on.Y.base); on.park.men([]); on.park.targets([]);
}
function flatten(me) { if (on !== me || me.how === "flat") return; drop(me); show(me.i); }
function drop(me) { lose(); me.park = me.cv = null; me.how = "flat"; }
/* How fast it's really drawing, only while the ball is in play. After that it draws slower on purpose, and a tab in the background is slow for its own reasons. Goes by the middle of 20 frames, so a hiccup doesn't count.
   Slow: less detail. Slower than 11 a second at the least detail: this one plays out, and the next one is drawn. */
function pace(me, gap) {
  if (gap <= 0 || gap > 400) return; me.gaps.push(gap); if (me.gaps.length < 20) return; const mid = me.gaps.sort((a, b) => a - b)[10]; me.gaps = []; if (mid <= 50) return;
  if (me.level < DETAIL.length - 1) { me.level++; size(); } else if (mid > 90) { me.tired = true; slow(1); }
}
async function show(i) {
  const me = on, my = ++me.key, x = me.list[i]; me.i = i; cancelAnimationFrame(me.raf); clearTimeout(me.wait); const T = trip(me.Y, x.h), q = s => me.box.querySelector(s), many = me.list.length > 1;
  q(".pn").innerHTML = `<span>${[x.name, x.when].filter(Boolean).join(", ")}</span><p><i>${r1(x.h[0])}</i> mph${x.h[3] == null ? "" : `<i>${Math.round(x.h[3])}</i> ft`}</p>`; q(".pt").textContent = me.how ? "" : "Getting the field"; const nx = q('[data-play="next"]'); nx.hidden = !many || i >= me.list.length - 1; q('[data-play="again"]').classList.toggle("on", nx.hidden);
  if (me.tired && me.how === "3d") drop(me); me.gaps = []; await start(); if (on !== me || me.key !== my) return; if (me.how === "wait") return; q(".pt").textContent = "";
  let draw, len = T.secs; if (me.how === "3d") { size(); me.park.calm = false; me.park.low = me.park.back = true; if (kept) kept.shown = true; me.park.play(T, r1(x.h[0]) + " MPH"); len = me.park.length(T); draw = (s, now) => { me.park.runners?.([]); me.park.frame(Math.min(1, s / T.secs), s, now / 1000); }; } else draw = flat(q(".scene"), me.Y, T, x.h);
  const LEAD = me.how === "3d" ? .5 : .35; let t0 = 0, last = 0, told = false;
  const go = now => {
    if (on !== me || me.key !== my) return; me.raf = requestAnimationFrame(go); if (document.hidden) { if (last) t0 += now - last; last = now; return; } t0 ||= now; const gap = last ? now - last : 0, s = Math.max(0, (now - t0) / 1000 - LEAD); if (told && s > len + 1 && gap < 60) return; last = now;
    try { draw(s, now); } catch (e) { return flatten(me); }
    if (me.how === "3d" && s > .3 && s <= len) pace(me, gap);
    if (!told && s >= T.secs) { told = true; q(".pt").textContent = says(T, x.h); if (me.all && i < me.list.length - 1) me.wait = setTimeout(() => on === me && me.key === my && show(i + 1), (len - T.secs + 2.4) * 1000); }
  }; me.raf = requestAnimationFrame(go);
}
/* The drawn field from above: the ball gets bigger as it goes up, and its shadow runs along the ground under it. */
function flat(host, Y, T, h) {
  host.innerHTML = chart(Y, [], { high: Math.max(0, ...T.pts.map(p => p[1])), label: "The field from above" }); const svg = host.querySelector("svg"), NS = "http://www.w3.org/2000/svg", mk = (n, a) => { const e = document.createElementNS(NS, n); for (const k in a) e.setAttribute(k, a[k]); svg.append(e); return e; }, k = Y.k, LIFT = .45;
  const line = mk("path", { fill: "none", stroke: "#f5a623", "stroke-width": 1.8, "stroke-linecap": "round" }), shade = mk("ellipse", { rx: 2.4, ry: 1.5, fill: "#000", "fill-opacity": .45 }), ball = mk("circle", { fill: "#fff", stroke: "#0a1628", "stroke-width": .7 }), at = p => [p[0] * k, -p[1] * k];
  return s => { const n = Math.min(T.pts.length - 1, Math.round(s * 100)), p = T.pts[n], [x, y] = at(p); let d = ""; for (let i = 0; i <= n; i += 3) { const [a, b] = at(T.pts[i]); d += `${d ? "L" : "M"}${a.toFixed(1)} ${(b - T.pts[i][2] * k * LIFT).toFixed(1)}`; } line.setAttribute("d", d); shade.setAttribute("cx", x); shade.setAttribute("cy", y); ball.setAttribute("cx", x); ball.setAttribute("cy", y - p[2] * k * LIFT); ball.setAttribute("r", 2.6 + Math.min(3, p[2] * .035)); };
}
export function close(quiet) { const me = on; if (!me) return; on = null; cancelAnimationFrame(me.raf); clearTimeout(me.wait); me.box.remove(); document.documentElement.style.overflow = ""; if (!quiet) { if (history.state?.play) history.back(); me.from?.isConnected && me.from.focus({ preventScroll: true }); } }
export const isOpen = () => !!on;
export function press(k) { if (!on) return; if (k === "shut") close(); else if (k === "again") { on.all = false; show(on.i); } else if (k === "next" && on.i < on.list.length - 1) show(on.i + 1); }
export const playAll = () => { if (on) on.all = true; };
addEventListener("popstate", () => close(true)); addEventListener("resize", () => size()); addEventListener("keydown", e => { if (e.key === "Escape" && on) close(); });
