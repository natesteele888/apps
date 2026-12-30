/* The ballpark as a picture, with the ball flying over it, for a phone that can't draw the park in 3D. field-*.webp are stills of the same parks, all taken from one spot behind the plate (CAM), so the ball can be put where it really goes.
   With no picture either, say when the signal dropped, the park is painted from its own numbers, from that same spot. */
import { YARDS, spotAt } from "./field.js";
const CAM = { y: -19, z: 17, to: [110, 1], fov: 84 }, W = 2100, H = 1000, F = H / 2 / Math.tan(CAM.fov * Math.PI / 360), n = Math.hypot(CAM.to[0] - CAM.y, CAM.to[1] - CAM.z), c = (CAM.to[0] - CAM.y) / n, s = (CAM.to[1] - CAM.z) / n;
/* A spot in the park, in feet, to a spot on the picture: across, down, and how far away. */
export const see = ([x, y, z = 0]) => { const a = y - CAM.y, b = z - CAM.z, d = Math.max(.5, a * c + b * s); return [W / 2 + x / d * F, H / 2 - (b * c - a * s) / d * F, d]; };
const pics = {};
export function near(key) { const p = pics[key]; if (p && p.ok !== false) return p; const i = new Image(), me = pics[key] = { i, ok: null }; i.onload = () => { me.ok = true; }; i.onerror = () => { me.ok = false; }; i.src = `field-${key}.webp?v=1`; return me; }
/* How the picture sits on the screen: the whole flight and home plate in view, home plate just above the buttons, and no gap at the sides. */
export function fit(pts, w, h, top, foot) {
  const P = [[0, -2, 0], ...pts].map(see).filter(p => p[2] > 6), xs = P.map(p => p[0]), low = see([0, -2, 0])[1], x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...P.map(p => p[1])), bot = h - (w > h ? foot * .45 : foot) - 14;
  const k = Math.max(w / W, Math.min(Math.max(w / W, h / H) * 1.1, (w - 48) / Math.max(1, x1 - x0), (bot - top - 16) / Math.max(1, low - y0))), x = Math.max(w - W * k, Math.min(0, w / 2 - (x0 + x1) / 2 * k)); return { k, x, y: bot - low * k };
}
function paint(g, key) {
  const Y = YARDS[key === "big" ? "majors" : key], fill = (l, c) => { g.fillStyle = c; g.beginPath(); l.map(see).forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.fill(); }, sky = g.createLinearGradient(0, 0, 0, H * .42), q = []; for (let i = 0; i < Y.q.length; i += 2) q.push([Y.q[i], Y.q[i + 1]]);
  sky.addColorStop(0, "#5f92d0"); sky.addColorStop(1, "#dfe6ea"); g.fillStyle = sky; g.fillRect(0, 0, W, H); const line = see([0, 4000, 0])[1]; g.fillStyle = "#4d6b3c"; g.fillRect(0, line, W, H - line);
  for (let i = 0; i < 130; i++) { const [x, y, d] = see([(i - 65) * 14, 262 + (i * 37 % 40), 0]), r = (26 + i * 53 % 22) * F / d; g.fillStyle = ["#2f5a35", "#3a6b3d", "#274b2e"][i % 3]; g.beginPath(); g.ellipse(x, y - r * .8, r * .5, r, 0, 0, 7); g.fill(); }
  fill([[-24, -12], ...q.map(([a, f]) => spotAt(a, f)), [24, -12]], Y.grass[0]); const ring = (x, y, r, c) => fill(Array.from({ length: 48 }, (_, i) => [x + r * Math.cos(i * Math.PI / 24), Math.max(-14, y + r * Math.sin(i * Math.PI / 24))]), c), b = Y.base * Math.SQRT1_2; ring(0, Y.mound, Y.skin, Y.dirt); fill([[0, 9], [b - 9, b], [0, 2 * b - 9], [9 - b, b]], Y.grass[0]); ring(0, 0, Y.cut[2], Y.dirt); ring(0, Y.mound, 6, Y.dirt);
  for (const e of [-1, 1]) { const f = q[e < 0 ? 0 : q.length - 1][1] * Math.SQRT1_2; fill([[e * .2, 0], [e * f, f], [e * (f - 1), f + 1], [e * -.2, .6]], "#f4f5f2"); }
  for (const [x, y] of [[b, b], [0, 2 * b], [-b, b]]) fill([[x, y - 1.2], [x + 1.2, y], [x, y + 1.2], [x - 1.2, y]], "#fff"); fill([[0, -1], [.8, 0], [.8, 1], [-.8, 1], [-.8, 0]], "#fff");
  const wall = z => q.map(([a, f]) => [...spotAt(a, f), z]); fill([...wall(0), ...wall(4).reverse()], "#2f4a37"); fill([...wall(4), ...wall(4.7).reverse()], "#f2c81e");
}
/* Returns what draws one moment of the hit, s seconds in. */
export function still(host, key, T, edges) {
  const cv = document.createElement("canvas"), g = cv.getContext("2d"), pic = near(key), own = document.createElement("canvas"); host.replaceChildren(cv); cv.style.cssText = "width:100%;height:100%;display:block"; own.width = W; own.height = H; let drawn = false;
  return t => {
    const w = host.clientWidth, h = host.clientHeight, d = Math.min(globalThis.devicePixelRatio || 1, 2); if (!w || !h) return; if (cv.width !== Math.round(w * d) || cv.height !== Math.round(h * d)) { cv.width = Math.round(w * d); cv.height = Math.round(h * d); }
    if (!pic.ok && !drawn) { paint(own.getContext("2d"), key); drawn = true; } const im = pic.ok ? pic.i : own, iw = pic.ok ? pic.i.naturalWidth : W, ih = pic.ok ? pic.i.naturalHeight : H, B = fit(T.pts.filter((_, i) => i % 8 === 0).concat([T.pts.at(-1)]), w, h, ...edges()), at = p => { const [x, y, z] = see(p); return [B.x + x * B.k, B.y + y * B.k, z]; };
    g.setTransform(d, 0, 0, d, 0, 0); g.imageSmoothingQuality = "high"; const X = B.x, Y = B.y, IW = W * B.k, IH = H * B.k; if (Y > 0) g.drawImage(im, 0, 0, iw, 2, X, 0, IW, Y + 1); if (Y + IH < h) g.drawImage(im, 0, ih - 3, iw, 2, X, Y + IH - 1, IW, h - Y - IH + 1); g.drawImage(im, X, Y, IW, IH);
    const N = Math.min(T.pts.length - 1, Math.max(0, Math.round(t * 100))), l = []; for (let i = 0; i < N; i += 2) l.push(at(T.pts[i])); const p = T.pts[N], b = at(p); l.push(b); const [sx, sy, sz] = at([p[0], p[1], 0]), size = (z, ft) => ft * F * B.k / z;
    g.fillStyle = "rgba(0,0,0,.3)"; g.beginPath(); g.ellipse(sx, sy, Math.max(3, size(sz, .9)), Math.max(1.2, size(sz, .35)), 0, 0, 7); g.fill();
    /* the line behind it is a ribbon: wide by the plate, thin far away */
    g.fillStyle = "#ffc22e"; g.strokeStyle = "rgba(255,176,32,.35)"; const half = l.map(q => Math.max(1.3, Math.min(9, size(q[2], .42)))), side = e => l.map((q, i) => { const a = l[Math.max(0, i - 1)], c = l[Math.min(l.length - 1, i + 1)], m = Math.hypot(c[0] - a[0], c[1] - a[1]) || 1; return [q[0] - (c[1] - a[1]) / m * half[i] * e, q[1] + (c[0] - a[0]) / m * half[i] * e]; });
    if (l.length > 1) { g.lineWidth = 4; g.lineJoin = "round"; g.beginPath(); [...side(1), ...side(-1).reverse()].forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.closePath(); g.stroke(); g.fill(); }
    const r = Math.max(4, Math.min(16, size(b[2], .8))), glow = g.createRadialGradient(b[0], b[1], r * .5, b[0], b[1], r * 3); glow.addColorStop(0, "rgba(255,255,255,.75)"); glow.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = glow; g.beginPath(); g.arc(b[0], b[1], r * 3, 0, 7); g.fill(); g.fillStyle = "#fff"; g.beginPath(); g.arc(b[0], b[1], r, 0, 7); g.fill();
  };
}
