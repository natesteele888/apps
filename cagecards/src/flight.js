/* The app's own ball flight, copied from cagenight/app.js. page.test.mjs checks that the two agree. */
const airOf = f => { const c = (f - 32) / 1.8, k = c + 273.15, wet = .5 * 610.94 * Math.exp(17.625 * c / (c + 243.04)); return (101325 - wet) / (287.058 * k) + wet / (461.495 * k); };   /* kg per cubic metre, sea level, half humid */
export const brg = p => Math.atan2(p[0], p[1]) * 180 / Math.PI;   /* which way a spot on the field is from home, in degrees right of center */
export function flight(mph, up, side, f = 70) {
  const back = (120 * up - 763) * mph / 100, push = 94 * side * mph / 100, wide = Math.hypot(849, 94 * side) * mph / 100, rpm = Math.hypot(back, wide), k = 5.509e-3 * airOf(f) / 1.225, cd = .3008 + .0292 * rpm / 1000, rim = 9.125 / 12 / (2 * Math.PI) * rpm * Math.PI / 30, turn = rpm ? back / rpm : 0, lean = rpm ? push / rpm : 0;
  const lift = v => { const S = rim / v; return 1.12 * S / (.583 + 2.333 * S); }, pull = ([, , vx, vy]) => { const v = Math.hypot(vx, vy) || 1e-6, cl = turn * lift(v); return [vx, vy, -k * v * (cd * vx + cl * vy), -k * v * (cd * vy - cl * vx) - 32.174]; };
  const go = (s, d, h) => s.map((x, i) => x + d[i] * h), a = up * Math.PI / 180, dt = .01, R = 180 / Math.PI, room = Math.abs(side) <= 45 ? 45 - Math.abs(side) : 90;
  let s = [0, 2.5, mph * 22 / 15 * Math.cos(a), mph * 22 / 15 * Math.sin(a)], t = 0, top = s[1], ft = 0, off = 0, vo = 0, bend = 0; const path = [[0, 0, s[1]]];
  while (s[1] > 0 && t < 12) {
    const p = s, A = pull(s), B = pull(go(s, A, dt / 2)), C = pull(go(s, B, dt / 2)), D = pull(go(s, C, dt)); s = s.map((x, i) => x + dt / 6 * (A[i] + 2 * B[i] + 2 * C[i] + D[i])); t += dt; top = Math.max(top, s[1]);
    ft = s[1] > 0 ? s[0] : p[0] + (s[0] - p[0]) * p[1] / (p[1] - s[1]);
    const v = Math.hypot(p[2], p[3]) || 1e-6, ao = k * v * (lean * lift(v) * p[2] - cd * vo); off += vo * dt + ao * dt * dt / 2; vo += ao * dt;
    bend = Math.sign(off) * Math.min(room, Math.asin(Math.min(1, Math.abs(off) / Math.max(ft, .01))) * R); const w = (side + bend) / R; path.push([Math.sin(w) * ft, Math.cos(w) * ft, Math.max(0, s[1])]);
  }
  return { ft, top, secs: t, path, back, bend, deg: side + bend };
}
