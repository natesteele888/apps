import { ground, spotAt } from "./field.js";
/* The hit chart you can spin, tilt, pinch and tap. It draws the same field, from the same numbers, as the flat chart in field.js, so every dot sits on the same spot.
   Tap a ball for its numbers, and it flies there on the chart: the streak and the growing ball are the ones from the watch, every hit runs on the same clock so a hard one looks hard, and its shadow runs along the grass. Replay, in the same little box, plays it in the 3D park.
   Copied word for word into cagenight/app.js, between its own markers. Needs FIELD's ground(), spotAt() and YARDS. No 3D library, so it runs on any phone with a screen. */
const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), mix = (a, b, t) => a + (b - a) * t, RAD = Math.PI / 180, SLOWMO = 1.35, NEAR = 4;
/* The five hardest are gold and the five farthest are blue. One that's in both is half and half, and every other hit is white. */
const GOLD = [245, 166, 35], SKY = [96, 165, 250], PALE = [226, 234, 246], hue = h => h.hard ? GOLD : h.far ? SKY : PALE, ink = (c, a = 1, w = 0) => `rgba(${c.map(v => Math.round(mix(v, 255, w))).join()},${+a.toFixed(3)})`;
/* The drawn field turned into plain shapes, in feet, so it can be seen from anywhere. */
export function shapes(Y) {
  if (Y.shapes) return Y.shapes; const out = [], stack = [{}];
  for (const m of ground(Y).matchAll(/<(\/?)(\w+)([^>]*?)\/?>/g)) {
    if (m[1]) { stack.pop(); continue; } const a = { ...stack.at(-1) }; for (const x of m[3].matchAll(/([\w-]+)="([^"]*)"/g)) a[x[1]] = x[2]; if (m[2] === "g") { stack.push(a); continue; }
    if (a.stroke === "#8d99a6" || a.stroke === "#f2c81e") continue;   /* the fences stand up, further down */
    let l = []; if (m[2] === "circle") l = [Array.from({ length: 40 }, (_, i) => [+a.cx + a.r * Math.cos(i * Math.PI / 20), +a.cy + a.r * Math.sin(i * Math.PI / 20)])];
    else if (m[2] === "rect") { const x = +a.x, y = +a.y, w = +a.width, h = +a.height, [, cx, cy] = a.transform.match(/[-\d.]+/g).map(Number), q = Math.SQRT1_2; l = [[[x, y], [x + w, y], [x + w, y + h], [x, y + h]].map(([u, v]) => [cx + (u - cx - v + cy) * q, cy + (u - cx + v - cy) * q])]; }
    else l = bend(a.d);
    if (a.fill && a.fill !== "none") out.push({ l, c: a.fill }); if (a.stroke) out.push({ l: l.flatMap(p => wide(p, a["stroke-width"] / 2, /z\s*$/i.test(a.d))), c: a.stroke });
  }
  return Y.shapes = out;
}
/* A path's straight and curved pieces as points. Only the kinds of piece field.js uses. */
function bend(d) {
  const T = d.match(/[a-z]|-?(?:\d+\.?\d*|\.\d+)/gi), out = []; let p = null, x = 0, y = 0, c = "", i = 0; const n = () => +T[i++], to = (a, b) => p.push([x = a, y = b]);
  while (i < T.length) {
    if (/[a-z]/i.test(T[i])) c = T[i++]; if (c === "Z") { [x, y] = p[0]; continue; } if (c === "M") { out.push(p = []); to(n(), n()); c = "L"; } else if (c === "L") to(n(), n()); else if (c === "H") to(n(), y); else if (c === "V") to(x, n()); else if (c === "h") to(x + n(), y); else if (c === "v") to(x, y + n());
    else if (c === "Q") { const [a, b] = [x, y], u = n(), v = n(), e = n(), f = n(); for (let k = 1; k <= 8; k++) { const t = k / 8, s = 1 - t; to(s * s * a + 2 * s * t * u + t * t * e, s * s * b + 2 * s * t * v + t * t * f); } }
    else if (c === "A") { const r = n(); i += 2; const big = n(), way = n(), a = x, b = y, e = n(), f = n(), dx = (a - e) / 2, dy = (b - f) / 2, h = dx * dx + dy * dy, k = (big === way ? -1 : 1) * Math.sqrt(Math.max(0, r * r / h - 1)), ox = k * dy + (a + e) / 2, oy = -k * dx + (b + f) / 2, s = Math.atan2(b - oy, a - ox); let g = Math.atan2(f - oy, e - ox) - s; if (way && g < 0) g += 2 * Math.PI; if (!way && g > 0) g -= 2 * Math.PI; for (let q = 1; q <= 40; q++) to(ox + r * Math.cos(s + g * q / 40), oy + r * Math.sin(s + g * q / 40)); }
    else throw new Error("spin: " + c);
  }
  return out;
}
/* A line with a width, as four sided pieces lying on the grass. */
function wide(p, h, shut) { const o = [], q = shut ? [...p, p[0]] : p; for (let i = 1; i < q.length; i++) { const [a, b] = q[i - 1], [c, d] = q[i], l = Math.hypot(c - a, d - b); if (l < .01) continue; const u = (c - a) / l * h, v = (d - b) / l * h; o.push([[a - u - v, b - v + u], [c + u - v, d + v + u], [c + u + v, d + v - u], [a - u + v, b - v - u]]); } return o; }
/* Fences as [x, y] runs: the outfield, then the ones along each side with the backstop between them. */
function walls(Y) { const F = [], on = (s, l) => l.map(([a, o]) => [s * (a + o) * Math.SQRT1_2, (a - o) * Math.SQRT1_2]); for (let i = 0; i < Y.q.length; i += 2) F.push(spotAt(Y.q[i], Y.q[i + 1])); return { F, side: [F[0], ...on(-1, Y.l), ...Y.back, ...on(1, Y.r).reverse(), F.at(-1)] }; }

/* The camera goes around a spot on the grass. yaw 0 looks out to center field, pitch 90 looks straight down, and up slides the picture down the screen, in pixels. */
export function lens(v, W, H) {
  const sy = Math.sin(v.yaw * RAD), cy = Math.cos(v.yaw * RAD), sp = Math.sin(v.pitch * RAD), cp = Math.cos(v.pitch * RAD), f = Math.min(W, H) * 1.7, mid = H / 2 + (v.up || 0), see = (x, y, z = 0) => { x -= v.x; y -= v.y; const r = x * cy - y * sy, a = x * sy + y * cy; return [r, a * sp + z * cp, v.dist + a * cp - z * sp]; }, flat = ([a, b, d]) => [W / 2 + f * a / d, mid - f * b / d, d];
  return { f, mid, see, flat, aim: (x, y, z) => { const a = x * sy + y * cy; return [x * cy - y * sy, a * sp + z * cp, a * cp - z * sp]; }, at: (x, y, z) => flat(see(x, y, z)), grass: (px, py) => { const a = (px - W / 2) / f, b = (mid - py) / f, dz = b * cp - sp, t = v.dist * sp / -dz; if (dz > -.03) return null; const r = a * t, g = -v.dist * cp + t * (cp + b * sp); return [v.x + r * cy + g * sy, v.y - r * sy + g * cy]; } };
}
/* As close as it can be with all of these points in the picture. */
export function frame(pts, yaw, pitch, W, H, pad = [26, 16, 12, 16]) {
  const v = { yaw, pitch, x: pts.reduce((a, q) => a + q[0], 0) / pts.length, y: Y0(pts), dist: 400, up: 0 }, w = W - pad[1] - pad[3], h = H - pad[0] - pad[2];
  for (let n = 0; n < 24; n++) {
    const L = lens(v, W, H); let a = 1e9, b = -1e9, c = 1e9, d = -1e9, near = 1e9; for (const p of pts) { const q = L.see(...p); near = Math.min(near, q[2]); const s = L.flat([q[0], q[1], Math.max(4, q[2])]); a = Math.min(a, s[0]); b = Math.max(b, s[0]); c = Math.min(c, s[1]); d = Math.max(d, s[1]); }
    const big = Math.max((b - a) / w, (d - c) / h), k = v.dist / L.f, dx = ((a + b) / 2 - (pad[3] + w / 2)) * k, low = (c + d) / 2 - (pad[0] + h / 2), dy = pitch > 60 ? -low * k : 0, s = Math.sin(yaw * RAD), o = Math.cos(yaw * RAD);
    v.x += (dx * o + dy * s) * .8; v.y += (-dx * s + dy * o) * .8; if (pitch <= 60) v.up -= low * .8; v.dist = clamp(v.dist * mix(1, big, .85), 30, 4000); if (near < v.dist * .12) v.dist += v.dist * .12 - near;
  }
  return v;
}
const Y0 = p => p.reduce((a, q) => a + q[1], 0) / p.length;
/* One hit's way through the air, ending on its own spot. No angle read: along the ground. */
export function arc(h) { if (h.arc) return h.arc; const F = h.fly(), k = F.ft ? h.ft / F.ft : 0, p = F.path.map(([x, y, z]) => [x * k, y * k, h.up == null ? .3 : z]); p.push([...spotAt(h.deg, h.ft), 0]); return h.arc = { p, secs: F.secs, turn: h.up == null || F.back == null ? -9 : F.back * RAD * 6 / 20, top: Math.max(...p.map(q => q[2])) }; }
const kindOf = u => u == null ? "" : u < 10 ? "Grounder" : u < 25 ? "Line drive" : u < 50 ? "Fly ball" : "Pop-up";

const ICON = big => `<svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="${big ? "M4 4l12 12M16 4L4 16" : "M3 8V3h5M17 8V3h-5M3 12v5h5M17 12v5h-5"}"/></svg>`, swap = (b, big) => { b.innerHTML = ICON(big); b.setAttribute("aria-label", big ? "Close" : "Full screen"); };
let S = null;   /* the one chart on the page: its picture, where it's looked at from, and the hit that's picked */
const still = () => !!globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
/* Puts the chart in place of the flat one in host. hits: { mph, up, deg, ft, when, hard, far, fly }, hard and far being 1 to 5 for one in that top five. replay: what the button does. ready: called once a picked hit has landed, so the park can be got ready. The same chart drawn again keeps its view. */
export function spin(host, Y, hits, { key = "", label = "", back = true, replay = null, ready = null } = {}) {
  if (!host || !hits.length) return; const sign = key + "|" + Y.n + "|" + hits.map(h => [h.mph, h.up, h.deg, h.ft].join()).join(";");
  if (S && S.sign === sign) { if (!S.big) host.append(S.box); host.classList.add("on"); Object.assign(S, { host, replay, ready }); size(); return S; } if (S?.big) shut();
  const probe = document.createElement("canvas").getContext?.("2d"); if (!probe) return;
  const box = document.createElement("div"); box.className = "spin3"; box.innerHTML = `<div class="spv"><canvas tabindex="0" role="application" aria-label="${label.replace(/"/g, "&quot;")} Tap a ball for its numbers. The left and right arrows go from hit to hit."></canvas><p class="sph">Tap a ball for its numbers</p><div class="spb" role="status" hidden></div></div><p class="spk">${[["h", "Hardest 5", h => h.hard], ["f", "Farthest 5", h => h.far], ["b", "Both", h => h.hard && h.far], ["", "The rest", h => !h.hard && !h.far]].filter(([, , f]) => hits.some(f)).map(([c, n]) => `<span><i class="${c}"></i>${n}</span>`).join("")}</p><div class="spc"><button data-spin="above">Above</button><button data-spin="plate">Behind plate</button><button data-spin="side">Side</button><button data-spin="big" class="ic" aria-label="Full screen">${ICON(0)}</button></div>`;
  for (const h of hits) h.c = hue(h); const order = [...hits].sort((a, b) => !!(a.hard || a.far) - !!(b.hard || b.far) || (b.hard || b.far || 0) - (a.hard || a.far || 0));   /* No. 1 on top */
  S = { sign, host, box, cv: box.querySelector("canvas"), Y, hits, order, replay, ready, W: walls(Y), mode: "above", back, v: null, go: null, sel: null, t0: 0, raf: 0, big: false, fingers: new Map() }; host.append(box); host.classList.add("on"); hold(S); size(); return S;
}
/* A hit seen from the side fills the picture, however short it was, with a little grass around it. */
const near1 = h => { const a = arc(h), k = Math.max(h.ft, 45), o = [[0, -5, 0], [...spotAt(h.deg, k * 1.08), 0], [...spotAt(h.deg - 40, k * .5), 0], [...spotAt(h.deg + 40, k * .5), 0]]; for (let i = 0; i < a.p.length; i += 8) o.push(a.p[i]); return o; };
const pts3 = () => { const { W, hits, mode, sel } = S; if (sel && mode === "side") return near1(sel); const o = [...W.F, ...W.side].map(([x, y]) => [x, y, 0]); for (const h of hits) { const a = arc(h); o.push(a.p.at(-1)); if (mode !== "above" && (!sel || h === sel || a.top < 60)) o.push(a.p.reduce((b, q) => q[2] > b[2] ? q : b)); } return o; };
const poses = m => m === "above" ? [0, 89.9] : m === "plate" ? [0, S.big ? 38 : 27] : [(S.sel ? S.sel.deg : 0) - 90, 10];
function size() {
  if (!S) return; const b = S.box.querySelector(".spv"), w = b.clientWidth, h = b.clientHeight; if (!w || !h) return; const d = Math.min(globalThis.devicePixelRatio || 1, 2); if (S.w === w && S.h === h && S.d === d) return dirty();
  Object.assign(S, { w, h, d }); S.cv.width = Math.round(w * d); S.cv.height = Math.round(h * d); look(S.mode, true);
}
/* Goes to one of the set views, smoothly unless told not to. */
export function look(mode, now) {
  if (!S?.w) return; S.mode = mode; const [yaw, pitch] = poses(mode), to = frame(pts3(), yaw, pitch, S.w, S.h, S.big ? [150, 28, 20, 28] : [mode === "above" ? 26 : S.sel ? Math.min(S.h * .52, S.box.querySelector(".spb").offsetHeight + 28) : 40, 24, 10, 24]); S.fit = to.dist; for (const b of S.box.querySelectorAll("[data-spin]")) if (b.dataset.spin !== "big") b.setAttribute("aria-pressed", String(b.dataset.spin === mode));
  if (now || !S.v || still()) { S.v = { ...to }; S.go = null; } else { const from = { ...S.v }; while (from.yaw - to.yaw > 180) from.yaw -= 360; while (from.yaw - to.yaw < -180) from.yaw += 360; S.go = { from, to, at: 0 }; } place(); dirty();
}
export function pick(h, near = []) {
  if (!S) return; S.sel = h; S.t0 = 0; S.done = !h || still(); const b = S.box.querySelector(".spb"); const tip = S.box.querySelector(".sph"); tip.hidden = !h || near.length < 2; if (!tip.hidden) tip.textContent = `${near.length} balls here. Tap again for the next, or pinch to spread them`; b.hidden = !h;
  if (h) { b.style.setProperty("--c", ink(h.c)); b.innerHTML = `<div><p><b>${h.mph.toFixed(1)}</b> mph<small>Exit velo</small></p><p><b>${Math.round(h.ft)}</b> ft<small>Distance</small></p></div><span>${[h.up == null ? "" : `${kindOf(h.up)}, ${Math.round(h.up)}°`, [h.hard && `No. ${h.hard} hardest`, h.far && `No. ${h.far} farthest`].filter(Boolean).join("<br>"), h.when].filter(Boolean).join("<br>")}</span>${S.replay && h.up != null ? `<button data-spin="replay"><svg viewBox="0 0 12 12" width="11" height="11"><path d="M2 1l9 5-9 5z" fill="currentColor"/></svg>Replay</button>` : ""}`; if (S.mode === "side") look("side"); if (S.v) { meet(h); place(); } } dirty();
}
/* The box sits in the top right corner, or the top left when the ball is coming down right under it. */
function place() { const h = S.sel, b = S.box.querySelector(".spb"); if (!h || !S.v) return; const e = lens(S.go?.to || S.v, S.w, S.h).at(...spotAt(h.deg, h.ft), 0); b.classList.toggle("lf", e[0] > S.w - b.offsetWidth - 22 && e[1] < b.offsetHeight + 22); }
/* Zoomed in with home plate out of the picture: ease back until the whole flight is in it. */
function meet(h) { if (S.mode === "side" || S.go) return; const L = lens(S.v, S.w, S.h), seen = p => { const [x, y, d] = L.at(...p); return d > NEAR && x > 8 && x < S.w - 8 && y > 8 && y < S.h - 8; }, p = arc(h).p; if (seen(p[0]) && seen(p.at(-1)) && seen(p[p.length >> 1])) return; const to = frame([[0, -4, 0], ...p.filter((_, i) => i % 8 === 0), p.at(-1)], S.v.yaw, S.v.pitch, S.w, S.h, [40, 24, 16, 24]); to.dist = Math.max(to.dist, Math.min(S.v.dist, S.fit || 1e9)); if (still()) S.v = to; else S.go = { from: { ...S.v }, to, at: 0 }; }
const dirty = () => { if (S && !S.raf) S.raf = requestAnimationFrame(paint); };
export const step = d => { if (S) pick(S.hits[S.sel ? (S.hits.indexOf(S.sel) + d + S.hits.length) % S.hits.length : 0]); };

/* ---------- drawing ---------- */
function paint(now) {
  const s = S; if (!s) return; s.raf = 0; if (!s.box.isConnected) return; const g = s.cv.getContext("2d"), { w, h, d } = s; if (!w) return; let more = false;
  if (s.go) { s.go.at ||= now; const u = clamp((now - s.go.at) / 650, 0, 1), e = u * u * (3 - 2 * u); for (const k of ["yaw", "pitch", "x", "y", "dist", "up"]) s.v[k] = mix(s.go.from[k], s.go.to[k], e); if (u < 1) more = true; else s.go = null; }
  g.setTransform(d, 0, 0, d, 0, 0); const v = s.v, L = lens(v, w, h), tilt = clamp((84 - v.pitch) / 34, 0, 1), Y = s.Y, scale = clamp(Math.sqrt((s.fit || v.dist) / v.dist), .8, 2) * (s.big ? 1.15 : 1);
  /* sky and ground, only once it's tilted enough to see them */
  const hz = v.pitch > 60 ? -h : L.mid - L.f * Math.tan(v.pitch * RAD); g.fillStyle = "#0b1a30"; g.fillRect(0, 0, w, h); if (hz > -h * .6) { const k = g.createLinearGradient(0, hz - h * .7, 0, hz); k.addColorStop(0, "#0a1628"); k.addColorStop(1, "#24507a"); g.fillStyle = k; g.fillRect(0, 0, w, Math.max(0, hz)); const q = g.createLinearGradient(0, hz, 0, hz + h * .5); q.addColorStop(0, "#24507a"); q.addColorStop(.08, "#1a3a58"); q.addColorStop(.4, "#10263c"); q.addColorStop(1, "#0b1a30"); g.fillStyle = q; g.fillRect(0, hz, w, h); }
  const lay = (l, c, z = 0) => { g.fillStyle = c; g.beginPath(); for (const p of l) trace(g, L, p, z); g.fill(); };
  const B = shapes(Y); lay(B[0].l, B[0].c); lay(B[1].l, B[1].c); g.save(); g.beginPath(); for (const p of B[1].l) trace(g, L, p, 0); g.clip(); for (let y = 10; y < 420; y += 40) lay([[[-320, y], [320, y], [320, y + 20], [-320, y + 20]]], "rgba(255,255,255,.045)"); g.restore();   /* mowed */
  for (const x of B.slice(2)) lay(x.l, x.c);
  fences(g, L, s.W, Y, tilt);
  /* how far the fence is, as on the flat chart */
  g.font = `600 ${s.big ? 14 : 11}px "DM Sans",Barlow,sans-serif`; g.textAlign = "center"; g.fillStyle = "#cdd8ea"; g.strokeStyle = "rgba(10,22,40,.75)"; g.lineWidth = 3; g.lineJoin = "round"; for (const [a, f, o] of [[Y.q[0], Y.q[1], -1], [0, Y.q[Y.q.indexOf(0) + 1], 0], [Y.q.at(-2), Y.q.at(-1), 1]]) { const [x, y] = spotAt(a, f + 7), e = L.see(x, y, 9 * tilt); if (e[2] < 30) continue; const [px, py] = L.flat(e); g.strokeText(f, px + o * 8, py); g.fillText(f, px + o * 8, py); }
  const sel = s.sel;
  if (tilt > .02) for (const x of s.hits) if (x !== sel) line(g, L, arc(x).p, ink(x.c, tilt * (sel ? .16 : x.hard || x.far ? .75 : .34)), sel ? 1.2 : x.hard || x.far ? 2.1 : 1.3);
  for (const x of s.order) { if (x === sel) continue; const e = L.see(...spotAt(x.deg, x.ft), 0); if (e[2] < NEAR) continue; const [px, py] = L.flat(e); g.globalAlpha = sel ? .6 : 1; dot(g, px, py, x, scale, v.pitch); g.globalAlpha = 1; }
  if (sel) more = flyBall(g, L, s, now, tilt, scale) || more;
  if (more) dirty();
}
/* A ball on the grass. A top five one is bigger, and shows its number once there's room. */
function dot(g, x, y, h, scale, pitch) {
  const top = h.hard || h.far, r = (top ? 6.1 : 4) * scale, sq = clamp(Math.sin(pitch * RAD) * 1.25, .5, 1); disc(g, x, y, r + 1.3, "#0a1628", pitch); disc(g, x, y, r, ink(h.c, 1, top ? 0 : .75), pitch);
  if (h.hard && h.far) { g.fillStyle = ink(SKY); g.beginPath(); g.ellipse(x, y, r, r * sq, 0, -Math.PI / 2, Math.PI / 2); g.fill(); } if (top && r > 7.6) { g.fillStyle = "#0a1628"; g.font = `700 ${Math.round(r * 1.35)}px "DM Sans",Barlow,sans-serif`; g.textAlign = "center"; g.fillText(top, x, y + r * .47); }
}
const disc = (g, x, y, r, c, pitch) => { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, r, r * clamp(Math.sin(pitch * RAD) * 1.25, .5, 1), 0, 0, 7); g.fill(); };
/* One shape, cut off where it would pass behind the camera. */
function trace(g, L, p, z) {
  const q = p.map(a => L.see(a[0], a[1], a[2] ?? z)), o = []; for (let i = 0; i < q.length; i++) { const a = q[i], b = q[(i + 1) % q.length], A = a[2] >= NEAR, B = b[2] >= NEAR; if (A) o.push(a); if (A !== B) { const t = (NEAR - a[2]) / (b[2] - a[2]); o.push(a.map((v, n) => mix(v, b[n], t))); } }
  if (o.length < 3) return; o.forEach((a, i) => { const [x, y] = L.flat(a); i ? g.lineTo(x, y) : g.moveTo(x, y); }); g.closePath();
}
function line(g, L, p, c, w, from = 0, to = p.length - 1) { g.strokeStyle = c; g.lineWidth = w; g.lineCap = g.lineJoin = "round"; g.beginPath(); let up = true; const n = Math.max(1, Math.floor((to - from) / 36)); for (let i = from; ; i = Math.min(to, i + n)) { const e = L.see(...p[i]); if (e[2] < NEAR) up = true; else { const [x, y] = L.flat(e); up ? g.moveTo(x, y) : g.lineTo(x, y); up = false; } if (i >= to) break; } g.stroke(); }
function fences(g, L, W, Y, tilt) {
  const tall = Y.base > 80 ? 8 : 4, run = (l, h, c, top, w) => { for (let i = 1; i < l.length; i++) { const [a, b] = l[i - 1], [x, y] = l[i]; g.fillStyle = c; g.beginPath(); trace(g, L, [[a, b, 0], [x, y, 0], [x, y, h], [a, b, h]], 0); g.fill(); } line(g, L, l.map(([x, y]) => [x, y, h]), top, w); };
  run(W.side, 4, "rgba(141,153,166,.16)", "#8d99a6", 1); run(W.F, tall, `rgba(22,68,48,${(.9 * tilt).toFixed(2)})`, "#f2c81e", 2.4);
}
/* The picked hit. Same look as on the watch, plus a shadow that softens and slides away as the ball climbs. */
function flyBall(g, L, s, now, tilt, scale) {
  const x = s.sel, A = arc(x), p = A.p, last = p.length - 1; s.t0 ||= now; const u = s.done ? 1 : clamp((now - s.t0) / 1000 / (A.secs * SLOWMO), 0, 1), i = Math.max(1, Math.round(u * last)), [bx, by, bz] = p[i], c = x.c; if (u >= 1 && !s.done) { s.done = true; s.hitAt = now; setTimeout(() => S === s && s.sel === x && s.ready?.(), 700); }
  const under = p.map(([a, b]) => [a, b, 0]); line(g, L, under, "rgba(0,0,0,.34)", 3 * scale, 0, i);
  if (u < 1) { const N = 26; let a = L.see(...p[0]); for (let k = 1; k <= N; k++) { const q = k / N, b = L.see(...p[Math.round(i * q)]); if (a[2] > NEAR && b[2] > NEAR) { const [ax, ay] = L.flat(a), [cx, cy] = L.flat(b); for (const [w, col] of [[(2.6 + 7 * q) * scale, ink(c, .3 * q)], [(1 + 2.8 * q) * scale, ink(c, .9 * q, .55 * q)]]) { g.strokeStyle = col; g.lineWidth = w; g.lineCap = "round"; g.beginPath(); g.moveTo(ax, ay); g.lineTo(cx, cy); g.stroke(); } } a = b; } }
  else { g.save(); g.setLineDash([.1, 7]); line(g, L, p, "rgba(255,255,255,.92)", 2.7 * Math.min(1.3, scale)); g.restore(); }
  /* the shadow falls a little to one side, more the higher the ball is */
  const S1 = L.see(bx + bz * .22, by - bz * .16, 0), grow = 1 + 1.25 * Math.min(1.7, bz / 65) * clamp(Math.sin(s.v.pitch * RAD), .25, 1), r = 5.6 * scale * grow;
  if (u < 1 && S1[2] > NEAR) { const [sx, sy] = L.flat(S1), soft = clamp(bz / 90, 0, 1), sr = r * (1.05 + soft * .55), k = g.createRadialGradient(0, 0, sr * (.55 - .45 * soft), 0, 0, sr); k.addColorStop(0, `rgba(0,0,0,${(.6 - .26 * soft).toFixed(2)})`); k.addColorStop(1, "rgba(0,0,0,0)"); g.save(); g.translate(sx, sy); g.scale(1, clamp(Math.sin(s.v.pitch * RAD) * 1.1, .28, 1)); g.fillStyle = k; g.beginPath(); g.arc(0, 0, sr, 0, 7); g.fill(); g.restore(); }
  const e = L.see(bx, by, bz); let more = u < 1; if (e[2] < NEAR) return more; const [px, py] = L.flat(e);
  if (u < 1) ball(g, L, px, py, r, headed(p, i, x.deg), u * A.secs * A.turn);
  else { const k = still() ? 1 : clamp((now - (s.hitAt || 0)) / 550, 0, 1); if (k < 1) { more = true; g.strokeStyle = ink(c, .8 * (1 - k), .4); g.lineWidth = 2.5; g.beginPath(); g.ellipse(px, py, 6 + 26 * k, (6 + 26 * k) * clamp(Math.sin(s.v.pitch * RAD), .3, 1), 0, 0, 7); g.stroke(); } for (const [m, a] of [[2.9, .22], [2, .35]]) disc(g, px, py, 5 * scale * m, ink(c, a), s.v.pitch); disc(g, px, py, 6.9 * scale, "#fff", s.v.pitch); dot(g, px, py, { ...x, c: x.hard || x.far ? c : [120, 140, 170] }, .84 * scale, s.v.pitch); }
  if (tilt > .5 && u >= 1 && A.top > 8) { const q = p.reduce((a, b) => b[2] > a[2] ? b : a), t = L.see(...q); if (t[2] > NEAR) { const [tx, ty] = L.flat(t), f = L.at(q[0], q[1], 0); g.strokeStyle = "rgba(255,255,255,.4)"; g.lineWidth = 1; g.setLineDash([3, 4]); g.beginPath(); g.moveTo(tx, ty); g.lineTo(f[0], f[1]); g.stroke(); g.setLineDash([]); g.font = `600 ${s.big ? 15 : 12}px "DM Sans",Barlow,sans-serif`; g.textAlign = "center"; g.lineWidth = 3; g.strokeStyle = "rgba(10,22,40,.8)"; g.fillStyle = "#fff"; g.strokeText(`${Math.round(A.top)} ft high`, tx, ty - 9); g.fillText(`${Math.round(A.top)} ft high`, tx, ty - 9); } }
  return more;
}
/* The seam, once round, as points on a ball of size 1: [across the way it flies, along it, up]. */
const SEAM = Array.from({ length: 73 }, (_, i) => { const t = i / 36 * Math.PI, x = .75 * Math.cos(t) + .25 * Math.cos(3 * t), y = .75 * Math.sin(t) - .25 * Math.sin(3 * t), z = .866 * Math.sin(2 * t); return [(x + y) * Math.SQRT1_2, (y - x) * Math.SQRT1_2, z]; });
/* How the seam lies in the picture once the ball has turned this far: [right, up, away from the eye]. It turns end over end along the way it's going, about a level line across that way,
   so it looks right from every side. A ball hit in the air backs up as it flies, the way a bat really sends it, and a topped one rolls forward. How fast goes by that hit's own worked-out backspin,
   slowed down 20 times so an eye can follow it: twice the spin turns twice as fast. */
const headed = (p, i, deg) => { const a = p[Math.max(0, i - 1)], b = p[i], x = b[0] - a[0], y = b[1] - a[1]; return Math.hypot(x, y) > .01 ? Math.atan2(x, y) / RAD : deg; };
export function seam(L, deg, turn) {
  const tx = Math.sin(deg * RAD), ty = Math.cos(deg * RAD), c = Math.cos(turn), s = Math.sin(turn);
  return SEAM.map(([a, b, z]) => { const f = b * c - z * s; return L.aim(a * ty + f * tx, f * ty - a * tx, b * s + z * c); });
}
function ball(g, L, x, y, r, deg, turn) {
  const k = g.createRadialGradient(x - r * .35, y - r * .4, r * .1, x, y, r); k.addColorStop(0, "#fff"); k.addColorStop(.7, "#eef1f5"); k.addColorStop(1, "#aab4c2"); g.fillStyle = k; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); if (r < 4) return;
  const q = seam(L, deg, turn); g.strokeStyle = "#d33"; g.lineCap = "round";
  for (let i = 1; i < q.length; i++) { const [a, b, d] = q[i - 1], [e, f, h] = q[i], near = -(d + h) / 2; if (near < .08) continue; g.lineWidth = Math.max(.9, r * .13) * (.55 + .45 * near); g.beginPath(); g.moveTo(x + a * r, y - b * r); g.lineTo(x + e * r, y - f * r); g.stroke(); }
}

/* ---------- fingers ---------- */
function hold(s) {
  const cv = s.cv, F = s.fingers, xy = e => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }; let was = null, moved = 0, t = 0;
  const two = () => { const [a, b] = [...F.values()]; return { d: Math.hypot(a[0] - b[0], a[1] - b[1]) || 1, a: Math.atan2(b[1] - a[1], b[0] - a[0]), m: [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2] }; };
  cv.addEventListener("pointerdown", e => { F.set(e.pointerId, xy(e)); if (F.size === 1) { moved = 0; t = e.timeStamp; } else moved = 99; was = F.size === 2 ? two() : null; try { cv.setPointerCapture(e.pointerId); } catch (x) {} });
  cv.addEventListener("pointermove", e => {
    if (!F.has(e.pointerId)) return; const [a, b] = F.get(e.pointerId), [x, y] = xy(e); F.set(e.pointerId, [x, y]); if (!s.v) return;
    if (F.size === 1) { moved += Math.hypot(x - a, y - b); if (moved < 9) return; s.go = null; s.v.yaw = s.v.yaw + (x - a) * .45; if (s.big || e.pointerType === "mouse") s.v.pitch = clamp(s.v.pitch + (y - b) * .4, 3, 89.9); free(s); }
    else if (F.size === 2 && was) { s.go = null; const n = two(); zoom(s, n.d / was.d, was.m, n.m); let g = (n.a - was.a) / RAD; if (g > 180) g -= 360; if (g < -180) g += 360; if (Math.abs(g) < 40) s.v.yaw -= g; was = n; free(s); }
    dirty();
  });
  const up = e => { const had = F.delete(e.pointerId); was = null; if (had && e.type === "pointerup" && moved < 9 && !F.size && e.timeStamp - t < 600) tap(s, ...xy(e)); };
  cv.addEventListener("pointerup", up); cv.addEventListener("pointercancel", up);
  for (const n of ["touchstart", "touchmove"]) cv.addEventListener(n, e => { if (e.touches.length > 1 && e.cancelable) e.preventDefault(); }, { passive: false }); cv.addEventListener("gesturestart", e => e.preventDefault());
  cv.addEventListener("wheel", e => { if (!s.big && !e.ctrlKey) return; e.preventDefault(); s.go = null; zoom(s, Math.exp(-e.deltaY * .0016), xy(e), xy(e)); free(s); dirty(); }, { passive: false });
  cv.addEventListener("keydown", e => { const k = { ArrowRight: () => step(1), ArrowLeft: () => step(-1), Enter: () => s.sel && pick(s.sel), "+": () => zoom(s, 1.25, [s.w / 2, s.h / 2], [s.w / 2, s.h / 2]), "-": () => zoom(s, .8, [s.w / 2, s.h / 2], [s.w / 2, s.h / 2]) }[e.key]; if (k) { e.preventDefault(); k(); dirty(); } });
  s.box.addEventListener("click", e => { const b = e.target.closest("[data-spin]"); if (!b) return; e.stopPropagation(); const k = b.dataset.spin; if (k === "big") s.big ? leave() : grow(); else if (k === "replay") s.replay?.(s.sel); else look(k); });
}
const free = s => { for (const b of s.box.querySelectorAll('[aria-pressed="true"]')) b.setAttribute("aria-pressed", "false"); if (s.mode === "side") s.mode = "own"; else if (s.mode !== "above" || s.v.pitch < 80) s.mode = "own"; };
/* The spot on the grass under the fingers stays under them. */
function zoom(s, k, from, to) { const v = s.v, a = lens(v, s.w, s.h).grass(...from); v.dist = clamp(v.dist / k, (s.fit || 400) * .14, (s.fit || 400) * 1.35); const b = lens(v, s.w, s.h).grass(...to); if (a && b && Math.hypot(a[0] - b[0], a[1] - b[1]) < 400) { v.x = clamp(v.x + a[0] - b[0], -260, 260); v.y = clamp(v.y + a[1] - b[1], -80, 460); } }
/* The nearest dot to the finger, or the nearest arc once they show. Tapping a bunch again goes to the next one in it. */
function tap(s, x, y) {
  const L = lens(s.v, s.w, s.h), l = s.hits.map(h => { const e = L.see(...spotAt(h.deg, h.ft), 0); let d = 1e9; if (e[2] > NEAR) { const [a, b] = L.flat(e); d = Math.hypot(a - x, b - y); } if (s.v.pitch < 70) { const p = arc(h).p; for (let i = 0; i < p.length; i += 6) { const q = L.see(...p[i]); if (q[2] < NEAR) continue; const [a, b] = L.flat(q); d = Math.min(d, Math.hypot(a - x, b - y) * 1.5 + 6); } } return { h, d }; }).sort((a, b) => a.d - b.d);
  if (l[0].d > 30) return pick(null); const near = l.filter(q => q.d <= Math.min(30, l[0].d + 9)).map(q => q.h), i = near.indexOf(s.sel); pick(near[(i + 1) % near.length], near);
}
/* ---------- full screen ---------- */
function grow() { const o = document.createElement("div"); o.className = "spbig"; o.setAttribute("role", "dialog"); o.setAttribute("aria-modal", "true"); o.setAttribute("aria-label", "Hit chart"); document.body.append(o); o.append(S.box); S.big = o; S.box.classList.add("full3"); swap(S.box.querySelector('[data-spin="big"]'), true); document.documentElement.style.overflow = "hidden"; const m = S.mode; if (m === "own") S.mode = "plate"; if (S.back) try { history.pushState({ spin: 1 }, ""); } catch (e) {} size(); o.querySelector("canvas").focus({ preventScroll: true }); }
export function shut() { if (!S?.big) return false; const o = S.big; S.big = false; S.box.classList.remove("full3"); swap(S.box.querySelector('[data-spin="big"]'), false); if (S.host.isConnected) S.host.append(S.box); o.remove(); document.documentElement.style.overflow = ""; if (S.mode === "own") S.mode = "plate"; size(); return true; }
const leave = () => { const b = S?.back && history.state?.spin; shut(); if (b) history.back(); };
export const isBig = () => !!S?.big, now3 = () => S;
globalThis.addEventListener?.("resize", () => size()); globalThis.addEventListener?.("popstate", e => { if (S?.back && !e.state?.spin) shut(); }); globalThis.addEventListener?.("keydown", e => { if (e.key === "Escape" && S?.big) leave(); });
