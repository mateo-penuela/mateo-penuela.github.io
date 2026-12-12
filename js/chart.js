/* Decorative background: a slow-moving price line with a faint grid.
   The data is random and purely visual — it is not a real market. */
(function () {
  const c = document.getElementById("bg");
  if (!c) return;
  const ctx = c.getContext("2d");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let w, h, dpr, pts = [], last = 0;
  const STEP = 6;

  function seed() {
    pts = [];
    let v = 0.5;
    for (let i = 0; i < Math.ceil(w / STEP) + 2; i++) { v = next(v); pts.push(v); }
  }
  function next(v) {
    v += (Math.random() - 0.5) * 0.035 + (0.5 - v) * 0.01;
    return Math.min(0.85, Math.max(0.2, v));
  }
  function resize() {
    dpr = window.devicePixelRatio || 1;
    w = c.clientWidth; h = c.clientHeight;
    c.width = w * dpr; c.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    seed(); draw();
  }
  function draw() {
    ctx.clearRect(0, 0, w, h);
    ctx.strokeStyle = "rgba(139,151,166,0.08)";
    ctx.lineWidth = 1;
    for (let x = 0; x < w; x += 80) { ctx.beginPath(); ctx.moveTo(x + .5, 0); ctx.lineTo(x + .5, h); ctx.stroke(); }
    for (let y = 0; y < h; y += 80) { ctx.beginPath(); ctx.moveTo(0, y + .5); ctx.lineTo(w, y + .5); ctx.stroke(); }

    ctx.beginPath();
    pts.forEach((p, i) => { const x = i * STEP, y = p * h; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); });
    ctx.strokeStyle = "rgba(255,176,0,0.55)";
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.lineTo((pts.length - 1) * STEP, h); ctx.lineTo(0, h); ctx.closePath();
    ctx.fillStyle = "rgba(255,176,0,0.035)";
    ctx.fill();
  }
  function tick(t) {
    if (t - last > 140) { pts.shift(); pts.push(next(pts[pts.length - 1])); draw(); last = t; }
    requestAnimationFrame(tick);
  }
  window.addEventListener("resize", resize);
  resize();
  if (!reduce) requestAnimationFrame(tick);
})();
