/* A kid's night, worked out from their own hits and held up only against their own other nights.
   A hit is [mph, launch angle, degrees right of center, feet]. Feet is left out for a plastic ball, so plastic and real nights are never mixed.
   Nothing here names a cause or tells anyone how to swing. A pattern waits for 20 hits and has to be well past luck; "going up" waits for two nights of 10 or more. */
export const FULL = 10, SOME = 20, KINDS = [["Grounders", -91, 10, "g"], ["Line drives", 10, 25, "l"], ["Fly balls", 25, 50, "f"], ["Pop-ups", 50, 91, "p"]];
const mean = a => a.reduce((x, y) => x + y, 0) / a.length, r1 = v => v.toFixed(1), soft = x => x[1] != null && x[3] == null, real = x => x[3] != null, good = x => x[1] >= 8 && x[1] <= 32;
export const pc = (n, of) => Math.round(n / of * 100) + "%";
/* Which ball a night was hit with, by most of its hits; the few with the other one are counted apart. */
export function sorted(n) { const s = n.h.filter(soft).length, plastic = s > n.h.filter(real).length, h = n.h.filter(x => plastic ? !real(x) : !soft(x)); return { ...n, plastic, h, other: n.h.length - h.length }; }
export function sum(h) {
  const v = h.map(x => x[0]), ang = h.filter(x => x[1] != null), ft = h.map(x => x[3]).filter(x => x != null), aim = h.filter(x => x[2] != null), fair = aim.filter(x => Math.abs(x[2]) <= 45);
  return { n: h.length, top: Math.max(...v), avg: mean(v), ang: ang.length, good: ang.filter(good).length, far: ft.length ? Math.max(...ft) : null, kinds: KINDS.map(([k, lo, hi, c]) => ({ k, c, n: ang.filter(x => x[1] >= lo && x[1] < hi).length })), fair: fair.length, foul: aim.length - fair.length,
    zones: [["Left", x => x[2] < -15, "z1"], ["Middle", x => Math.abs(x[2]) <= 15, "z2"], ["Right", x => x[2] > 15, "z3"]].map(([k, f, c]) => ({ k, c, n: fair.filter(f).length })) };
}
const clear = l => { const [a, b] = [...l].sort((x, y) => y.n - x.n); return a.n - b.n >= 2 * Math.sqrt(a.n + b.n) ? a : null; };
/* What the hits tend to do, as plain facts. */
export function says(s) {
  const out = [];
  if (s.ang >= SOME) { const a = clear(s.kinds); out.push(a ? `${a.n / s.ang > .5 ? "Mostly" : "More"} ${a.k.toLowerCase()}${a.n / s.ang > .5 ? "" : " than anything else"}: ${a.n} of ${s.ang}.` : "A mix of ground balls and balls in the air. No one kind stands out."); }
  if (s.fair >= SOME) { const a = clear(s.zones); out.push(a ? `${a.n / s.fair > .5 ? "Most" : "More"} fair balls went ${a.k === "Middle" ? "up the middle" : `to the ${a.k.toLowerCase()} side`}${a.n / s.fair > .5 ? "" : " than anywhere else"}: ${a.n} of ${s.fair}.` : "Fair balls were spread around. No one side stands out."); }
  return out;
}
/* Is a number climbing from night to night? Every hit counts once, and the climb has to be twice what good and bad swings would make by themselves. */
function climb(nights, val) {
  const P = nights.flatMap((h, i) => h.map(val).filter(v => v != null).map(v => [i, v])), mx = mean(P.map(p => p[0])), my = mean(P.map(p => p[1])), xx = P.reduce((a, p) => a + (p[0] - mx) ** 2, 0), b = P.reduce((a, p) => a + (p[0] - mx) * (p[1] - my), 0) / xx, left = P.reduce((a, p) => a + (p[1] - my - b * (p[0] - mx)) ** 2, 0) / (P.length - 2), e = Math.sqrt(left / xx);
  return e ? b / e : Math.sign(b) * 9;
}
/* The one line on how it's going, over nights with the same ball. */
export function going(nights, day) {
  const F = nights.filter(n => n.h.length >= FULL).slice(-6);
  if (F.length < 2) return { is: "early", h: nights.length > 1 || F.length ? "Your numbers are on the board" : "Off to a start", p: `Two nights with ${FULL} hits or more, and this shows what's going up.` };
  const a = sum(F[0].h), b = sum(F.at(-1).h), H = F.map(n => n.h), t = climb(H, x => x[0]), two = F.length === 2, A = day(F[0].d), B = day(F.at(-1).d), gain = b.avg - a.avg;
  const harder = t >= 2 && gain >= 1, ok = a.ang >= FULL && b.ang >= FULL, truer = ok && climb(H, x => x[1] == null ? null : +good(x)) >= 2 && b.good / b.ang - a.good / a.ang >= .1;
  const mph = `Your average was ${r1(b.avg)} mph on ${B}, up from ${r1(a.avg)} on ${A}.`, ang = `${b.good} of ${b.ang} came off at a good angle on ${B}. On ${A} it was ${a.good} of ${a.ang}.`, more = two ? " That's two nights. The next one will show if it keeps going." : "";
  if (harder || truer) return { is: "up", h: harder && truer ? "You're hitting it harder, and at a good angle more often" : harder ? two ? "You hit it harder than last time" : "You're hitting it harder as the nights go on" : two ? "More good angles than last time" : "More and more of your hits are at a good angle", p: [harder && mph, truer && ang].filter(Boolean).join(" ") + more };
  if (t <= -2 && gain <= -1) return { is: "same", h: "Some nights run lower, and that's normal", p: `Your average was ${r1(b.avg)} mph on ${B} and ${r1(a.avg)} on ${A}. Your best is still ${r1(Math.max(...nights.flatMap(n => n.h.map(x => x[0]))))} mph.` };
  return { is: "same", h: "About the same so far", p: `Your average was ${r1(b.avg)} mph on ${B} and ${r1(a.avg)} on ${A}. Good and bad swings can make that much difference by themselves.` };
}
