(function () {
  const U = CEU, D = U.D, { $, $$ } = U;
  const phases = [...D.phases].sort((a, b) => a.n - b.n);
  const ph = id => D.phases.find(p => p.id === id);
  const byN = n => D.beats.find(b => b.n === n);
  const hero = `<section class="wrap a-hero"><div><div class="eyebrow">${D.eyebrow}</div>
    <h1>${D.headline[0]}<br>${D.headline[1]}</h1><p class="lead">${D.lead}</p>
    <div class="cta"><a class="btn solid" href="#journey">Follow the journey</a><a class="btn ghost" href="#ai">Jump to the AI part</a></div>
    <div class="stats">${D.stats.map(s => `<div><b>${s[0]}</b><span>${s[1]}</span></div>`).join("")}</div></div>
    <div class="a-path">${phases.map(p => `<a class="step c-${p.id}" href="#ph-${p.id}"><i>${p.n}</i><div><b>${p.name}</b><span>${p.tag}</span></div></a>`).join("")}</div></section>`;
  const phaseHead = (g, id) => { const p = ph(g); const label = g === "problem" ? "The problem" : `Phase ${p.n} · ${p.name}`;
    const title = g === "problem" ? "One person, many profiles" : p.value, body = g === "problem" ? "Admins want boundaries. The people doing the work live across them. Three moments show where that breaks." : p.body;
    return `<div class="a-phase-head wrap c-${g}" id="${id}"><div class="eyebrow" style="color:var(--c)">${label}</div><h2>${title}</h2><p class="lead">${body}</p></div>`; };
  const why = () => { const w = D.whyOrder; return `<div class="wrap c-p3"><aside class="why"><h3>${w.title}</h3><p>${w.text}</p><div class="why-pts">${w.points.map(x => `<div><b>${x[0]}</b><span>${x[1]}</span></div>`).join("")}</div></aside></div>`; };
  const pinned = b => `<section class="a-beat c-${b.group}" data-n="${b.n}" style="height:${Math.max(1, b.imgs.length) * 85 + 20}vh"><div class="wrap pin">
      <div>${U.beatText(b)}<div class="a-dots">${b.imgs.map((_, i) => `<i class="${i ? "" : "on"}"></i>`).join("")}</div></div>
      <div class="a-stage">${b.imgs.map((m, i) => `<div class="slot ${i ? "" : "on"}">${U.media(m)}</div>`).join("")}</div></div></section>`;
  const wide = b => {
    const demo = b.imgs.filter(m => m.demo), rest = b.imgs.filter(m => !m.demo);
    return `<section class="a-wide wrap c-${b.group}" data-w="${b.n}" ${b.n === 8 ? 'id="ai"' : ""}>${U.beatText(b)}
      ${b.findings ? U.findings(b) : ""}${b.ideas ? U.ideas(b) : ""}
      ${demo.length ? `<div style="max-width:1000px;margin:0 auto">${demo.map(m => U.media(m)).join("")}</div>` : ""}
      ${rest.length ? `<div class="${rest.length > 1 ? "a-grid2" : ""}" style="max-width:1100px;margin:24px auto 0">${rest.map(m => U.media(m)).join("")}</div>` : ""}
      ${b.challenges ? U.trust(b) : ""}${b.table ? U.table(b) : ""}${b.roles ? U.roles(b) : ""}</section>`; };
  const pinnedSet = [1, 4, 5, 7];
  const beat = n => (pinnedSet.includes(n) ? pinned : wide)(byN(n));
  const html = hero +
    `<section class="wrap sec"><div class="sec-head rv"><div class="eyebrow">Three phases, each earning the next</div><h2>Earn trust, then hand over control</h2></div><div class="cards c3">${phases.map(U.phaseCard).join("")}</div></section>
    <div class="a-pbar"><div class="pswitch-wrap">${U.pswitch()}</div></div>
    <div class="a-journey" id="journey">
    ${phaseHead("problem", "ph-problem")}${[1, 2, 3].map(beat).join("")}
    ${phaseHead("p1", "ph-p1")}${[4, 5].map(beat).join("")}
    ${phaseHead("p3", "ph-p3")}${why()}${[6, 7, 8, 9].map(beat).join("")}
    ${phaseHead("p2", "ph-p2")}${beat(10)}
    </div>
    <section class="wrap sec"><div class="sec-head rv"><div class="eyebrow">How each phase earns the next</div><h2>The chain that makes it work</h2></div><div class="cards c4">${D.connect.map(c => `<div class="card rv"><h3>${c.t}</h3><p>${c.d}</p></div>`).join("")}</div></section>
    <section class="wrap sec"><div class="sec-head rv"><div class="eyebrow">Outcomes</div><h2>What it changed</h2></div>
      <div class="a-metrics">${D.outcomes.metrics.map(m => `<div class="ph"><b>Metric placeholder</b><strong>${m.ph}</strong><span>${m.note}</span></div>`).join("")}</div>
      <ul class="a-ship">${D.outcomes.shipped.map(x => `<li>${x}</li>`).join("")}</ul></section>
    <section class="wrap sec"><div class="sec-head rv"><div class="eyebrow">My role</div><h2>Platform design lead</h2></div><div class="a-role"><p>${D.role}</p></div></section>`;
  U.mount("a2", html);

  const upd = () => {
    $$(".a-beat").forEach(sec => {
      const r = sec.getBoundingClientRect(), slots = $$(".slot", sec), n = slots.length;
      if (window.innerWidth <= 1000) { slots.forEach(s => s.classList.add("on")); return; }
      const prog = Math.min(.999, Math.max(0, -r.top / (r.height - innerHeight * .6 || 1) + .05));
      const idx = Math.min(n - 1, Math.floor(prog * n));
      slots.forEach((s, i) => s.classList.toggle("on", i === idx));
      $$(".a-dots i", sec).forEach((d, i) => d.classList.toggle("on", i === idx));
    });
  };
  addEventListener("scroll", upd, { passive: true }); addEventListener("resize", upd); upd();
})();
