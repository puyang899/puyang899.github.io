/* Connected Enterprise v2: new narrative sections (problem, research, principles, impact) and their native diagrams.
   Loaded after common-v2.js and before index-v2.js. */
(function () {
  const { D, PE, $, $$ } = GJ;
  const R = D.researchV2, I = D.impact;
  const PCOL = { gov: "Phase 1", vis: "Phase 2", com: "Phase 3" };
  /* Before / after, modelled on the Phase 0 Figma frame: three profiles with split storage vs one unified profile */
  const A = n => `assets/apps/${n}.png`;
  const icon = (n, x, y, i = 0) => `<image class="pm-ic" style="--i:${i}" href="${A(n)}" x="${x}" y="${y}" width="30" height="30"/>`;
  const pill = (y, w, t) => `<rect class="pm-pill" x="16" y="${y - 15}" width="${w}" height="30" rx="6"/><circle class="pm-dot" cx="30" cy="${y}" r="7"/><text class="pm-pt" x="44" y="${y + 3.6}">${t}</text>`;
  const dash = (x1, x2, y) => `<path class="pm-dash" d="M${x1} ${y}H${x2}"/><circle class="pm-pulse" cx="${x1}" cy="${y}" r="2.6" style="--d:${x2 - x1}px"/>`;
  const heads = (p, s) => `<text class="pm-h" x="16" y="34">Select a profile</text><text class="pm-h" x="${p}" y="34">Products</text><text class="pm-h" x="${s}" y="34">Storage</text>`;
  const st = (cx, cy, i = 0) => `<image class="pm-sto" style="--i:${i}" href="${A("storage")}" x="${cx - 15}" y="${cy - 15}" width="30" height="30"/>`;
  const cross = y => `<g class="pm-xg"><path class="pm-sep" d="M330 ${y - 14}V${y + 14}"/><path class="pm-x" d="M321 ${y - 6}L339 ${y + 6}M321 ${y + 6}L339 ${y - 6}"/></g>`;
  const defs = id => `<defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5b8cff"/><stop offset="1" stop-color="#b46bff"/></linearGradient></defs>`;
  const rows = [[82, "Acme Creative", ["cc", "express"]], [154, "Acme Marketing", ["lion", "adobe"]], [226, "Acme Legal", ["acrobat"]]];
  const before = `<svg class="pm-b" viewBox="0 0 370 270" aria-hidden="true">${defs("pmgB")}<rect class="pm-panel" width="168" height="270" rx="20"/>${heads(196, 304)}
    ${rows.map(([y, t, ps], r) => `<g class="pm-r" style="--i:${r}">${pill(y, 124, t)}${dash(146, 186, y)}${ps.map((n, i) => icon(n, 196 + i * 38, y - 15, i)).join("")}${dash(272, 310, y)}${st(330, y)}</g>`).join("")}
    ${cross(118)}${cross(190)}</svg>`;
  const after = `<svg class="pm-a" viewBox="0 0 470 270" aria-hidden="true">${defs("pmgA")}<rect class="pm-panel" width="168" height="270" rx="20"/>${heads(196, 352)}
    <g class="pm-r pm-u">${pill(82, 144, "Acme Creative (Unified)")}</g>${dash(166, 188, 82)}
    ${["cc", "express", "acrobat"].map((n, i) => icon(n, 196 + i * 38, 67, i)).join("")}${["adobe", "lion"].map((n, i) => icon(n, 196 + i * 38, 106, i + 3)).join("")}
    ${dash(312, 340, 82)}<rect class="pm-box" x="346" y="50" width="118" height="64" rx="8"/>${[370, 405, 440].map((x, i) => st(x, 82, i)).join("")}</svg>`;
  const pmap = () => `
  <figure class="v2-pmap pm-v1 rv" role="img" aria-label="Before: Bert picks between three Acme profiles, Creative, Marketing and Legal. Each has its own products and its own storage, and storage is not shared. After: one unified Acme Creative profile reaches all five products and all storage in one place.">
    <div class="pm-bert"><img src="${PE.bert.img}" alt=""><span><b>Bert</b>Creative · End user</span></div>
    <div class="pm-col"><div class="pm-k">Before</div>${before}</div>
    <div class="pm-mid" aria-hidden="true"><svg viewBox="0 0 120 60"><path d="M6 50C34 14 78 8 106 26"/><path d="M92 14l16 13-20 5"/></svg></div>
    <div class="pm-col"><div class="pm-k">After</div>${after}</div>
  </figure>`;

  const problem = () => `
  <section class="sec wrap" id="problem">
    <div class="sec-head rv"><div class="eyebrow" style="color:var(--pro)">The problem</div><h2>${D.problem.statement}</h2><p class="lead">${D.problem.lead}</p></div>
    ${pmap()}
    <div class="v2-pains">${D.problem.pains.map((p, i) => `<article class="glass rv" style="transition-delay:${i * .1}s"><b>${p[0]}</b><p>${p[1]}</p></article>`).join("")}</div>
    <p class="v2-hard rv">${D.problem.hard.replace("Why it's hard:", "<b>Why it's hard:</b>")}</p>
  </section>`;

  const research = () => `
  <section class="sec wrap" id="research">
    <div class="sec-head rv"><div class="eyebrow" style="color:var(--pro)">Research</div><h2>Admins wanted it. They also feared it.</h2><p class="lead">${R.lead}</p></div>
    <dl class="v2-method rv">${R.method.map(m => `<div${m[0] === "Limitation" ? ' class="lim"' : ""}><dt>${m[0]}</dt><dd>${m[1]}</dd></div>`).join("")}</dl>
    <div class="v2-uc">${R.useCases.map((u, i) => `<article class="glass rv" style="transition-delay:${i * .1}s"><small>Use case ${i + 1}</small><b>${u[0]}</b><p>${u[1]}</p></article>`).join("")}</div>
    <h3 class="v2-sub rv">What we heard, and what we designed</h3>
    <div class="v2-find">${R.findings.map((f, i) => `<article class="glass rv" style="transition-delay:${(i % 3) * .1}s">
      <div class="ff-t"><b>${f.t}</b><span class="ff-ph">${f.ph}</span></div>
      <q${f.alt ? ' class="para"' : ""}>${f.q}</q>
      <div class="ff-d"><small>Design response</small>${f.d}</div></article>`).join("")}</div>
    <p class="v2-qnote rv">Quotes are from enterprise admins in concept testing. Some are paraphrased from the research summary.</p>
    <div class="v2-valid rv"><small>Validated with customers</small><div>${R.validated.map(v => `<em>${v}</em>`).join("")}</div></div>
  </section>`;

  const principles = () => `
  <section class="sec wrap" id="principles">
    <div class="sec-head rv"><div class="eyebrow">Design principles</div><h2>Five rules that carried through every phase.</h2><p class="lead">They came straight out of the research, and every phase was reviewed against them.</p></div>
    <div class="v2-pr">${D.designPrinciples.map((p, i) => `<article class="glass rv" style="transition-delay:${i * .08}s"><i>${i + 1}</i><b>${p.t}</b><p>${p.d}</p><div class="pr-ph">${p.ph.map(x => `<span class="c-${x}">${PCOL[x]}</span>`).join("")}</div></article>`).join("")}</div>
  </section>`;

  const logo = l => l[0][0] === "@"
    ? `<li class="lg-word" title="${l[1]}">${l[0].slice(1)}</li>`
    : `<li style="--s:${l[2]}"><img src="assets/logos/${l[0]}.svg" alt="${l[1]}" loading="lazy"></li>`;

  const impact = () => `
  <section class="sec wrap" id="impact">
    <div class="sec-head rv"><div class="eyebrow" style="color:var(--gov)">Impact</div><h2>Phase 1 is live, and it's working.</h2><p class="lead">${I.lead}</p></div>
    <div class="v2-stats">${I.stats.map((s, i) => `<div class="rv" style="transition-delay:${i * .1}s"><b class="v2-num" data-to="${s[0]}" data-suf="${s[1]}">0${s[1]}</b><span>${s[2]}</span></div>`).join("")}</div>
    <div class="v2-logos rv"><small>Enterprise customers in the pilot</small><ul>${I.logos.map(logo).join("")}</ul></div>
    <h3 class="v2-sub rv">How we measure success</h3>
    <div class="v2-kpi rv" role="table" aria-label="Key metrics, targets and results so far">
      <div class="kp-h" role="row"><span role="columnheader">Metric</span><span role="columnheader">Target</span><span role="columnheader">So far</span></div>
      ${I.kpis.map(k => `<div class="kp-r" role="row"><b role="cell">${k.k}</b><span role="cell">${k.target}</span><span role="cell" class="kp-now"><i style="--l:${k.lvl}"></i>${k.now}</span></div>`).join("")}
    </div>
    <p class="v2-next rv">${I.next}</p>
  </section>`;

  function init() {
    const fmt = n => n.toLocaleString("en-US");
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      io.unobserve(e.target);
      const el = e.target, to = +el.dataset.to, suf = el.dataset.suf;
      if (reduce) { el.textContent = fmt(to) + suf; return; }
      const t0 = performance.now(), dur = 1400;
      const step = t => { const k = Math.min(1, (t - t0) / dur), v = Math.round(to * (1 - Math.pow(1 - k, 3))); el.textContent = fmt(v) + suf; if (k < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    }), { threshold: .6 });
    $$(".v2-num").forEach(el => io.observe(el));
  }

  GJ.v2 = { problem, research, principles, impact, init };
})();
