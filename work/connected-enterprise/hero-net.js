/* Connected Enterprise hero: separate orgs becoming one network (canvas).
 */
(function () {
  const COL = ["#ff8a5b", "#6c7bff", "#3cc9b8", "#ec5b9a"];
  const ease = x => x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2;
  const prog = t => { const T = t % 12; if (T < 2.5) return 0; if (T < 6.5) return ease((T - 2.5) / 4); if (T < 10) return 1; return 1 - ease((T - 10) / 2); };
  const hex = (c, a) => c + Math.round(Math.max(0, Math.min(1, a)) * 255).toString(16).padStart(2, "0");
  const rnd = s => { let a = s; return () => (a = (a * 16807) % 2147483647) / 2147483647; };
  function glow(x, px, py, r, c, a) { if (r <= 0) return; const g = x.createRadialGradient(px, py, 0, px, py, r); g.addColorStop(0, hex(c, a)); g.addColorStop(1, hex(c, 0)); x.fillStyle = g; x.beginPath(); x.arc(px, py, r, 0, 7); x.fill(); }
  function label(x, s, px, py, a, size) { x.globalAlpha = a; x.fillStyle = "#fff"; x.font = `700 ${size}px "Source Sans 3",system-ui`; x.textAlign = "center"; x.fillText(s, px, py); x.globalAlpha = 1; }
  function links(x, q, s, p, sameLim, crossLim, crossA, sameA) {
    for (let i = 0; i < q.length; i++) for (let j = i + 1; j < q.length; j++) {
      const a = q[i], b = q[j], d = Math.hypot(a.x - b.x, a.y - b.y), same = a.g === b.g, lim = (same ? sameLim : crossLim) * s;
      if (d >= lim) continue;
      const al = (1 - d / lim) * (same ? sameA : p * crossA); if (al < .02) continue;
      const g = x.createLinearGradient(a.x, a.y, b.x, b.y); g.addColorStop(0, hex(COL[a.g], al)); g.addColorStop(1, hex(COL[b.g], al));
      x.strokeStyle = g; x.lineWidth = 1; x.beginPath(); x.moveTo(a.x, a.y); x.lineTo(b.x, b.y); x.stroke();
    }
  }
  function dots(x, q, s, p) {
    q.forEach(a => { glow(x, a.x, a.y, 10 * s * (.5 + a.z), COL[a.g], .25 + .2 * p); x.fillStyle = "#fff"; x.globalAlpha = .55 + .4 * a.z; x.beginPath(); x.arc(a.x, a.y, (1.6 + 1.6 * a.z) * s, 0, 7); x.fill(); x.globalAlpha = 1; });
  }

  const R2 = rnd(11), P2 = [];
  for (let i = 0; i < 72; i++) { const g = i % 4, a = g / 4 * 6.283 + .8, rr = R2() * 70 + 10, th = R2() * 6.283; P2.push({ g, hx: Math.cos(a) * 150, hy: Math.sin(a) * 150, ox: Math.cos(th) * rr, oy: Math.sin(th) * rr, z: R2(), ph: R2() * 6 }); }

  const draw = (x, W, H, t, p) => {
      const cx = W / 2, cy = H / 2, s = Math.min(W, H) / 380, rot = t * .08, ca = Math.cos(rot), sa = Math.sin(rot);
      const q = P2.map(o => { const k = 1 - .55 * p, bx = o.hx * k + o.ox * (1 + .3 * p), by = o.hy * k + o.oy * (1 + .3 * p); const X = bx + Math.sin(t * .6 + o.ph) * 5, Y = by + Math.cos(t * .5 + o.ph) * 5; return { x: cx + (X * ca - Y * sa) * s, y: cy + (X * sa + Y * ca) * s, g: o.g, z: o.z }; });
      links(x, q, s, p, 62, 78, .85, .5); dots(x, q, s, p);
      const hp = Math.max(0, (p - .6) / .4); glow(x, cx, cy, 170 * s * hp, "#6c7bff", .12 * hp);
      label(x, "One connected enterprise", cx, H - 22, hp * .85, 14);
  };

  let started = false;

  window.GJ = window.GJ || {};
  GJ.heroNet = function (viz) {
    if (started || !viz) return; started = true;
    viz.innerHTML = `<canvas class="hn-cv" aria-label="Separate organizations connecting into one network" role="img"></canvas>`;
    const cv = viz.querySelector("canvas"), x = cv.getContext("2d");
    let W, H;
    const fit = () => { const r = cv.getBoundingClientRect(), d = devicePixelRatio || 1; W = r.width; H = r.height; cv.width = W * d; cv.height = H * d; x.setTransform(d, 0, 0, d, 0, 0); };
    fit(); addEventListener("resize", fit);
    const rm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let clock = 0, last = 0;
    (function f(ms) {
      const dt = Math.min(.1, (ms - last) / 1000); last = ms;
      if (!document.body.classList.contains("paused")) clock += dt;
      const t = rm ? 7 : clock;
      x.clearRect(0, 0, W, H); draw(x, W, H, t, prog(t));
      requestAnimationFrame(f);
    })(0);
  };
})();
