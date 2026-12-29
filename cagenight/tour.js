/* George's one minute tour of the spray chart, in a pop up. It opens by itself the first time somebody on this phone gets to a spray chart, and after that only from the small button under the chart.
   Nothing but this file is fetched up front: the picture comes with the pop up, and the video only when Play is tapped.
   Use: CageTour.near(chart) each time a chart is put on the page; near(chart, { video, poster, history: false }) for files kept elsewhere, and for an app that looks after the back button itself. CageTour.back() closes it for the phone's back button, and says whether it did. */
(() => {
  const SET = { video: "tour.mp4", poster: "tour.webp", history: true }, SEEN = "cage.tour1";
  let was = false, on = null, eye = null, wait = 0;
  const seen = v => { try { if (v) localStorage.setItem(SEEN, "1"); return was ||= !!v || !!localStorage.getItem(SEEN); } catch (e) { return was ||= !!v; } };   /* with storage shut off it still opens by itself only once a visit */
  const CSS = `.tourb{display:inline-flex;width:auto;align-self:flex-start;justify-self:start;align-items:center;gap:9px;min-height:44px;margin:10px 0 0;padding:0 16px 0 12px;border:1px solid rgba(255,255,255,.2);border-radius:22px;background:rgba(255,255,255,.07);color:#fff;font:600 15px "DM Sans",sans-serif;cursor:pointer}.tourb svg{width:22px;height:22px;flex:none}
.tour{position:fixed;inset:0;z-index:40;display:flex;align-items:center;justify-content:center;padding:max(10px,env(safe-area-inset-top)) 10px max(10px,env(safe-area-inset-bottom));background:rgba(4,10,24,.86);animation:tourin .18s ease-out}.tour *{box-sizing:border-box}
.tour .tc{--w:min(100%,430px,calc((100vh - 82px)*9/16));--w:min(100%,430px,calc((100dvh - 82px)*9/16));width:var(--w);min-width:min(100%,250px);border-radius:20px;overflow:hidden;background:#0a1628;box-shadow:0 24px 70px rgba(0,0,0,.6),0 0 0 1px rgba(255,255,255,.16);animation:tourup .26s cubic-bezier(.2,1.3,.4,1)}
.tour .th{display:flex;align-items:center;justify-content:space-between;gap:8px;height:56px;padding:0 6px 0 16px;color:#fff}.tour .th b{font:400 25px/1 "Bebas Neue",sans-serif;letter-spacing:.03em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tour .tx{flex:none;width:auto;min-width:48px;height:44px;padding:0 12px;margin:0;border:0;border-radius:12px;background:rgba(255,255,255,.12);color:#fff;font:600 15px "DM Sans",sans-serif;cursor:pointer}
.tour .tv{position:relative;aspect-ratio:9/16;background:#071130 center/cover no-repeat}.tour video{position:absolute;inset:0;width:100%;height:100%;display:block}
.tour .tp{position:absolute;inset:0;width:100%;height:100%;margin:0;padding:0;border:0;border-radius:0;background:none;color:#fff;cursor:pointer;-webkit-tap-highlight-color:transparent}.tour .tp i{position:absolute;left:50%;top:46%;width:92px;height:92px;margin:-46px 0 0 -46px;border-radius:50%;background:#f5a623;box-shadow:0 10px 34px rgba(0,0,0,.5);display:flex;align-items:center;justify-content:center;transition:opacity .15s}.tour .tp i svg{width:42px;height:42px;margin-left:6px}.tour .on .tp i{opacity:0}
.tour .tb{position:absolute;left:0;right:0;bottom:0;height:5px;background:rgba(255,255,255,.18);pointer-events:none}.tour .tb i{display:block;height:100%;width:0;background:#f5a623}
.tour .te{position:absolute;left:0;right:0;bottom:0;display:flex;gap:10px;padding:14px;background:linear-gradient(rgba(7,17,48,0),rgba(7,17,48,.95) 40%)}.tour .te[hidden],.tour .ts[hidden]{display:none}.tour .te button{flex:1;width:auto;min-height:48px;margin:0;padding:0 8px;border:0;border-radius:13px;background:rgba(255,255,255,.2);color:#fff;font:600 16px "DM Sans",sans-serif;cursor:pointer}.tour .te .tyes{background:#f5a623;color:#0a1628}
.tour .ts{position:absolute;left:14px;right:14px;top:14px;margin:0;padding:10px 14px;border-radius:12px;background:rgba(7,17,48,.92);color:#fff;font:500 15px/1.35 "DM Sans",sans-serif;text-align:center}
.tour button:focus-visible,.tourb:focus-visible{outline:3px solid #f5a623;outline-offset:2px}.tour .tp:focus-visible{outline:none}.tour .tp:focus-visible i{box-shadow:0 0 0 4px #0a1628,0 0 0 7px #fff}
@keyframes tourin{from{opacity:0}}@keyframes tourup{from{opacity:0;transform:translateY(26px) scale(.96)}}@media (prefers-reduced-motion:reduce){.tour,.tour .tc{animation:none}}
@media (orientation:landscape) and (max-height:520px){.tour .tc{position:relative;--w:calc((100vh - 20px)*9/16);--w:calc((100dvh - 20px)*9/16);min-width:0;overflow:visible}.tour .tv{border-radius:14px;overflow:hidden}.tour .th{position:absolute;left:100%;top:0;height:auto;padding:0 0 0 12px}.tour .th b{display:none}}`;
  const style = () => { if (document.getElementById("tourcss")) return; const s = document.createElement("style"); s.id = "tourcss"; s.textContent = CSS; document.head.append(s); };
  const PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l12.5-7.5z" fill="#0a1628"/></svg>', BADGE = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="12" fill="#f5a623"/><path d="M9.3 7.2v9.6l7.6-4.8z" fill="#0a1628"/></svg>';
  /* Something else is already on top of the page: a replay, the big chart, a message. */
  const busy = () => on || document.hidden || navigator.onLine === false || [...document.querySelectorAll('.play,.spbig,[aria-modal="true"]')].some(e => e.getClientRects().length);

  function near(chart, set) {
    Object.assign(SET, set);     if (!chart?.querySelector?.(".spin3")) return; style(); eye?.disconnect(); clearTimeout(wait);
    if (!chart.nextElementSibling?.classList.contains("tourb")) { const b = document.createElement("button"); b.type = "button"; b.className = "tourb"; b.innerHTML = `${BADGE}Show me how this works`; b.addEventListener("click", e => { e.stopPropagation(); open(chart, b); }); chart.after(b); }
    if (seen() || !window.IntersectionObserver) return;
    let there = false; const go = () => { if (!there || seen() || !chart.isConnected) return; if (busy()) { wait = setTimeout(go, 1500); return; } open(chart); };
    eye = new IntersectionObserver(l => { const now = l.at(-1).intersectionRatio >= .6; if (now === there) return; there = now; clearTimeout(wait); if (now) wait = setTimeout(go, 700); }, { threshold: [0, .6] }); eye.observe(chart);
  }
  function open(chart, from) {
    if (on) return; seen(true); eye?.disconnect(); clearTimeout(wait); style();
    const box = document.createElement("div"); box.className = "tour"; box.setAttribute("role", "dialog"); box.setAttribute("aria-modal", "true"); box.setAttribute("aria-label", "How the spray chart works, a one minute video");
    box.innerHTML = `<div class="tc"><div class="th"><b>Spray chart tour</b><button type="button" class="tx">Close</button></div><div class="tv"><video playsinline webkit-playsinline preload="none" tabindex="-1"></video><button type="button" class="tp" aria-label="Play the video"><i>${PLAY}</i></button><div class="tb"><i></i></div><p class="ts" role="status" hidden></p><div class="te" hidden><button type="button" class="ag">Watch again</button><button type="button" class="tyes">Try it</button></div></div></div>`;
    const q = s => box.querySelector(s), v = q("video"), pic = q(".tv"), hit = q(".tp"), end = q(".te"), msg = q(".ts"), bar = q(".tb i"), say = t => { msg.hidden = !t; msg.textContent = t || ""; };
    pic.style.backgroundImage = `url("${SET.poster}")`; let slow = 0;
    const mark = () => { const p = !v.paused && !v.ended; pic.classList.toggle("on", p); hit.setAttribute("aria-label", p ? "Pause the video" : "Play the video"); };
    const lost = () => { clearTimeout(slow); if (on?.box !== box) return; v.pause(); v.removeAttribute("src"); mark(); say("The video didn't load. Check your signal, then tap play."); };
    const run = again => { say(""); end.hidden = true; if (!v.getAttribute("src")) { v.src = SET.video; slow = setTimeout(() => { if (on?.box === box && v.readyState < 3) say("Getting the video"); }, 1200); } if (again || v.ended) v.currentTime = 0; const p = v.play(); p?.catch(e => { if (e.name === "NotAllowedError") mark(); }); };
    v.addEventListener("error", () => { if (v.getAttribute("src")) lost(); }); for (const n of ["play", "pause"]) v.addEventListener(n, mark); v.addEventListener("playing", () => { clearTimeout(slow); say(""); });
    v.addEventListener("timeupdate", () => { bar.style.width = v.duration ? v.currentTime / v.duration * 100 + "%" : "0"; }); v.addEventListener("ended", () => { mark(); pic.classList.add("on"); end.hidden = false; q(".tyes").focus({ preventScroll: true }); });
    hit.addEventListener("click", () => v.paused || v.ended ? run() : v.pause()); q(".ag").addEventListener("click", () => { hit.focus({ preventScroll: true }); run(true); }); q(".tx").addEventListener("click", () => close()); q(".tyes").addEventListener("click", () => { close(); if (chart?.isConnected) chart.scrollIntoView({ block: "center" }); });
    box.addEventListener("click", e => { e.stopPropagation(); if (e.target === box) close(); });
    on = { box, v, from: from || document.activeElement, over: document.documentElement.style.overflow, step: false, slow: () => clearTimeout(slow) }; document.body.append(box); document.documentElement.style.overflow = "hidden";
    if (SET.history) try { history.pushState({ tour: 1 }, ""); on.step = true; } catch (e) {} hit.focus({ preventScroll: true });
  }
  function close(quiet) { const o = on; if (!o) return false; on = null; o.slow(); o.v.pause(); o.v.removeAttribute("src"); o.v.load(); o.box.remove(); document.documentElement.style.overflow = o.over; if (!quiet && o.step && history.state?.tour) history.back(); if (o.from?.isConnected) o.from.focus?.({ preventScroll: true }); return true; }
  addEventListener("popstate", () => { if (on?.step) close(true); });
  document.addEventListener("visibilitychange", () => { if (document.hidden) on?.v.pause(); });
  addEventListener("keydown", e => { if (!on) return; if (e.key === "Escape") { e.preventDefault(); e.stopImmediatePropagation(); close(); } else if (e.key === "Tab") { const l = [...on.box.querySelectorAll("button")].filter(b => b.getClientRects().length), i = l.indexOf(document.activeElement); e.preventDefault(); l[(i + (e.shiftKey ? -1 : 1) + l.length) % l.length].focus(); } }, true);
  window.CageTour = { near, open, back: () => close(true) };
})();
