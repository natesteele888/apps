/* Cage Night: picking a park. Loaded by app.js the first time it's wanted, so nothing else waits on it, and if it can't load the app shows a plain list instead.
   Each park has one picture file: color on top, distance underneath. Moving near things a little more than far things makes a still picture drift like a slow camera. */
window.CageParks = (() => {
  "use strict";
  const HOME = "Lunenburg, Mass.", AT = { mini: "Massachusetts", c_anaheim: "California", c_arlington: "Texas", c_atlanta: "Georgia", c_baltimore: "Maryland", c_chicagon: "Illinois", c_chicagos: "Illinois", c_cincinnati: "Ohio", c_cleveland: "Ohio", c_denver: "Colorado", c_detroit: "Michigan", c_houston: "Texas", c_kansascity: "Missouri", c_losangeles: "California", c_miami: "Florida", c_milwaukee: "Wisconsin", c_minneapolis: "Minnesota", c_queens: "New York", c_bronx: "New York", c_philadelphia: "Pennsylvania", c_phoenix: "Arizona", c_pittsburgh: "Pennsylvania", c_sandiego: "California", c_sanfrancisco: "California", c_seattle: "Washington", c_stlouis: "Missouri", c_tampabay: "Florida", c_toronto: "Ontario", c_washington: "D.C.", c_westsacramento: "California" };
  let H = null, pick = null, show = null, raf = 0;
  const calm = () => { try { return matchMedia("(prefers-reduced-motion:reduce)").matches; } catch (e) { return false; } };
  const own = k => !!H.city(k)?.own, plain = k => k !== "mini" && !k.startsWith("c_"), place = k => own(k) ? HOME : AT[k] || "", file = k => H.picOf(k);
  const pic = k => `<i class="pic" style="background-image:url(${file(k)})"></i>`;
  const feet = k => { const [l, c, r] = H.feet(k); return `<span><b>${l}</b>left</span><span><b>${c}</b>center</span><span><b>${r}</b>right</span>`; };

  /* ---------- the drift ----------
     One small WebGL canvas draws every card in turn and copies the result over. If the phone has none to spare, the still pictures stay. */
  let G = null;
  function gl() {
    if (G) return G; const cv = document.createElement("canvas"), g = cv.getContext("webgl", { alpha: false, antialias: false, powerPreference: "low-power" }); if (!g) return G = { dead: true };
    const sh = (t, s) => { const x = g.createShader(t); g.shaderSource(x, s); g.compileShader(x); return x; }, p = g.createProgram();
    g.attachShader(p, sh(g.VERTEX_SHADER, "attribute vec2 a;varying vec2 u;void main(){u=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}"));
    g.attachShader(p, sh(g.FRAGMENT_SHADER, "precision highp float;varying vec2 u;uniform sampler2D t;uniform vec2 m,c;float far(vec2 p){return texture2D(t,vec2(p.x,.502+clamp(p.y,.004,.996)*.498)).r;}void main(){vec2 q=(u-.5)*c+.5,p=q;for(int i=0;i<6;i++)p=q+m*(far(p)-.36);p=clamp(p,.003,.997);gl_FragColor=vec4(texture2D(t,vec2(p.x,p.y*.498)).rgb,1.);}"));
    g.linkProgram(p); if (!g.getProgramParameter(p, g.LINK_STATUS)) return G = { dead: true };
    g.useProgram(p); g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW); g.enableVertexAttribArray(0); g.bindAttribLocation(p, 0, "a"); g.vertexAttribPointer(g.getAttribLocation(p, "a"), 2, g.FLOAT, false, 0, 0);
    cv.addEventListener("webglcontextlost", e => { e.preventDefault(); G = { dead: true }; });
    return G = { cv, g, m: g.getUniformLocation(p, "m"), c: g.getUniformLocation(p, "c"), tex: new Map() };
  }
  /* A park's picture on the graphics side. Only the last dozen or so are kept. */
  function texture(park) {
    const k = file(park);
    const old = G.tex.get(k); if (old) { G.tex.delete(k); G.tex.set(k, old); return old.t; }
    const e = { t: null }, im = new Image(); G.tex.set(k, e);
    im.onload = () => { if (G.dead || !G.tex.has(k)) return; const g = G.g, t = g.createTexture(); g.bindTexture(g.TEXTURE_2D, t); g.texImage2D(g.TEXTURE_2D, 0, g.RGB, g.RGB, g.UNSIGNED_BYTE, im); for (const [a, b] of [[g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE], [g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE], [g.TEXTURE_MIN_FILTER, g.LINEAR], [g.TEXTURE_MAG_FILTER, g.LINEAR]]) g.texParameteri(g.TEXTURE_2D, a, b); e.t = t; };
    im.src = k; if (G.tex.size > 16) { const [x, y] = G.tex.entries().next().value; G.tex.delete(x); if (y.t) G.g.deleteTexture(y.t); }
    return null;
  }
  /* Draws one park into a canvas. The picture is 16 by 9 and always covers the canvas. */
  function paint(cv, k, x, y) {
    if (gl().dead) return false; const t = texture(k); if (!t) return false;
    const d = Math.min(window.devicePixelRatio || 1, 2), w = Math.round(cv.clientWidth * d), h = Math.round(cv.clientHeight * d); if (!w || !h) return false;
    if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; } const g = G.g, W = Math.max(G.cv.width, w), T = Math.max(G.cv.height, h); if (W !== G.cv.width || T !== G.cv.height) { G.cv.width = W; G.cv.height = T; }
    const r = w / h / (16 / 9), z = .92; g.viewport(0, T - h, w, h); g.bindTexture(g.TEXTURE_2D, t); g.uniform2f(G.m, x, y); g.uniform2f(G.c, r < 1 ? z * r : z, r < 1 ? z : z / r); g.drawArrays(g.TRIANGLES, 0, 3);
    cv.getContext("2d").drawImage(G.cv, 0, 0, w, h, 0, 0, w, h); return true;
  }
  const sway = (t, i) => [Math.sin(t * .42 + i * .9) * .05, Math.cos(t * .31 + i * .7) * .012];

  /* ---------- the picker ---------- */
  const card = (k, on) => `<button class="pk${on === k ? " on" : ""}" data-park="${k}" ${on === k ? `aria-pressed="true"` : ""}>${pic(k)}<canvas></canvas><b>${H.esc(H.name(k))}</b><small>${H.esc(place(k))}</small></button>`;
  function open() {
    if (pick) return; const on = H.now(), all = H.keys(), el = document.createElement("section"); el.id = "parks"; el.setAttribute("role", "dialog"); el.setAttribute("aria-label", "Pick a park");
    const by = (a, b) => H.name(a).localeCompare(H.name(b)), mlb = all.filter(k => !own(k) && !plain(k)).sort(by);
    el.innerHTML = `<header><h1>Pick a park</h1><button data-go="local">Local</button><button data-go="mlb">MLB</button><button data-close aria-label="Close">Close</button><div class="seg sky" role="group" aria-label="Day, sunset or night">${["Day", "Sunset", "Night"].map(t => `<button data-sky="${t.toLowerCase()}" aria-pressed="${H.sky() === t.toLowerCase()}">${t}</button>`).join("")}</div></header>
      <h2 id="p-local">Local</h2><div class="pks big">${all.filter(own).map(k => card(k, on)).join("")}</div>
      <h2 id="p-mlb">MLB</h2><p class="dim small">Every one is shrunk, so its deepest fence is 200 ft.</p><div class="pks">${mlb.map(k => card(k, on)).join("")}</div>
      <h2>Just grass</h2><div class="pls">${all.filter(plain).map(k => `<button data-park="${k}" class="${on === k ? "on" : ""}">${H.esc(H.name(k).replace("Plain field, ", ""))}</button>`).join("")}</div>`;
    el.addEventListener("click", e => {
      e.stopPropagation(); const b = e.target.closest("button"); if (!b) return; if (b.dataset.close != null) return close(); if (b.dataset.sky) { H.setSky(b.dataset.sky); for (const x of el.querySelectorAll("[data-sky]")) x.setAttribute("aria-pressed", x.dataset.sky === b.dataset.sky);
        for (const c of el.querySelectorAll(".pk")) { const i = c.querySelector(".pic"), url = `url(${file(c.dataset.park)})`; if (i.style.backgroundImage.replace(/"/g, "") === url) continue; i.style.backgroundImage = url; c.classList.remove("moves"); } return; }
      if (b.dataset.go) return el.querySelector("#p-" + b.dataset.go).scrollIntoView({ behavior: calm() ? "auto" : "smooth" }); if (b.dataset.park) { const k = b.dataset.park; close(true); choose(k); }
    });
    document.body.append(el); pick = { el, seen: new Set(), y: document.documentElement.style.overflow }; document.documentElement.style.overflow = "hidden"; H.opened();
    const cs = [...el.querySelectorAll(".pk")]; cs.forEach((c, i) => { c.at = i; });
    if (typeof IntersectionObserver === "function") { pick.io = new IntersectionObserver(l => l.forEach(x => pick && (x.isIntersecting ? pick.seen.add(x.target) : pick.seen.delete(x.target))), { root: el, rootMargin: "60px" }); cs.forEach(c => pick.io.observe(c)); }
    el.querySelector(".pk.on,[data-close]").focus({ preventScroll: true }); if (!calm()) roll();
  }
  /* About 30 pictures a second, and only the cards on the screen. */
  function roll() {
    cancelAnimationFrame(raf); let last = 0; const go = now => { if (!pick) return; raf = requestAnimationFrame(go); if (now - last < 30 || document.hidden) return; last = now;
      for (const c of pick.seen) { const cv = c.querySelector("canvas"); if (paint(cv, c.dataset.park, ...sway(now / 1000, c.at))) c.classList.add("moves"); if (G.dead) { pick.seen.clear(); return cancelAnimationFrame(raf); } } }; raf = requestAnimationFrame(go);
  }
  function close(quiet) { if (!pick) return; cancelAnimationFrame(raf); pick.io?.disconnect(); pick.el.remove(); document.documentElement.style.overflow = pick.y; pick = null; if (!quiet) H.back(); }

  /* ---------- the look around ----------
     Its name and town, over a slow turn above the field. The still picture is up at once, and the real park takes over from the same spot when it's built.
     A tap ends it, and so does a hit. */
  const TURN = 8, HOLD = .7;
  function choose(k) {
    H.pick(k); if (plain(k)) return H.back(); end(true);
    const el = document.createElement("section"); el.id = "reveal"; el.setAttribute("role", "dialog"); el.setAttribute("aria-label", H.name(k));
    el.innerHTML = `<div class="view">${pic(k)}<canvas class="still"></canvas></div><div class="words"><div><h1>${H.esc(H.name(k))}</h1><p>${H.esc(place(k))}</p></div><div class="ft">${feet(k)}</div><button class="go">Hit here</button></div>`;
    el.addEventListener("click", e => { e.stopPropagation(); end(); }); document.body.append(el); H.tour(true); H.opened();
    const s = show = { el, t0: performance.now(), t1: 0, park: null, tries: 0 }, view = el.querySelector(".view"), still = el.querySelector(".still"), quiet = calm(); el.querySelector("button").focus({ preventScroll: true });
    const go = now => {
      if (show !== s) return; raf = requestAnimationFrame(go); const t = (now - s.t0) / 1000;
      if (!s.park && !quiet && t > .7 && s.tries >= 0) { const P = H.build(); if (P) { s.park = P; view.append(P.cv); size(s); s.t1 = performance.now() + 60; try { P.park.men([]); P.park.targets([]); P.park.play(null, ""); P.park.tour(0, 0); } catch (e) { s.park = null; s.tries = -1; P.cv.remove(); return; } P.cv.classList.add("in"); return; } if (P === null) s.tries = -1; }
      if (!s.park) { if (!quiet) { const a = -Math.PI / 2 + Math.min(1, t / 6) * Math.PI; if (paint(still, k, Math.sin(a) * .05, 0)) still.classList.add("in"); } if (t > (quiet ? 3.5 : s.tries < 0 ? 6 : 14)) end(); return; }
      const u = (now - s.t1) / 1000 / TURN; try { size(s); s.park.park.tour(Math.max(0, u), now / 1000); } catch (e) { return end(); } if (u * TURN > TURN + HOLD) end();
    }; raf = requestAnimationFrame(go);
  }
  function size(s) { const v = s.el.querySelector(".view"), w = v.clientWidth, h = v.clientHeight, d = Math.min(window.devicePixelRatio || 1, s.park.dpr), key = [w, h, d].join(); if (key === s.size || !w || !h) return; s.size = key; s.park.park.size(w, h, d); s.park.park.crowd(s.park.part); }
  function end(quick) {
    const s = show; if (!s) return; show = null; cancelAnimationFrame(raf); const off = () => { s.park?.cv.remove(); s.park?.cv.classList.remove("in"); H.tour(false); H.back(); };
    if (quick) { off(); s.el.remove(); return; } s.el.classList.add("dark"); setTimeout(() => { off(); s.el.classList.add("out"); setTimeout(() => s.el.remove(), 340); }, 220);
  }
  return {
    start(h) { H = h; }, open, choose, place, get on() { return !!(pick || show); },
    /* the phone's back button */
    back() { if (show) { end(); return true; } if (pick) { close(); return true; } return false; },
    /* a hit came in: the look around gets out of its way at once */
    hit() { if (show) end(true); },
    pic, get touring() { return !!show; }
  };
})();
