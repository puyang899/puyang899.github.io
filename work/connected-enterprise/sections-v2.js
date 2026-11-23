/* Connected Enterprise v2: new narrative sections (problem, research, principles, impact) and their native diagrams.
   Loaded after common-v2.js and before index-v2.js. */
(function () {
  const { D, PE, $, $$ } = GJ;
  const R = D.researchV2, I = D.impact;
  const PCOL = { gov: "Phase 1", vis: "Phase 2", com: "Phase 3" };
  /* Before / after, modelled on the Phase 0 Figma frame: three profiles with split storage vs one unified profile */
  const A = n => `assets/apps/${n}.png`;
  const icon = (n, x, y, i = 0) => `<image class="pm-ic" style="--i:${i}" href="${A(n)}" x="${x}" y="${y}" width="30" height="30"/>`;
  const pill = (y, w, t) => `<rect class="pm-pill" x="16" y="${y - 15}" width="${w}" height="30" rx="6"/><image class="pm-face" href="${PE.bert.img}" x="21" y="${y - 9}" width="18" height="18" preserveAspectRatio="xMidYMid slice"/><circle class="pm-ring" cx="30" cy="${y}" r="9"/><text class="pm-pt" x="44" y="${y + 3.6}">${t}</text>`;
  const dash = (x1, x2, y) => `<path class="pm-dash" d="M${x1} ${y}H${x2}"/><circle class="pm-pulse" cx="${x1}" cy="${y}" r="2.6" style="--d:${x2 - x1}px"/>`;
  const heads = (p, s) => `<text class="pm-h" x="16" y="34">Select a profile</text><text class="pm-h" x="${p}" y="34">Products</text><text class="pm-h" x="${s}" y="34">Storage</text>`;
  const st = (cx, cy, i = 0) => `<image class="pm-sto" style="--i:${i}" href="${A("storage")}" x="${cx - 15}" y="${cy - 15}" width="30" height="30"/>`;
  const cross = (y, i = 0) => `<g class="pm-xg" style="--i:${i}"><path class="pm-sep" d="M330 ${y - 14}V${y + 14}"/><path class="pm-x" d="M321 ${y - 6}L339 ${y + 6}M321 ${y + 6}L339 ${y - 6}"/></g>`;
  const defs = id => `<defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5b8cff"/><stop offset="1" stop-color="#b46bff"/></linearGradient></defs>`;
  const rows = [[82, "Acme Creative", ["cc", "express"]], [154, "Acme Marketing", ["lion", "adobe"]], [226, "Acme Legal", ["acrobat"]]];
  const before = `<svg class="pm-b" viewBox="0 0 370 270" aria-hidden="true">${defs("pmgB")}<rect class="pm-panel" width="168" height="270" rx="20"/>${heads(196, 304)}
    ${rows.map(([y, t, ps], r) => `<g class="pm-r" style="--i:${r}">${pill(y, 124, t)}${dash(146, 186, y)}${ps.map((n, i) => icon(n, 196 + i * 38, y - 15, i)).join("")}${dash(272, 310, y)}${st(330, y)}</g>`).join("")}
    ${cross(118)}${cross(190, 1)}</svg>`;
  const after = `<svg class="pm-a" viewBox="0 0 470 270" aria-hidden="true">${defs("pmgA")}<rect class="pm-panel" width="168" height="270" rx="20"/>${heads(196, 352)}
    <g class="pm-r pm-u">${pill(82, 144, "Acme Creative (Unified)")}</g>${dash(166, 188, 82)}
    ${["cc", "express", "acrobat"].map((n, i) => icon(n, 196 + i * 38, 67, i)).join("")}${["adobe", "lion"].map((n, i) => icon(n, 196 + i * 38, 106, i + 3)).join("")}
    ${dash(312, 340, 82)}<rect class="pm-box" x="346" y="50" width="118" height="64" rx="8"/>${[370, 405, 440].map((x, i) => st(x, 82, i)).join("")}</svg>`;
  const pmap = () => `
  <figure class="v2-pmap pm-v1 rv" role="img" aria-label="Before: Bert, a creative, picks between three Acme profiles, Creative, Marketing and Legal. Each has its own products and its own storage, and storage is not shared. After: one unified Acme Creative profile reaches all five products and all storage in one place.">
    <div class="pm-col"><div class="pm-k">Before</div>${before}</div>
    <div class="pm-mid" aria-hidden="true"><svg viewBox="0 0 120 60"><path d="M6 50C34 14 78 8 106 26"/><path d="M92 14l16 13-20 5"/></svg></div>
    <div class="pm-col"><div class="pm-k">After</div>${after}</div>
  </figure>`;

  const PAIN_ICO = [
    '<svg viewBox="0 0 24 24"><path d="M4 8h13l-3.5-3.5M20 16H7l3.5 3.5"/></svg>',
    '<svg viewBox="0 0 24 24"><ellipse cx="9" cy="6" rx="5" ry="2"/><path d="M4 6v5c0 1.1 2.2 2 5 2M14 6v2"/><ellipse cx="16" cy="13" rx="5" ry="2"/><path d="M11 13v5c0 1.1 2.2 2 5 2s5-.9 5-2v-5"/></svg>',
    '<svg viewBox="0 0 24 24"><path d="M3 17l6-6 4 4 8-8M15 7h6v6"/></svg>'
  ];
  const problem = () => `
  <section class="sec wrap" id="problem">
    <div class="sec-head rv"><div class="eyebrow" style="color:var(--red)">The problem</div><h2 class="prob-h">${D.problem.statement.replace(". ", ".<br>")}</h2><p class="lead">${D.problem.lead}</p></div>
    <div class="v2-pains">${D.problem.pains.map((p, i) => `<article class="glass rv" style="transition-delay:${i * .1}s"><i class="v2-pi" aria-hidden="true">${PAIN_ICO[i] || ""}</i><b>${p[0]}</b><p>${p[1]}</p></article>`).join("")}</div>
    <p class="v2-pm-intro rv">${D.problem.mapIntro}</p>
    ${pmap()}
  </section>`;

  const logo = l => l[0][0] === "@"
    ? `<li class="lg-word" title="${l[1]}">${l[0].slice(1)}</li>`
    : `<li style="--s:${l[2]}"><img src="assets/logos/${l[0]}.svg" alt="${l[1]}" loading="lazy"></li>`;

  const PR_ICO = {
    user: '<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/></svg>',
    shield: '<svg viewBox="0 0 24 24"><path d="M12 3 4.5 6v5.5c0 4.6 3.2 8.4 7.5 9.5 4.3-1.1 7.5-4.9 7.5-9.5V6z"/><path d="m8.8 12 2.2 2.2 4.2-4.4"/></svg>',
    ai: '<svg viewBox="0 0 24 24"><path d="M11 3.5 12.8 9l5.7 1.8-5.7 1.8L11 18.2l-1.8-5.6L3.5 10.8 9.2 9z"/><path d="M18.5 15.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z"/></svg>',
    undo: '<svg viewBox="0 0 24 24"><path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/></svg>'
  };
  const RI = {
    loved: '<svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg>',
    feared: '<svg viewBox="0 0 24 24"><path d="M12 4 2.8 19.5h18.4z"/><path d="M12 10v4.5M12 17.2v.1"/></svg>'
  };
  const quote = (f, i, k) => `<article class="rq ${f.who ? "rq-big glass" : ""} rv" style="transition-delay:${i * .1}s">
      <q${f.alt ? ' class="para"' : ""}>${f.q}</q>
      ${f.who ? `<div class="rq-who"><img src="assets/${f.who[0]}.jpg" alt=""><span><b>${f.who[1]}</b>${f.who[2]} · persona</span></div>` : ""}</article>`;
  const col = (k, title, sub) => `<div class="rq-col rq-${k}">
      <div class="rq-h rv"><i>${RI[k]}</i><div><b>${title}</b><small>${sub}</small></div></div>
      ${R[k].map((f, i) => quote(f, i, k)).join("")}</div>`;
  const research = () => `
  <section class="sec wrap" id="research">
    <div class="sec-head rv"><div class="eyebrow" style="color:var(--red)">Research</div><h2>Admins wanted the outcome, not the risk.</h2><p class="lead">${R.lead}</p></div>
    <div class="v2-cust glass rv">
      <div class="wh-meta"><small class="wh-h">Who we talked to</small><dl>${R.meta.map(m => `<div><dt>${m[0]}</dt><dd>${m[1]}</dd></div>`).join("")}</dl></div>
      <ul class="wh-logos">${R.customers.map(logo).join("")}</ul>
    </div>
    <div class="v2-rq">${col("loved", "What they loved", "Relief for end users, control for admins")}${col("feared", "What worried them", "Losing a way back, and losing access")}</div>
    <p class="v2-qnote rv">Quotes are from enterprise admins in concept testing; italic ones are paraphrased from the research summary. Photos are illustrative personas.</p>
  </section>`;

  const principles = () => `
  <section class="sec wrap" id="principles">
    <div class="sec-head rv"><div class="eyebrow">Design principles</div><h2>Four principles behind every decision.</h2><p class="lead">They came straight out of the research, and the AI follows the same rules as the people.</p></div>
    <div class="v2-pr">${D.designPrinciples.map((p, i) => `<article class="glass rv${p.ai ? " pr-ai" : ""}" style="--c:var(--${p.c});transition-delay:${i * .08}s"><div class="pr-top"><i>${PR_ICO[p.ic]}</i>${p.ai ? '<span class="pr-tag">AI</span>' : `<span class="pr-n">0${i + 1}</span>`}</div><b>${p.t}</b><p>${p.d}</p></article>`).join("")}</div>
  </section>`;

  const IM_ICO = {"org": "<path d=\"M4 20V8l6-4 6 4v12M16 20V11h4v9M2 20h20M8 10h4M8 14h4\"/>", "globe": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18\"/>", "clock": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 7v5l3 2\"/>"};
  const IM_SUP = [["org", "enterprise customers in the pilot", "Global brands across tech, health and finance"], ["globe", "users at one global enterprise", "Across 21 groups, one rollout"], ["clock", "users unified in two days", "A single staged rollout, no downtime"]];
  const ico = k => `<svg viewBox="0 0 24 24" aria-hidden="true">${IM_ICO[k]}</svg>`;
  const impact = () => { const [hero, ...sup] = I.stats; return `
  <section class="sec wrap" id="impact">
    <div class="sec-head rv"><div class="eyebrow" style="color:var(--gov)">Impact</div><h2 class="im-h2">Real customers, real results.</h2><p class="lead">${I.lead}</p></div>
    <div class="im-top">
      <div class="im-hero glass rv">
        <div class="im-h-copy"><span class="im-k">Unified so far</span><b class="v2-num" data-to="${hero[0]}" data-suf="${hero[1]}">0${hero[1]}</b><p>users now sign in once and work with <strong>one profile</strong> instead of one per org.</p></div>
        <div class="im-dots" aria-hidden="true">${Array.from({ length: 100 }, (_, i) => `<i style="--d:${(i % 10 + Math.floor(i / 10)) * 45}ms"></i>`).join("")}</div>
        <small class="im-leg"><i></i>Each dot is about 20 users</small>
      </div>
      <div class="im-sup">${sup.map((s, i) => `<div class="im-card glass rv" style="--k:${i};transition-delay:${.1 + i * .1}s"><i class="im-ic">${ico(IM_SUP[i][0])}</i><div><b class="v2-num" data-to="${s[0]}" data-suf="${s[1]}">0${s[1]}</b><span>${IM_SUP[i][1]}</span><small>${IM_SUP[i][2]}</small></div></div>`).join("")}</div>
    </div>
    <div class="im-sc-head rv"><h3 class="v2-sub">How we measure success</h3><span class="im-key">All ${I.kpis.length} pilot targets met.</span></div>
    <div class="im-sc" role="list" aria-label="Success metrics">${I.kpis.map((k, i) => `<article class="rv${k.st === "Met" ? "" : " sc-wip"}" role="listitem" style="--i:${i};transition-delay:${i * .07}s">
      <small class="sc-k">${k.k}</small><b>${k.big.replace("<", `<small class="sc-pre">&lt;</small>`)}${k.unit ? `<small>${k.unit}</small>` : ""}</b><span>${k.label}</span><p class="sc-t"><i>Target</i>${k.target}</p></article>`).join("")}</div>
    <div class="v2-logos im-logos rv"><small>Enterprise customers in the pilot</small><ul>${I.logos.map(logo).join("")}</ul></div>
    <div class="im-next rv"><span class="im-k">What's next</span>${I.next.map(n => `<div><i>\u2192</i><b>${n[0]}</b><span>${n[1]}</span></div>`).join("")}</div>
  </section>`; };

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
    $$(".v2-num").forEach(el => { if (!el.closest(".im-top")) io.observe(el); });
    /* Impact: dots and counters replay on a loop while on screen */
    const top = $(".im-top");
    if (top) {
      const nums = $$(".v2-num", top), set = (el, v) => el.textContent = fmt(v) + el.dataset.suf;
      const count = (el, delay, dur) => { const to = +el.dataset.to; setTimeout(() => { const t0 = performance.now(); const step = t => { if (!top.classList.contains("on")) return; const k = Math.min(1, (t - t0) / dur); set(el, Math.round(to * (1 - Math.pow(1 - k, 3)))); if (k < 1) requestAnimationFrame(step); }; requestAnimationFrame(step); }, delay); };
      if (reduce) { top.classList.add("on"); nums.forEach(el => set(el, +el.dataset.to)); }
      else {
        let timer = 0, vis = false;
        const play = () => { nums.forEach(el => set(el, 0)); top.classList.remove("off"); void top.offsetWidth; top.classList.add("on");
          nums.forEach((el, i) => count(el, i ? 500 + i * 450 : 0, i ? 1200 : 2000)); timer = setTimeout(out, 8000); };
        const out = () => { top.classList.add("off"); timer = setTimeout(() => { top.classList.remove("on"); timer = setTimeout(() => vis ? play() : (timer = 0), 1100); }, 500); };
        new IntersectionObserver(([e]) => { vis = e.isIntersecting; if (vis && !timer) play(); }, { threshold: .35 }).observe(top);
      }
    }
    const fig = $(".v2-pmap");
    if (fig) {
      const centre = () => {
        const col = fig.querySelector(".pm-col"), wide = getComputedStyle(fig).gridTemplateColumns.split(" ").length > 1;
        fig.style.setProperty("--sx", wide ? `${Math.round(fig.clientWidth / 2 - (col.offsetLeft + col.offsetWidth / 2))}px` : "0px");
      };
      centre(); addEventListener("resize", centre);
      /* Play Before, slide to Before + After, hold, then fade and replay while on screen */
      let timer = 0, vis = false;
      const play = () => { fig.classList.remove("pm-out", "play"); void fig.offsetWidth; fig.classList.add("play"); if (!reduce) timer = setTimeout(out, 9800); };
      const out = () => { fig.classList.add("pm-out"); timer = setTimeout(() => vis ? play() : (fig.classList.remove("pm-out", "play"), timer = 0), 700); };
      new IntersectionObserver(([e]) => {
        vis = e.isIntersecting;
        if (vis && !timer) play();
      }, { threshold: .35 }).observe(fig);
    }
  }

  GJ.v2 = { problem, research, principles, impact, init };
})();
