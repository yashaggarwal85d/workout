// Motion: ember / ash particles, scroll reveals, screen shake, bursts, count-ups.
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
let cv, ctx, W = 0, H = 0, dpr = 1, parts = [], mode = "embers", raf = 0;

function size() { dpr = Math.min(2, devicePixelRatio || 1); W = innerWidth; H = innerHeight; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); }
function spawn(burst, x, y) {
  if (mode === "snow" && !burst) return { x: Math.random() * W, y: -10, vx: (Math.random() - .5) * .4, vy: .4 + Math.random() * 1.1, r: .8 + Math.random() * 2.2, life: 1, decay: 0, hue: 0, snow: true, sway: Math.random() * 6.28 };
  if (burst) { const a = Math.random() * 6.28, s = 2 + Math.random() * 9; return { x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 2, r: 1 + Math.random() * 2.6, life: 1, decay: .008 + Math.random() * .015, hue: 5 + Math.random() * 35, g: .08 }; }
  return { x: Math.random() * W, y: H + 10, vx: (Math.random() - .5) * .6, vy: -(.5 + Math.random() * 1.6), r: .6 + Math.random() * 2, life: 1, decay: .002 + Math.random() * .004, hue: 5 + Math.random() * 30, sway: Math.random() * 6.28 };
}
function loop() {
  raf = requestAnimationFrame(loop);
  ctx.clearRect(0, 0, W, H);
  const target = mode === "snow" ? 90 : mode === "embers" ? 70 : 0;
  if (parts.filter((p) => !p.b).length < target && Math.random() < .5) parts.push(spawn());
  ctx.globalCompositeOperation = "lighter";
  for (const p of parts) {
    p.sway = (p.sway || 0) + .02;
    p.x += p.vx + Math.sin(p.sway) * (p.snow ? .35 : .25);
    p.y += p.vy; if (p.g) p.vy += p.g;
    p.life -= p.decay;
    const a = Math.max(0, p.life);
    if (p.snow) { ctx.fillStyle = `rgba(235,227,210,${.55 * a})`; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.28); ctx.fill(); continue; }
    const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 4);
    g.addColorStop(0, `hsla(${p.hue + 20},100%,75%,${a})`); g.addColorStop(.3, `hsla(${p.hue},100%,55%,${a * .8})`); g.addColorStop(1, `hsla(${p.hue},100%,40%,0)`);
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p.x, p.y, p.r * 4, 0, 6.28); ctx.fill();
  }
  parts = parts.filter((p) => p.life > 0 && p.y > -30 && p.y < H + 30 && p.x > -30 && p.x < W + 30);
}
export function initFx() { return; /* particles retired in the studio redesign */
}
function _unusedInit() {
  cv = document.getElementById("fx"); if (!cv) return; ctx = cv.getContext("2d");
  size(); addEventListener("resize", size);
  if (!reduce) loop();
  document.addEventListener("visibilitychange", () => { if (document.hidden) cancelAnimationFrame(raf); else if (!reduce) { cancelAnimationFrame(raf); loop(); } });
}
export function setMode(m) { if (m !== mode) { mode = m; parts = parts.filter((p) => p.b); } }
export function burst(x, y, n = 80) { return; for (let i = 0; i < n; i++) { const p = spawn(true, x, y); p.b = 1; parts.push(p); } }
export function frontFx(on) { if (cv) cv.style.zIndex = on ? 62 : 0; }

let io = null;
export function reveal(root) {
  const els = root.querySelectorAll("[data-r]");
  if (reduce || !("IntersectionObserver" in window)) { els.forEach((e) => e.classList.add("in")); return; }
  io && io.disconnect();
  io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
  els.forEach((e, i) => { e.style.transitionDelay = Math.min(i, 4) * 70 + "ms"; io.observe(e); });
}
export function shake(x, y, big) {
  try { navigator.vibrate && navigator.vibrate(big ? [30, 40, 60] : 20); } catch {}
  return;
  document.body.classList.remove("shake"); void document.body.offsetWidth; document.body.classList.add("shake");
  setTimeout(() => document.body.classList.remove("shake"), 400);
  const f = document.createElement("div"); f.className = "flash"; f.style.setProperty("--x", x + "px"); f.style.setProperty("--y", y + "px");
  document.body.appendChild(f); setTimeout(() => f.remove(), 500);
  burst(x, y, big ? 120 : 26);
  try { navigator.vibrate && navigator.vibrate(big ? [40, 30, 80] : 25); } catch {}
}
export function countUp(root) {
  root.querySelectorAll("[data-count]").forEach((el) => {
    const end = parseFloat(el.dataset.count); if (!isFinite(end) || reduce) return;
    const dec = (el.dataset.count.split(".")[1] || "").length, t0 = performance.now(), dur = 1100;
    const step = (t) => { const k = Math.min(1, (t - t0) / dur), v = end * (1 - Math.pow(1 - k, 3)); el.textContent = v.toFixed(dec); if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  });
}
