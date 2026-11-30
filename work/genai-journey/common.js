(function () {
  const D = window.DATA;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const P = Object.fromEntries(D.pillars.map(p => [p.id, p]));
  const PE = Object.fromEntries(D.personas.map(p => [p.id, p]));
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const esc = s => s;

  const GJ = window.GJ = {
    D, P, PE, clamp, $, $$,
    goStep(n) { const el = $("#story"); if (el) el.scrollIntoView(); },
    onScroll(fn) {
      let t = false;
      const run = () => { t = false; fn(); };
      const h = () => { if (!t) { t = true; requestAnimationFrame(run); } };
      addEventListener("scroll", h, { passive: true });
      addEventListener("resize", h);
      run();
    },
    progress(el) {
      const r = el.getBoundingClientRect();
      return clamp(-r.top / (r.height - innerHeight));
    },
    pill(s) {
      const c = { now: "now", beta: "beta", h1: "h1", h2: "h2" }[s.status] || "";
      return `<span class="pill ${c}">${s.when}</span>` + (s.tbd ? `<span class="pill tbd int-only">Experience TBD</span>` : "");
    },
    avatars(s) {
      return `<div class="avs">${s.who.map(w => `<span><img src="${PE[w].img}" alt="">${PE[w].name} · ${PE[w].role}</span>`).join("")}</div>`;
    },
    copy(s) {
      return `<div class="sx c-${s.pillar}">
        <div class="sx-eyebrow"><span class="sx-num">${s.n}</span>${P[s.pillar].name}</div>
        <h3>${s.title}</h3>
        <div class="sx-meta"><span class="pill cap" style="--c:var(--${s.pillar})">${s.cap}</span>${s.tbd ? `<span class="pill tbd int-only">Experience TBD</span>` : ""}</div>
        <p class="line">${s.line}</p>
        <p class="story">${s.story}</p>
        <div class="value"><small>Value</small>${s.value}</div>
        <div class="intl int-only"><b>Design moment:</b> ${s.moment}${s.depends ? `<br><b>Depends on:</b> ${s.depends}` : ""}</div>
      </div>`;
    },
    device(s, id) {
      return `<div class="device c-${s.pillar}" style="--c:var(--${s.pillar})">
        <div class="bar"><i></i><i></i><i></i><em>${s.cap}</em></div>
        <div class="shots" ${id ? `id="${id}"` : ""}>${s.imgs.map((u, i) => `<img src="${u}" alt="${s.cap} screenshot ${i + 1}" class="${i ? "" : "on"}">`).join("")}</div>
      </div>`;
    },
    // cycle through a step's screenshots on a timer-free basis: caller sets index
    storyHead(t, sub) {
      return `<div class="wrap story-intro"><div class="sec-head rv"><div class="eyebrow">The journey</div><h2>${t}</h2><p class="lead">${sub}</p></div></div>`;
    },
    css(txt) { const st = document.createElement("style"); st.textContent = txt; document.head.appendChild(st); },
    showShot(root, i) {
      const sh = root.classList.contains("shots") ? root : $(".shots", root) || root;
      $$("img", sh).forEach((im, k) => im.classList.toggle("on", k === i));
    }
  };

  /* ---------- hero svg ---------- */
  // Left → right journey; labels sit off the curve.
  // l = label placement [dx, dy, anchor]
  const HERO = [
    { p: [70, 430], l: [0, 46, "middle"] },
    { p: [175, 310], l: [40, 5, "start"] },
    { p: [105, 180], l: [14, -34, "end"] },
    { p: [250, 105], l: [0, -34, "middle"] },
    { p: [345, 225], l: [40, 5, "start"] },
    { p: [335, 355], l: [-40, 5, "end"] },
    { p: [450, 435], l: [0, 46, "middle"] },
    { p: [515, 235], l: [0, -34, "middle"] }
  ];
  function heroPath(pts, t = .5) {
    // Catmull-Rom → cubic Bézier for a smooth curve through every node
    let d = `M${pts[0]}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2, k = t / 3;
      const c1 = [p1[0] + (p2[0] - p0[0]) * k, p1[1] + (p2[1] - p0[1]) * k];
      const c2 = [p2[0] - (p3[0] - p1[0]) * k, p2[1] - (p3[1] - p1[1]) * k];
      d += ` C${c1.map(v => v.toFixed(1))} ${c2.map(v => v.toFixed(1))} ${p2}`;
    }
    return d;
  }
  function heroSvg() {
    const d = heroPath(HERO.map(h => h.p), .55);
    const LAB = { 3: "Access", 4: "Usage", 5: "Insights", 6: "Costs" };
    const nodes = D.steps.map((s, i) => {
      const { p, l } = HERO[i];
      return `<g class="hn" data-n="${s.n}" tabindex="0" role="button" aria-label="Step ${s.n}: ${s.title}" transform="translate(${p})" style="--c:var(--${s.pillar})">
      <g class="hn-in">
        <circle class="hn-halo" r="27" style="animation-delay:${i * .35}s"/>
        <circle class="hn-ring" r="18"/>
        <circle class="hn-core" r="18"/>
        <text class="hn-num" text-anchor="middle" dy="5">${s.n}</text>
      </g>
      <text class="hn-lab" x="${l[0]}" y="${l[1]}" text-anchor="${l[2]}">${LAB[s.n] || s.short}</text></g>`;
    }).join("");
    return `<svg viewBox="0 0 600 540" aria-label="Eight-step journey path">
      <defs>
        <linearGradient id="hg" gradientUnits="userSpaceOnUse" x1="70" y1="0" x2="515" y2="0"><stop offset="0" stop-color="#6d7bff"/><stop offset=".55" stop-color="#2ec4b6"/><stop offset="1" stop-color="#ee4f9a"/></linearGradient>
        <filter id="hglow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
        <radialGradient id="hcg"><stop offset="0" stop-color="#fff"/><stop offset=".35" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
      </defs>
      <g>
        <path d="${d}" class="h-track"/>
        <path d="${d}" id="hpath" class="h-line"/>
        <path d="${d}" class="h-flow"/>
        <path d="${d}" class="h-hi" filter="url(#hglow)"/>
        <path d="${d}" class="h-tail"/>
        <g class="h-comet"><circle r="14" fill="url(#hcg)"/><circle r="4.5" fill="#fff"/></g>
        ${nodes}
      </g></svg><div class="h-tip" id="htip" role="tooltip"></div>`;
  }

  GJ.css(`
  .hero-viz path{fill:none;stroke-linecap:round;stroke-linejoin:round}
  .h-track{stroke:rgba(255,255,255,.03);stroke-width:10;opacity:0}
  .hero-viz.ready .h-track{animation:hfade 1.2s ease var(--ld,0s) forwards}
  @keyframes hfade{to{opacity:1}}
  .h-line{stroke:url(#hg);stroke-width:2;opacity:.5;stroke-dasharray:var(--L);stroke-dashoffset:var(--L);transition:opacity .4s}
  .hero-viz.ready .h-line{animation:hdraw 1.9s cubic-bezier(.45,.05,.25,1) var(--ld,0s) forwards}
  @keyframes hdraw{from{stroke-dashoffset:var(--L)}to{stroke-dashoffset:0}}
  .h-flow{stroke:#fff;stroke-width:1.6;stroke-dasharray:1 13;opacity:0;animation:hflow 1.6s linear infinite;transition:opacity .8s calc(var(--ld,0s) + 1.6s)}
  .hero-viz.ready .h-flow{opacity:.15}
  @keyframes hflow{to{stroke-dashoffset:-14}}
  .h-hi{stroke:url(#hg);stroke-width:6;stroke-dasharray:var(--L);stroke-dashoffset:var(--hl,var(--L));opacity:0;transition:stroke-dashoffset .7s var(--ease),opacity .35s}
  .hero-viz.hovering .h-hi{opacity:1}
  .hero-viz.hovering .h-line{opacity:.2}
  .h-tail{stroke:#fff;stroke-width:2.5;opacity:.25;filter:blur(1.2px)}
  .h-comet,.h-tail{transition:opacity .4s}
  .hero-viz:not(.settled) .h-comet,.hero-viz:not(.settled) .h-tail,.hero-viz.hovering .h-comet,.hero-viz.hovering .h-tail{opacity:0}
  .hn{cursor:pointer;outline:none;transition:opacity .35s}
  .hn-in{transform-box:fill-box;transform-origin:center;opacity:0;transform:scale(.3);transition:transform .7s cubic-bezier(.34,1.56,.64,1),opacity .4s;transition-delay:var(--d,0s)}
  .hero-viz.ready .hn-in{opacity:1;transform:scale(1)}
  .hero-viz.settled .hn-in{transition-delay:0s}
  .hn-halo{fill:var(--c);opacity:.22;animation:pulse 3s ease-in-out infinite;transform-box:fill-box;transform-origin:center}
  .hn-ring{fill:none;stroke:var(--c);stroke-width:2;opacity:0;transform-box:fill-box;transform-origin:center}
  .hn.hit .hn-ring{animation:hburst .9s ease-out}
  @keyframes hburst{from{opacity:.9;transform:scale(1)}to{opacity:0;transform:scale(2.3)}}
  .hn-core{fill:#0c0c0f;stroke:var(--c);stroke-width:2.5;transition:fill .3s,stroke-width .3s}
  .hn.hit .hn-core{fill:color-mix(in srgb,var(--c) 35%,#0c0c0f)}
  .hn-num{fill:#fff;font-weight:800;font-size:15px;transition:fill .3s;pointer-events:none}
  .hn-lab{fill:#a3a3ad;font-size:13px;font-weight:600;opacity:0;transition:fill .3s,opacity .5s;transition-delay:var(--d,0s);paint-order:stroke;stroke:#0a0a0c;stroke-width:5px;stroke-linejoin:round}
  .hero-viz.ready .hn-lab{opacity:1}
  .hero-viz.settled .hn-lab{transition-delay:0s}
  .hn:hover .hn-in,.hn:focus-visible .hn-in,.hn.on .hn-in{transform:scale(1.22)}
  .hn.on .hn-core,.hn:focus-visible .hn-core{fill:var(--c);stroke-width:0}
  .hn.on .hn-num,.hn:focus-visible .hn-num{fill:#0a0a0c}
  .hn.on .hn-lab,.hn:focus-visible .hn-lab,.hn.past .hn-lab{fill:#fff}
  .hn.on .hn-halo{opacity:.4;animation-duration:1.4s}
  .hn.on .hn-ring{animation:hburst 1.2s ease-out infinite}
  .hero-viz.hovering .hn:not(.on):not(.past){opacity:.35}
  .h-tip{position:absolute;left:0;top:0;transform:translate(-50%,calc(-100% - 8px)) scale(.94);opacity:0;pointer-events:none;background:rgba(22,22,27,.92);backdrop-filter:blur(10px);border:1px solid color-mix(in srgb,var(--c,#fff) 45%,transparent);border-radius:12px;padding:10px 14px;min-width:180px;max-width:240px;box-shadow:0 18px 40px -12px rgba(0,0,0,.8),0 0 30px -10px var(--c,transparent);transition:opacity .25s,transform .35s var(--ease);z-index:3}
  .h-tip.on{opacity:1;transform:translate(-50%,calc(-100% - 14px)) scale(1)}
  .h-tip small{display:block;color:var(--c);font-weight:800;font-size:11px;letter-spacing:.12em;text-transform:uppercase}
  .h-tip b{display:block;font-size:15px;margin:3px 0 4px;color:#fff;line-height:1.3}
  .h-tip span{font-size:12px;color:var(--muted)}
  body.paused .hero-viz *{animation-play-state:paused!important}
  @media(prefers-reduced-motion:reduce){.hero-viz .h-line{animation:none;stroke-dashoffset:0}.hero-viz .h-track{animation:none;opacity:1}.h-flow,.hn-halo,.hn.on .hn-ring{animation:none}.h-comet,.h-tail{display:none}}
  `);

  GJ.heroInit = function () {
    const viz = $(".hero-viz"), svg = viz && $("svg", viz);
    if (!svg) return;
    const path = $("#hpath", svg), tail = $(".h-tail", svg), comet = $(".h-comet", svg), tip = $("#htip", viz);
    const nodes = $$(".hn", svg), L = path.getTotalLength(), TAIL = 80;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    // arc length at each node
    const lens = HERO.map(({ p }) => { let best = 0, bd = 1e9; for (let s = 0; s <= L; s += 1.5) { const q = path.getPointAtLength(s), dd = (q.x - p[0]) ** 2 + (q.y - p[1]) ** 2; if (dd < bd) { bd = dd; best = s; } } return best; });
    viz.style.setProperty("--L", L);
    tail.style.strokeDasharray = `${TAIL} ${L + TAIL}`;
    // intro: dots appear one by one, then the line draws through them
    const STAG = .2, lineDelay = reduce ? 0 : .2 + STAG * nodes.length + .25;
    nodes.forEach((g, i) => g.style.setProperty("--d", `${reduce ? 0 : (.2 + STAG * i).toFixed(2)}s`));
    viz.style.setProperty("--ld", `${lineDelay}s`);

    // start the intro, then settle
    const start = () => { viz.classList.add("ready"); setTimeout(() => viz.classList.add("settled"), reduce ? 0 : (lineDelay + 2) * 1000); };
    requestAnimationFrame(() => requestAnimationFrame(start));

    // hover / focus: highlight the journey up to this step + tooltip
    const show = g => {
      const i = nodes.indexOf(g), s = D.steps[i];
      viz.classList.add("hovering");
      viz.style.setProperty("--hl", L - lens[i]);
      nodes.forEach((x, k) => { x.classList.toggle("on", k === i); x.classList.toggle("past", k < i); });
      const vr = viz.getBoundingClientRect(), r = $(".hn-core", g).getBoundingClientRect(), top = Math.min(r.top - 8, $(".hn-lab", g).getBoundingClientRect().top);
      tip.style.setProperty("--c", `var(--${s.pillar})`);
      tip.innerHTML = `<small>${P[s.pillar].name}</small><b>${s.title}</b>`;
      tip.style.left = `${r.left + r.width / 2 - vr.left}px`; tip.style.top = `${top - vr.top}px`;
      tip.classList.add("on");
    };
    const hide = () => { viz.classList.remove("hovering"); viz.style.removeProperty("--hl"); nodes.forEach(x => x.classList.remove("on", "past")); tip.classList.remove("on"); };
    nodes.forEach(g => {
      g.addEventListener("mouseenter", () => show(g)); g.addEventListener("mouseleave", hide);
      g.addEventListener("focus", () => show(g)); g.addEventListener("blur", hide);
      g.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); GJ.goStep(+g.dataset.n); } });
    });
    if (reduce) return;


    // comet travels the path and pings each node as it passes
    let pos = 0, last = 0, visible = true;
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(viz);
    const speed = L / 8; // px per second
    const tick = now => {
      const dt = Math.min(.05, (now - (last || now)) / 1000); last = now;
      if (visible && viz.classList.contains("settled") && !document.body.classList.contains("paused")) {
        const prev = pos; pos += speed * dt;
        if (pos > L + 260) pos = 0; // brief rest at the finish before looping
        lens.forEach((l, i) => { if (prev < l && pos >= l) { const g = nodes[i]; g.classList.remove("hit"); void g.getBoundingClientRect(); g.classList.add("hit"); setTimeout(() => g.classList.remove("hit"), 900); } });
        const at = Math.min(pos, L), q = path.getPointAtLength(at), fade = pos > L ? Math.max(0, 1 - (pos - L) / 120) : Math.min(1, pos / 40);
        comet.setAttribute("transform", `translate(${q.x.toFixed(1)} ${q.y.toFixed(1)})`);
        comet.style.opacity = viz.classList.contains("hovering") ? 0 : fade;
        tail.style.strokeDashoffset = TAIL - at;
        tail.style.opacity = viz.classList.contains("hovering") ? 0 : .45 * fade;
      }
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  const ROLE_ICO = [
    '<svg viewBox="0 0 20 20"><rect x="3" y="4.5" width="14" height="12" rx="2.5"/><path d="M3 8.5h14M7 2.5v4M13 2.5v4"/></svg>',
    '<svg viewBox="0 0 20 20"><circle cx="7.5" cy="7" r="2.8"/><circle cx="14" cy="8" r="2.2"/><path d="M2.5 16c.6-3 2.6-4.5 5-4.5s4.4 1.5 5 4.5M13 11.6c2 0 3.8 1.2 4.4 3.6"/></svg>',
    '<svg viewBox="0 0 20 20"><path d="M10 2.8l2.2 4.6 5 .7-3.6 3.5.9 5-4.5-2.4-4.5 2.4.9-5L2.8 8.1l5-.7z"/></svg>'
  ];
  const ROLE_STRIP = [
    ["Project info", ["20XX - Present", "Adobe Design", "Location TBD"]],
    ["Teammates", ["# Product Managers", "# Engineers", "UX Research partner", "Legal and security partners"]],
    ["My role", "Design lead for the GenAI adoption and governance journey. I owned the admin and end-user experience across governance, visibility and compliance, working closely with product, engineering and research."]
  ];
  /* ---------- section builders ---------- */
  const hero = () => `
  <section class="wrap hero" id="overview">
    <div>
      <div class="eyebrow" style="margin-bottom:18px">GenAI Adoption &amp; Governance Journey</div>
      <h1>Say yes to GenAI.<br><em>Stay in control.</em></h1>
      <p class="lead">One end-to-end story for how an enterprise governs, sees and proves its GenAI use across Adobe products, told through Dana, the IT admin rolling it out to creative teams.</p>
      <div class="cta"><a class="btn solid" href="#acme">Follow the journey</a><a class="btn ghost" href="#impact">Hear from customers</a></div>
    </div>
    <div class="hero-viz">${heroSvg()}</div>
  </section>
  ${ROLE_STRIP ? `<div class="wrap"><dl class="v2-role glass rv">${ROLE_STRIP.map((x, i) => `<div class="rl-${i}" style="--i:${i}"><dt><i aria-hidden="true">${ROLE_ICO[i]}</i>${x[0]}</dt><dd>${i === 1 ? `<ul>${x[1].map(l => `<li>${l}</li>`).join("")}</ul>` : Array.isArray(x[1]) ? x[1].map((l, j) => j ? `<span>${l}</span>` : `<b>${l}</b>`).join("") : x[1].replace(/^([^.]+\.)/, "<b>$1</b>")}</dd></div>`).join("")}</dl></div>` : ""}`;

  const pillars = () => `
  <section class="sec wrap" id="value">
    <div class="sec-head rv"><div class="eyebrow">The value</div>
      <h2>Enterprise-ready controls for GenAI adoption.</h2>
      <p class="lead">Three pillars take GenAI from a pilot to something IT, finance and legal can all say yes to.</p></div>
    <div class="pillars">${D.pillars.map((p, i) => `
      <article class="pcard glass rv c-${p.id}" style="transition-delay:${i * .12}s">
        <div class="tag">${p.tag}</div><h3>${p.name}</h3>
        <div class="val">${p.value}</div>
        <ul>${p.outcomes.map(o => `<li>${o}</li>`).join("")}</ul>
      </article>`).join("")}</div>
  </section>`;

  const VOICES = {
    lead: { co: "Global advertising holding company", img: "q-agency1", ctx: "Individual quota overrides", q: "That\u2019s really good behavior. We can control group level consumption behavior through those groups. And then when we identify individuals, we can scope them individually." },
    more: [
      { co: "Global advertising holding company", img: "q-agency1", p: "vis", ctx: "Quota management", q: "I love it. If we were able to see in one of the tabs the breakdown of consume, percentage, total, like all of that right in the tab like that, that\u2019s great." },
      { co: "Global marketing group", img: "q-agency2", p: "gov", ctx: "Group-level quota", q: "That will definitely be preferred for us." },
      { co: "Global food and beverage company", img: "q-brand", p: "gov", ctx: "Shared group quota", q: "If they are all consuming at the same level, that\u2019s a thumbs up. That\u2019s good." },
      { co: "Global agency network", img: "q-agency3", p: "vis", ctx: "Usage visualization", q: "Visualizing it\u2019s good. I\u2019m totally, totally in favor of visualizing it." },
      { co: "Global marketing group", img: "q-agency2", p: "vis", ctx: "End-user account menu", q: "I really like the breakdown." }
    ]
  };
  const qCap = v => `<figcaption><img src="assets/${v.img}.jpg" alt="" loading="lazy"><b>${v.co}</b></figcaption>`;
  const KPIS = [
    { k: "Customer validation", big: "4", unit: "companies", label: "global enterprises validated the concepts", st: "Result", t: "3 agency groups, 1 consumer brand" },
    { k: "Access requests", big: "<1", unit: "day", label: "from model request to admin decision", st: "Goal", t: "Once access requests ship" },
    { k: "Quota self-serve", big: "100%", unit: "", label: "of quotas set self-serve, no Adobe ticket", st: "Goal", t: "Once quota management ships" },
    { k: "Provenance", big: "100%", unit: "", label: "of generated assets traceable to prompt and model", st: "Goal", t: "Audit-ready for Legal" }
  ];
  const impact = () => `<section class="sec wrap" id="impact">
      <div class="sec-head rv"><div class="eyebrow">Impact</div><h2>How we measure success.</h2>
        <p class="lead">Early validation with enterprise customers, plus the outcomes we track as each capability ships.</p></div>
      <div class="gv-sc" role="list" aria-label="Success metrics">${KPIS.map((k, i) => `<article class="rv" role="listitem" style="--i:${i};transition-delay:${i * .07}s">
        <small class="sc-k">${k.k}</small><b>${k.big.replace("<", `<small class="sc-pre">&lt;</small>`)}${k.unit ? `<small>${k.unit}</small>` : ""}</b><span>${k.label}</span><p class="sc-t"><i>${k.st}</i>${k.t}</p></article>`).join("")}</div>
      <div class="gv-q-head rv"><h3>What customers say</h3>
        <p>We walked enterprise admins at four global agency groups and consumer brands through the quota and usage concepts. Here is how they reacted.</p></div>
      <figure class="gv-lead glass rv"><small class="gv-t">${VOICES.lead.ctx}</small><blockquote>\u201c${VOICES.lead.q}\u201d</blockquote>${qCap(VOICES.lead)}</figure>
      <div class="gv-grid">${VOICES.more.map((v, i) => `<figure class="gv-q c-${v.p} rv" style="transition-delay:${i * .07}s"><small class="gv-t">${v.ctx}</small><blockquote>\u201c${v.q}\u201d</blockquote>${qCap(v)}</figure>`).join("")}</div>
      <p class="gv-note rv">Customer names withheld. Photos are illustrative.</p>
    </section>`;

  const acme = () => `
  <section class="sec wrap" id="acme">
    <div class="acme">
      <div class="rv"><div class="eyebrow">The story</div><h2 style="margin:14px 0 18px">Meet Acme Corporation.</h2>
        <p class="lead">A fictional enterprise rolling out GenAI to its creative teams. Dana's job is to say yes quickly, without losing control.</p>
        <div class="acme-facts"><div><b>50,000</b><span>employees</span></div><div><b>5,000</b><span>creatives getting GenAI</span></div></div></div>
      <div class="pers">${D.personas.map((p, i) => `
        <div class="persona glass rv" style="transition-delay:${i * .12}s" data-id="${p.id}"><img src="${p.img}" alt="${p.name}"><div><small>${p.kind}</small><b>${p.name}</b><div class="role">${p.role}</div></div><p>${p.desc}</p></div>`).join("")}</div>
    </div>
    <div class="q2">
      <div class="quote glass rv"><img src="${PE.marcus.img}" alt=""><div><q>“What will this cost, and who is spending it?”</q><small>Marcus · CIO</small></div></div>
      <div class="quote glass rv" style="transition-delay:.12s"><img src="${PE.theo.img}" alt=""><div><q>“Can we prove where our AI-generated content came from?”</q><small>Theo · Legal counsel</small></div></div>
      <div class="q-foot rv" style="transition-delay:.24s">Dana has no single place to answer these questions today. <b style="color:#fff">The journey that follows gives Acme one.</b></div>
    </div>
  </section>`;

  const EDGES = [[3, 1, "approved requests update access"], [4, 2, "quota needs usage data"], [4, 5, "Insights read usage reports"], [4, 6, "user-level builds on usage reports"], [2, 6, "cost center builds on quota"], [2, 7, "APIs automate quotas"], [3, 2, "an approval may need a quota"]];
  const POS = { 1: [0, "gov"], 4: [0, "vis"], 8: [0, "com"], 2: [1, "gov"], 3: [1, "gov"], 5: [2, "vis"], 6: [1, "vis"], 7: [2, "gov"] };

  const connect = () => `
  <section class="sec wrap" id="connect">
    <div class="sec-head rv"><div class="eyebrow">How the features connect</div><h2>One story, built on shared foundations.</h2>
      <p class="lead">Usage reporting is the hub. Select any step to see what it feeds and what it relies on.</p></div>
    <div class="cn-wrap rv"><svg class="cn-svg" id="cnsvg"></svg>
      <div class="cn">
        <div></div>${D.cols.map(c => `<div class="rm-h"><b>${c.name}</b></div>`).join("")}
        ${D.pillars.map(p => `<div class="rm-lane c-${p.id}">${p.name}</div>` + [0, 1, 2].map(c => `<div class="cn-cell">${D.steps.filter(s => POS[s.n][0] === c && POS[s.n][1] === p.id).map(s => `
          <button class="cn-node c-${p.id} ${s.hub ? "hub" : ""}" data-n="${s.n}"><em>${s.n}</em><div><b>${s.cap}</b></div></button>`).join("")}</div>`).join("")).join("")}
      </div></div>
    <div class="cn-info glass rv" id="cninfo">Select a step to trace its connections.</div>
    <table class="cn-table int-only"><thead><tr><th>Capability</th><th>Depends on</th><th>Feeds</th></tr></thead>
      <tbody>${D.connect.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table>
  </section>`;

  const cycle = () => {
    const pts = [[200, 70, "Set controls", 1], [330, 200, "Set budgets", 2], [200, 330, "Approve requests", 3], [70, 200, "See usage & content", 4]];
    return `<section class="sec wrap" id="cycle">
    <div class="cycle">
      <div class="ring rv"><svg viewBox="0 0 400 400">
        <defs><linearGradient id="rg" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="#6d7bff"/><stop offset=".5" stop-color="#2ec4b6"/><stop offset="1" stop-color="#ee4f9a"/></linearGradient></defs>
        <circle cx="200" cy="200" r="130" fill="none" stroke="url(#rg)" stroke-width="3" stroke-dasharray="4 8" class="flow"/>
        <g class="orbit"><circle cx="200" cy="70" r="7" fill="#fff"/></g>
        ${pts.map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="20" fill="#0c0c0f" stroke="url(#rg)" stroke-width="2.5"/><text x="${p[0]}" y="${p[1] + 5}" text-anchor="middle" style="font-size:15px">${p[3]}</text>`).join("")}
        <text x="200" y="40" text-anchor="middle">Set controls</text>        <text x="358" y="236" text-anchor="middle" style="font-size:14px">Set</text><text x="358" y="254" text-anchor="middle" style="font-size:14px">budgets</text>
        <text x="200" y="378" text-anchor="middle" style="dominant-baseline:hanging">Approve requests</text>
        <text x="42" y="236" text-anchor="middle" style="font-size:14px">See usage</text><text x="42" y="254" text-anchor="middle" style="font-size:14px">&amp; content</text>
        <image href="${PE.dana.img}" x="172" y="118" width="56" height="56" preserveAspectRatio="xMidYMid meet"/><text x="200" y="206" text-anchor="middle" style="font-size:20px;font-weight:800">Governance</text><text x="200" y="232" text-anchor="middle" style="font-size:20px;font-weight:800">is a cycle</text></svg></div>
      <div class="rv"><div class="eyebrow">Closing the loop</div><h2 style="margin:14px 0 14px">Not a one-time setup.</h2>
        <p class="lead">Usage data and content logs show Dana what is really happening. She uses them to adjust controls, budgets and approvals, and the cycle begins again with better information.</p>
        <div class="outs">
          <div class="glass c-vis" style="--c:var(--vis)"><img src="${PE.marcus.img}" alt="">The CIO gets an answer by department.</div>
          <div class="glass c-com" style="--c:var(--com)"><img src="${PE.theo.img}" alt="">Legal gets an answer by asset.</div>
          <div class="glass c-gov" style="--c:var(--gov)"><img src="${PE.maya.img}" alt="">Creatives keep working.</div></div></div>
    </div></section>`;
  };

  const closing = () => `
  <section class="wrap"><div class="closing rv">
    <div class="eyebrow" style="color:#fff;opacity:.85">Governance, Visibility &amp; Compliance</div>
    <h2 style="margin-top:14px">GenAI adoption IT can say yes to.</h2>
    <p>Fine-grain control, clear visibility and provable provenance, in one admin story.</p>
    <div class="cta"><a class="btn solid" href="#overview">Replay the journey</a><a class="btn ghost" href="#impact" style="border-color:#fff">What customers say</a></div></div>
    <div class="int-only wrap" style="padding:0 0 40px"><div class="eyebrow" style="margin-bottom:12px">Open questions (internal)</div>
      <ul style="color:var(--muted);display:grid;gap:8px;padding-left:20px">${D.open.map(o => `<li>${o}</li>`).join("")}</ul></div>
    <footer class="footer site-copy"><p>Website design and content © 2026 Pu Yang</p></footer><div class="to-the-top"><a class="top-button" href="#overview" aria-label="Back to top"><svg width="53" height="20" viewBox="0 0 53 20" aria-hidden="true"><polygon points="43.886,16.221 42.697,17.687 26.5,4.731 10.303,17.688 9.114,16.221 26.5,2.312"/></svg></a></div></section>`;

  /* ---------- mount ---------- */
  GJ.mount = function (opts) {
    document.body.insertAdjacentHTML("afterbegin", `<div class="dots"></div>
    <header class="site-header site-header--c"><div class="sh-inner">
      <a class="sh-brand" href="../../index.html" aria-label="Pu Yang, home">pu yang<span class="sh-dot">.</span></a>
      <div class="sh-right"><nav class="sh-nav" aria-label="Main"><ul><li><a href="../../index.html" aria-current="page">Work</a></li><li><a href="../../about/">About</a></li></ul></nav><a class="sh-cta" href="mailto:depp899@gmail.com">Get in touch</a></div>
    </div></header>
    <main>${hero()}${pillars()}${acme()}<div id="story"></div>${cycle()}${impact()}${closing()}</main>`);

    {
      GJ.navInd = () => {};
    }
    if (opts.story) opts.story($("#story"));
    $$(".int-only").forEach(e => e.remove());

    GJ.heroInit();

    // reveals
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .12 });
    $$(".rv").forEach(el => io.observe(el));

    // scroll-spy
    const links = $$("#nav a");
    const spy = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) links.forEach(a => a.classList.toggle("on", a.getAttribute("href") === "#" + ({ cycle: "acme", story: "acme" }[e.target.id] || e.target.id)));
      if (e.isIntersecting && GJ.navInd) GJ.navInd();
    }), { rootMargin: "-45% 0px -50% 0px" });
    ["overview", "value", "impact", "acme", "story", "connect", "cycle"].forEach(id => { const el = document.getElementById(id); if (el) spy.observe(el); });

    // step chips / roadmap items
    document.addEventListener("click", e => {
      const b = e.target.closest("[data-step]");
      if (b) GJ.goStep(+b.dataset.step);
      const h = e.target.closest(".hn");
      if (h) GJ.goStep(+h.dataset.n);
    });

    addEventListener("keydown", e => {
      if (!GJ.cur || !["ArrowRight", "ArrowLeft"].includes(e.key)) return;
      const r = $("#story").getBoundingClientRect();
      if (r.top > innerHeight * .5 || r.bottom < innerHeight * .5) return;
      GJ.goStep(clamp(GJ.cur() + (e.key === "ArrowRight" ? 1 : -1), 1, D.steps.length));
    });

    // connect diagram
    const svg = $("#cnsvg"), nodes = $$(".cn-node"), info = $("#cninfo");
    if (!svg) return;
    const nodeOf = n => nodes.find(x => +x.dataset.n === n);
    let sel = null;
    function draw() {
      const wr = $(".cn-wrap").getBoundingClientRect();
      if (!wr.width) return;
      svg.setAttribute("viewBox", `0 0 ${wr.width} ${wr.height}`);
      svg.innerHTML = `<defs><marker id="ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#fff" stroke="none"/></marker></defs>` +
        EDGES.map(([a, b], i) => {
          const A = nodeOf(a).getBoundingClientRect(), B = nodeOf(b).getBoundingClientRect();
          const ax = A.left - wr.left, ay = A.top - wr.top, bx = B.left - wr.left, by = B.top - wr.top;
          let d;
          if (Math.abs(bx - ax) > 30) {
            const r = bx > ax, x1 = r ? ax + A.width : ax, x2 = r ? bx : bx + B.width, y1 = ay + A.height / 2, y2 = by + B.height / 2, m = (x1 + x2) / 2;
            d = `M${x1} ${y1} C${m} ${y1} ${m} ${y2} ${x2} ${y2}`;
          } else {
            const dn = by > ay, x = ax + A.width * .5 + (dn ? 18 : -18), y1 = dn ? ay + A.height : ay, y2 = dn ? by : by + B.height;
            d = `M${x} ${y1} C${x} ${(y1 + y2) / 2} ${x} ${(y1 + y2) / 2} ${x} ${y2}`;
          }
          const on = sel && (a === sel || b === sel), dim = sel && !on;
          return `<path d="${d}" class="${on ? "hl" : ""} ${dim ? "dim" : ""}" ${on ? 'marker-end="url(#ar)"' : ""}/>`;
        }).join("");
    }
    function pick(n) {
      sel = sel === n ? null : n;
      const rel = new Set(sel ? [sel] : []);
      if (sel) EDGES.forEach(([a, b]) => { if (a === sel) rel.add(b); if (b === sel) rel.add(a); });
      nodes.forEach(x => { x.classList.toggle("on", +x.dataset.n === sel); x.classList.toggle("dim", !!sel && !rel.has(+x.dataset.n)); });
      if (sel) {
        const s = D.steps[sel - 1];
        const feeds = EDGES.filter(e => e[0] === sel).map(e => `Step ${e[1]} (${e[2]})`), needs = EDGES.filter(e => e[1] === sel).map(e => `Step ${e[0]} (${e[2]})`);
        info.innerHTML = `<b>${s.n}. ${s.cap}</b>: ${s.value}<br>${needs.length ? `Relies on: ${needs.join(", ")}. ` : ""}${feeds.length ? `Feeds: ${feeds.join(", ")}.` : ""}${!needs.length && !feeds.length ? "Stands on its own, extending each release before it." : ""} <button class="chip" style="--c:var(--${s.pillar});margin-left:8px" data-step="${s.n}">Jump to scene →</button>`;
      } else info.textContent = "Select a step to trace its connections.";
      draw();
    }
    nodes.forEach(x => x.onclick = () => pick(+x.dataset.n));
    addEventListener("resize", draw); addEventListener("load", draw); setTimeout(draw, 300);
  };
})();
(()=>{const upd=()=>{const t=document.querySelector('.to-the-top');if(t)t.classList.toggle('on',scrollY>400)};addEventListener('scroll',upd,{passive:true});addEventListener('load',upd);
document.addEventListener('click',e=>{const a=e.target.closest('.top-button');if(!a)return;e.preventDefault();history.replaceState(null,'',location.pathname+location.search);scrollTo({top:0,behavior:'smooth'})});})();
