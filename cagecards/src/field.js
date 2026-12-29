/* The field a kid's hits are drawn on, from above, in real feet: home plate is 0,0 and center field is straight up.
   Copied word for word into cagenight/app.js, so a kid's page and the coaches' page show the same field. page.test.mjs checks that the two agree.
   q: the fence, as degrees and feet. l and r: the side fences, as feet along the foul line and feet outside it. back: the backstop. d: the dirt in foul ground, the same way.
   skin: the infield dirt is a circle, this far around the middle of the mound. cut: how much dirt is around first and third, second, and home. bulb: the dirt on the mound, and where its tail toward home ends. */
export const YARDS = {
  minors: { n: "McNally Field", base: 60, mound: 46, skin: 50, cut: [8, 5, 11], bulb: [8.5, 26], k: .68, grass: ["#3b7a3a", "#33702f"], dirt: "#b09c86", q: [-45, 180, -40, 180, -35, 180.6, -30, 181.6, -25, 182.6, -20, 183.6, -15, 184.3, -10, 184.9, -5, 185.4, 0, 186, 5, 184.7, 10, 183.3, 15, 182, 20, 179.6, 25, 177.1, 30, 174.7, 35, 171.4, 40, 166, 45, 160], l: [[178, 35], [101, 35], [101, 28], [14, 27]], r: [[156, 17], [34, 24], [14, 24]], back: [[-15, -20], [12, -20]], d: { l: [[6, 8], [38, 17], [42, 25], [14, 25.5]], r: [[6, 8], [28, 13], [34, 21.5], [14, 22.5]] } },
  majors: { n: "Powell Field", base: 70, mound: 50, skin: 59, cut: [10, 8, 11], bulb: [9.5, 25], k: .68, grass: ["#3b7a3a", "#33702f"], dirt: "#b87f5c", q: Array.from({ length: 19 }, (_, i) => [i * 5 - 45, 200]).flat(), l: [[200, 7], [140, 12], [75, 18], [4, 27.5]], r: [[200, 7], [130, 12], [68, 18], [4, 27.5]], back: [[-14, -25], [14, -25]], d: { l: [[66, 2], [72, 16.5], [4, 26]], r: [[66, 2], [66, 16.5], [4, 26]] } },
  big: { n: "a full size field", base: 90, mound: 60.5, skin: 95, cut: [13, 13, 13], bulb: [9, 0], k: .38, grass: ["#3b7a3a", "#33702f"], dirt: "#b87f5c", q: Array.from({ length: 31 }, (_, i) => [i * 3 - 45, Math.round(330 + 70 * Math.cos((i * 3 - 45) * Math.PI / 90))]).flat(), l: [[330, 14], [200, 32], [80, 50], [6, 48]], r: [[330, 14], [200, 32], [80, 50], [6, 48]], back: [[-22, -48], [22, -48]], d: { l: [], r: [] } },
};
export const yardOf = l => /minor|rook|farm|t.?ball/i.test(l || "") ? YARDS.minors : /senior|intermediate|junior|^(high|hs\b)/i.test(l || "") ? YARDS.big : YARDS.majors;
export const spotAt = (deg, ft) => [Math.sin(deg * Math.PI / 180) * ft, Math.cos(deg * Math.PI / 180) * ft];
/* The empty field, drawn in feet. */
export function ground(Y) {
  if (Y.svg) return Y.svg;
  const f = v => +v.toFixed(2), P = l => l.map(([x, y]) => f(x) + " " + f(y)).join("L"), side = (s, a, o) => [s * (a + o) * Math.SQRT1_2, (a - o) * Math.SQRT1_2], on = (s, l) => l.map(([a, o]) => side(s, a, o)), F = []; for (let i = 0; i < Y.q.length; i += 2) F.push(spotAt(Y.q[i], Y.q[i + 1]));
  const B = Y.base, H = B * Math.SQRT1_2, disc = (x, y, r, c) => `<circle cx="${f(x)}" cy="${f(y)}" r="${r}" fill="${c}"/>`, area = (l, c) => l.length ? `<path d="M${P(l)}Z" fill="${c}"/>` : "", D = Y.dirt, rim = [...F, ...on(1, Y.r), ...Y.back.slice().reverse(), ...on(-1, Y.l).reverse()], low = -13 * Math.PI / 180, ax = Y.skin * Math.cos(low), ay = Y.mound + Y.skin * Math.sin(low), lane = B > 80 ? 4 : 3, bag = (x, y) => `<rect x="${f(x - 1.4)}" y="${f(y - 1.4)}" width="2.8" height="2.8" transform="rotate(45 ${f(x)} ${f(y)})"/>`, bow = Y.mound - Y.bulb[0] * .45, wide = Y.bulb[0] * .89;
  return Y.svg = area(rim, Y.grass[1]) + area([[0, 0], ...F], Y.grass[0])   /* foul ground, then fair */
    + area(Y.d.l.length ? [...Y.back, ...on(1, Y.d.r).reverse(), [0, 0], ...on(-1, Y.d.l)] : [], D).replace("/>", ` stroke="${D}" stroke-width="3" stroke-linejoin="round"/>`)
    + `<path d="M0 0L${P([side(1, B - 17, lane)])}Q${f(ax - 1)} ${f(ay - 5)} ${f(ax)} ${f(ay)}A${Y.skin} ${Y.skin} 0 ${1} 1 ${f(-ax)} ${f(ay)}Q${f(1 - ax)} ${f(ay - 5)} ${P([side(-1, B - 17, lane)])}Z" fill="${D}"/>`   /* the infield dirt */
    + `<path d="M${P([side(1, B, 0)])}L0 0L${P([side(-1, B, 0)])}" fill="none" stroke="${D}" stroke-width="${lane * 2}"/>`   /* the base paths */
    + area([[0, lane * Math.SQRT2], [H - lane * Math.SQRT2, H], [0, 2 * H - lane * Math.SQRT2], [lane * Math.SQRT2 - H, H]], Y.grass[0])   /* the infield grass, cut back around each base and home */
    + disc(H, H, Y.cut[0], D) + disc(-H, H, Y.cut[0], D) + disc(0, 2 * H, Y.cut[1], D) + disc(0, 0, Y.cut[2], D)
    + (Y.bulb[1] ? `<path d="M${f(-wide)} ${f(bow)}L0 ${Y.bulb[1]}L${f(wide)} ${f(bow)}Z" fill="${D}"/>` : "") + disc(0, Y.mound, Y.bulb[0], D)
    + `<g fill="none" stroke="#fff"><path d="M${P([[4.3, 4.3], F.at(-1)])}M${P([[-4.3, 4.3], F[0]])}" stroke-width="1.1"/><path d="M1.1 -2.5h3v6h-3ZM-1.1 -2.5h-3v6h3Z" stroke-width=".45"/></g>`   /* foul lines from the front of the batter's boxes to the fence, and the boxes */
    + `<g fill="#fff">${bag(H, H)}${bag(-H, H)}${bag(0, 2 * H)}<path d="M0 -.7L.7 0V.8H-.7V0Z"/><path d="M-1.5 ${Y.mound - .4}h3v.8h-3Z"/></g>`
    + `<path d="M${P([...on(-1, Y.l).reverse(), ...F, ...on(1, Y.r), ...Y.back.slice().reverse()])}Z" fill="none" stroke="#8d99a6" stroke-width="1"/><path d="M${P(F)}" fill="none" stroke="#f2c81e" stroke-width="2.2"/>`;   /* side fences and backstop, then the outfield fence with its yellow cap */
}
/* The field with hits on it. hits: [degrees right of center, feet]. Each one lands on its own spot, to scale; the picture only gets taller for one that clears the fence. high: the longest hit it has to hold. */
export function chart(Y, hits, { high = 0, small = false, label = "" } = {}) {
  const k = Y.k, mid = Y.q[Y.q.indexOf(0) + 1], f = v => +v.toFixed(1), top = -Math.max(mid + (small ? 4 : 11) / k, high + 6 / k) * k, low = (Math.max(...Y.back.map(b => -b[1])) + 3) * k, far = hits.length ? hits.reduce((a, b) => b[1] > a[1] ? b : a) : null;
  const put = ([d, ft], r) => { const [x, y] = spotAt(d, ft); return [f(Math.max(r - 119, Math.min(119 - r, x * k))), f(Math.max(top + r, Math.min(low - r, -y * k)))]; }, dot = (h, r, c) => { const [x, y] = put(h, r); return `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="#0a1628" stroke-width="${small ? 1 : .8}"/>`; };
  const num = (d, ft, dx, dy, at) => { const [x, y] = spotAt(d, ft); return `<text class="ft" x="${f(x * k + dx)}" y="${f(-y * k + dy)}" text-anchor="${at}">${ft}</text>`; };
  return `<svg class="sp" viewBox="-120 ${f(top)} 240 ${f(low - top)}" ${small ? `aria-hidden="true"` : `role="img" aria-label="${label}"`}><g transform="scale(${k} ${-k})">${ground(Y)}</g>${small ? "" : num(Y.q[0], Y.q[1], -4, -3, "end") + num(0, mid, 0, -4, "middle") + num(Y.q.at(-2), Y.q.at(-1), 4, -3, "start")}<g class="hits">${hits.map(h => h === far ? "" : dot(h, small ? 3.6 : 2.7, "#fff")).join("")}${far ? dot(far, small ? 6 : 4.4, "#f5a623") : ""}</g></svg>`;
}
