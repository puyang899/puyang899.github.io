(function () {
  const ROLE_ICO = [
    '<svg viewBox="0 0 20 20"><rect x="3" y="4.5" width="14" height="12" rx="2.5"/><path d="M3 8.5h14M7 2.5v4M13 2.5v4"/></svg>',
    '<svg viewBox="0 0 20 20"><circle cx="7.5" cy="7" r="2.8"/><circle cx="14" cy="8" r="2.2"/><path d="M2.5 16c.6-3 2.6-4.5 5-4.5s4.4 1.5 5 4.5M13 11.6c2 0 3.8 1.2 4.4 3.6"/></svg>',
    '<svg viewBox="0 0 20 20"><path d="M10 2.8l2.2 4.6 5 .7-3.6 3.5.9 5-4.5-2.4-4.5 2.4.9-5L2.8 8.1l5-.7z"/></svg>'
  ];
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
    { p: [70, 455], l: [0, 46, "middle"] },
    { p: [165, 345], l: [-34, 5, "end"] },
    { p: [90, 235], l: [-30, 5, "end"] },
    { p: [190, 140], l: [0, -34, "middle"] },
    { p: [300, 215], l: [32, 5, "start"] },
    { p: [265, 335], l: [0, 46, "middle"] },
    { p: [350, 440], l: [0, 46, "middle"] },
    { p: [430, 320], l: [32, 5, "start"] },
    { p: [505, 205], l: [0, -34, "middle"] },
    { p: [545, 380], l: [0, 46, "middle"] }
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
    const LAB = {};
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
    return `<svg viewBox="0 0 600 540" aria-label="Ten-step journey path">
      <defs>
        <linearGradient id="hg" gradientUnits="userSpaceOnUse" x1="70" y1="0" x2="545" y2="0"><stop offset="0" stop-color="#6d7bff"/><stop offset=".55" stop-color="#2ec4b6"/><stop offset="1" stop-color="#ee4f9a"/></linearGradient>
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

  /* ---------- section builders ---------- */
  const hero = () => `
  <section class="wrap hero" id="overview">
    <div>
      <div class="eyebrow" style="margin-bottom:18px">${D.eyebrow}</div>
      <h1>${D.headline[0].replace("expert-dependent", "<span style=\"white-space:nowrap\">expert-dependent</span>")}<br><em>${D.headline[1]}</em></h1>
      <p class="lead">${D.lead}</p>
      <div class="cta"><a class="btn solid" href="#problem">Read the story</a><a class="btn ghost" href="#wt-vis">See the AI in action</a></div>
    </div>
    <div class="hero-viz${D.heroNetwork ? " hero-net" : ""}">${D.heroNetwork ? "" : heroSvg()}</div>
  </section>
  ${D.roleStrip ? `<div class="wrap"><dl class="v2-role glass rv">${D.roleStrip.map((x, i) => `<div class="rl-${i}" style="--i:${i}"><dt><i aria-hidden="true">${ROLE_ICO[i]}</i>${x[0]}</dt><dd>${i === 1 ? `<ul>${x[1].map(l => `<li>${l}</li>`).join("")}</ul>` : Array.isArray(x[1]) ? x[1].map((l, j) => j ? `<span>${l}</span>` : `<b>${l}</b>`).join("") : x[1].replace(/^([^.]+\.)/, "<b>$1</b>")}</dd></div>`).join("")}</dl></div>` : ""}`;

  const pillars = () => `
  <section class="sec wrap" id="value">
    <div class="sec-head rv"><div class="eyebrow">The phases</div>
      <h2>Three phases, each earning the next.</h2>
      <p class="lead">From experts running the setup, to admins running it themselves with an assistant, to one platform for every admin.</p></div>
    <div class="pillars">${D.pillars.filter(p => p.id !== "pro").map((p, i) => `
      <article class="pcard glass rv c-${p.id}" style="transition-delay:${i * .12}s">
        <div class="tag">Phase ${p.n} · ${p.tag}</div>${D.statusTags ? `<span class="v2-status s-${p.id}">${D.statusTags[p.id]}</span>` : ""}<h3>${p.name}</h3>
        <div class="val">${p.value}</div>
        <ul>${p.outcomes.map(o => `<li>${o}</li>`).join("")}</ul>
      </article>`).join("")}</div>
    ${D.whyOrder ? `<div class="why rv"><div><div class="eyebrow">Why this order</div><h3>${D.whyOrder.title}</h3><p>${D.whyOrder.text}</p></div><ol>${D.whyOrder.points.map(x => `<li><b>${x[0]}</b><span>${x[1]}</span></li>`).join("")}</ol></div>` : ""}
  </section>`;

  const acme = () => { const A = D.acmeV2; return `
  <section class="sec wrap" id="acme">
    <div class="ac-top">
      <div class="rv"><div class="eyebrow" style="color:var(--red)">The story</div><h2>${A.title}</h2><p class="lead">${A.lead}</p></div>
      <div class="ac-pers">${D.personas.map((p, i) => `
        <div class="ac-p rv${p.id === "bert" ? " wide" : ""}" style="transition-delay:${i * .1}s"><img src="${p.img}" alt="${p.name}"><div><small>${p.kind}</small><b>${p.name}</b><span>${p.role}</span></div></div>`).join("")}</div>
    </div>
  </section>`; };

  const takeaways = () => `
  <section class="sec wrap" id="cycle">
    <div class="sec-head rv"><div class="eyebrow">What I'm taking forward</div><h2>Three principles from three phases.</h2></div>
    <div class="pillars">${D.principles.map((p, i) => `
      <article class="pcard glass rv c-${["gov", "vis", "com"][i]}" style="transition-delay:${i * .12}s"><div class="tag">Principle ${p.n}</div><h3>${p.t}</h3><div class="val">${p.d}</div></article>`).join("")}</div>
    <div class="sec-head rv" style="margin-top:72px"><div class="eyebrow">My role</div><p class="lead" style="max-width:820px">${D.role}</p></div>
  </section>`;

  const closing = () => `
  <section class="wrap"><div class="closing rv">
    <div class="eyebrow" style="color:#fff;opacity:.85">Connected Enterprise</div>
    <h2 style="margin-top:14px">An AI-ready platform, built one phase at a time.</h2>
    <p>${D.closing}</p>
    <div class="cta"><a class="btn solid" href="#overview">Replay the journey</a></div></div>
    <footer class="footer site-copy"><p>Website design and content © 2026 Pu Yang</p></footer><div class="to-the-top"><a class="top-button" href="#overview" aria-label="Back to top"><svg width="53" height="20" viewBox="0 0 53 20" aria-hidden="true"><polygon points="43.886,16.221 42.697,17.687 26.5,4.731 10.303,17.688 9.114,16.221 26.5,2.312"/></svg></a></div></section>`;

  /* ---------- mount ---------- */
  GJ.mount = function (opts) {
    const V = GJ.v2;
    document.body.insertAdjacentHTML("afterbegin", `<div class="dots"></div>
    <header class="site-header site-header--c"><div class="sh-inner">
      <a class="sh-brand" href="../../index.html" aria-label="Pu Yang, home">pu yang<span class="sh-dot">.</span></a>
      <div class="sh-right"><nav class="sh-nav" aria-label="Main"><ul><li><a href="../../index.html" aria-current="page">Work</a></li><li><a href="../../about/">About</a></li></ul></nav><a class="sh-cta" href="mailto:depp899@gmail.com">Get in touch</a></div>
    </div></header>
    <main>${hero()}${V.problem()}${V.research()}${pillars()}${V.principles()}${acme()}<div id="story"></div>${V.impact()}${closing()}</main>`);
    V.init();

    {
      GJ.navInd = () => {};
    }
    if (opts.story) opts.story($("#story"));
    $$(".int-only").forEach(e => e.remove());

    if (D.heroNetwork && GJ.heroNet) GJ.heroNet($(".hero-viz"));
    else GJ.heroInit();

    // reveals
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .12 });
    $$(".rv").forEach(el => io.observe(el));

    // scroll-spy
    const links = $$("#nav a");
    const spy = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) links.forEach(a => a.classList.toggle("on", a.getAttribute("href") === "#" + ({ cycle: "acme", story: "acme" }[e.target.id] || e.target.id)));
      if (e.isIntersecting && GJ.navInd) GJ.navInd();
    }), { rootMargin: "-45% 0px -50% 0px" });
    ["overview", "problem", "research", "value", "principles", "acme", "story", "impact"].forEach(id => { const el = document.getElementById(id); if (el) spy.observe(el); });

    // step chips / roadmap items
    document.addEventListener("click", e => {
      const b = e.target.closest("[data-step]");
      if (b) { e.preventDefault(); GJ.goStep(+b.dataset.step); }
      // Lazy media above the video grows the page mid-scroll, so re-aim until it settles
      const w = e.target.closest('a[href^="#wt-"]'), t = w && document.querySelector(w.getAttribute("href"));
      if (t) {
        e.preventDefault(); history.replaceState(null, "", w.getAttribute("href"));
        let n = 0;
        const off = () => t.getBoundingClientRect().top - (parseFloat(getComputedStyle(t).scrollMarginTop) || 0);
        const aim = () => { if (n++ > 6 || Math.abs(off()) < 6) return; window.scrollBy({ top: off(), behavior: "smooth" }); setTimeout(aim, 700); };
        aim();
      }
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
        info.innerHTML = `<b>${s.n}. ${s.cap}</b> — ${s.value}<br>${needs.length ? `Relies on: ${needs.join(", ")}. ` : ""}${feeds.length ? `Feeds: ${feeds.join(", ")}.` : ""}${!needs.length && !feeds.length ? "Stands on its own, extending each release before it." : ""} <button class="chip" style="--c:var(--${s.pillar});margin-left:8px" data-step="${s.n}">Jump to scene →</button>`;
      } else info.textContent = "Select a step to trace its connections.";
      draw();
    }
    nodes.forEach(x => x.onclick = () => pick(+x.dataset.n));
    addEventListener("resize", draw); addEventListener("load", draw); setTimeout(draw, 300);
  };
})();

(()=>{const upd=()=>{const t=document.querySelector('.to-the-top');if(t)t.classList.toggle('on',scrollY>400)};addEventListener('scroll',upd,{passive:true});addEventListener('load',upd);
document.addEventListener('click',e=>{const a=e.target.closest('.top-button');if(!a)return;e.preventDefault();history.replaceState(null,'',location.pathname+location.search);scrollTo({top:0,behavior:'smooth'})});})();
/* In-page links: the story section above grows while it is scrolled past (images load, scenes pin),
   so a plain smooth jump stops short. Scroll, wait until it settles, and correct until the target is in place. */
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]');
  if (!a || a.classList.contains('top-button') || e.defaultPrevented) return;
  const id = a.getAttribute('href').slice(1), t = id && document.getElementById(id);
  if (!t) return;
  e.preventDefault();
  history.replaceState(null, '', '#' + id);
  const smooth = !matchMedia('(prefers-reduced-motion: reduce)').matches;
  let tries = 0, last = -1, still = 0;
  const off = () => parseFloat(getComputedStyle(t).scrollMarginTop) || 0;
  const go = b => scrollTo({ top: Math.max(0, t.getBoundingClientRect().top + scrollY - off()), behavior: b });
  go(smooth ? 'smooth' : 'instant');
  const tick = () => {
    if (Math.abs(scrollY - last) < 1) still++; else { still = 0; last = scrollY; }
    if (still < 6) return requestAnimationFrame(tick);
    const miss = () => Math.abs(t.getBoundingClientRect().top - off()) > 4;
    if (miss() && ++tries < 5) { still = 0; go('instant'); }
    if (tries < 5 && miss()) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
});
