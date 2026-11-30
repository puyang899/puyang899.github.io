/* Shared helpers for the three Connected Enterprise options. Content lives in data.js. */
(function () {
  const D = window.CE, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const PE = Object.fromEntries(D.personas.map(p => [p.id, p]));
  const PH = Object.fromEntries(D.phases.map(p => [p.id, p]));
  const grpName = Object.assign({ problem: "The problem" }, ...D.phases.map(p => ({ [p.id]: "Phase " + p.n + " · " + p.name })));
  const grpCls = g => "c-" + g;
  const state = { persona: "bert" };

  /* ---------- diagrams ---------- */
  const dgm = {
    boundaries: () => `<svg class="dgm" viewBox="0 0 760 330" role="img" aria-label="Admins manage orgs, products and storage separately, but users work across them">
      <g font-size="13" fill="#a3a3ad" font-weight="700" letter-spacing="1.5"><text x="30" y="26">ORGS</text><text x="250" y="26">PRODUCTS</text><text x="440" y="26">STORAGE</text><text x="610" y="26">USERS</text></g>
      ${[0, 1, 2].map(i => { const y = 50 + i * 90; return `
        <rect x="20" y="${y}" width="150" height="56" rx="12" fill="#1a1b22" stroke="rgba(255,255,255,.25)"/><text x="95" y="${y + 33}" text-anchor="middle" fill="#fff" font-size="16" font-weight="700">Org ${i + 1}</text>
        <path d="M170 ${y + 28}H245" stroke="rgba(255,255,255,.25)" stroke-width="2"/>
        ${[0, 1].map(k => `<rect x="${250 + k * 54}" y="${y + 8}" width="42" height="42" rx="10" fill="${["#6d7bff", "#ee4f9a", "#2ec4b6"][(i + k) % 3]}" opacity=".85"/>`).join("")}
        <path d="M356 ${y + 28}H430" stroke="rgba(255,255,255,.25)" stroke-width="2"/>
        <rect x="435" y="${y + 8}" width="110" height="42" rx="10" fill="#1a1b22" stroke="rgba(255,255,255,.25)"/><text x="490" y="${y + 34}" text-anchor="middle" fill="#a3a3ad" font-size="14">Storage</text>`; }).join("")}
      <g>${[[610, 70], [650, 70], [630, 160], [670, 160], [610, 250], [650, 250], [690, 250]].map(([x, y]) => `<circle cx="${x}" cy="${y + 8}" r="16" fill="#2a2c36" stroke="rgba(255,255,255,.35)"/>`).join("")}</g>
      <path d="M560 78C610 78 600 168 640 168M560 168C610 168 590 258 640 258M560 258C600 258 600 78 640 78" stroke="#ff3b2f" stroke-width="2" stroke-dasharray="5 6" fill="none" opacity=".9"/>
      <rect x="150" y="300" width="460" height="1" fill="none"/>
      <text x="380" y="322" text-anchor="middle" fill="#ff7a70" font-size="14" font-weight="700">Admins want separation. Users work across it.</text>
    </svg>`,
    unify: () => `<svg class="dgm" viewBox="0 0 760 300" role="img" aria-label="Two admin consoles become one unified console">
      <rect x="20" y="40" width="250" height="90" rx="16" fill="#1a1b22" stroke="rgba(255,255,255,.28)"/><text x="145" y="80" text-anchor="middle" fill="#fff" font-size="18" font-weight="700">Admin Console</text><text x="145" y="106" text-anchor="middle" fill="#a3a3ad" font-size="14">org level</text>
      <rect x="20" y="160" width="250" height="90" rx="16" fill="#1a1b22" stroke="rgba(255,255,255,.28)"/><text x="145" y="200" text-anchor="middle" fill="#fff" font-size="18" font-weight="700">Global Admin Console</text><text x="145" y="226" text-anchor="middle" fill="#a3a3ad" font-size="14">hierarchy level</text>
      <path d="M285 85C340 85 330 150 380 150M285 205C340 205 330 150 380 150" stroke="#2ec4b6" stroke-width="2.5" fill="none"/><path d="M372 142l12 8-12 8" stroke="#2ec4b6" stroke-width="2.5" fill="none"/>
      <rect x="400" y="30" width="340" height="230" rx="22" fill="color-mix(in srgb,#2ec4b6 12%,#0c0c10)" stroke="#2ec4b6" stroke-width="1.5"/>
      <text x="570" y="75" text-anchor="middle" fill="#fff" font-size="22" font-weight="800">Unified Admin Console</text>
      ${["Global admin", "System admin", "Product admin", "Storage admin"].map((t, i) => `<rect x="${425 + (i % 2) * 150}" y="${110 + Math.floor(i / 2) * 56}" width="140" height="42" rx="21" fill="rgba(255,255,255,.07)" stroke="rgba(255,255,255,.25)"/><text x="${495 + (i % 2) * 150}" y="${136 + Math.floor(i / 2) * 56}" text-anchor="middle" fill="#fff" font-size="14" font-weight="600">${t}</text>`).join("")}
      <text x="570" y="240" text-anchor="middle" fill="#a3a3ad" font-size="14">one shell, a view per role</text>
    </svg>`,
    trust: () => { const n = ["Intent", "Preview", "Consent", "Execute", "Review"], pts = n.map((_, i) => { const a = -Math.PI / 2 + i * 2 * Math.PI / 5; return [380 + 150 * Math.cos(a), 150 + 110 * Math.sin(a)]; });
      return `<svg class="dgm" viewBox="0 0 760 310" role="img" aria-label="Trust loop: intent, preview, consent, execute, review and undo">
      <ellipse cx="380" cy="150" rx="150" ry="110" fill="none" stroke="rgba(255,255,255,.18)" stroke-width="2" stroke-dasharray="4 8"/>
      ${pts.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${i === 2 ? 36 : 30}" fill="${i === 2 ? "#ee4f9a" : "#14141a"}" stroke="${i === 2 ? "#fff" : "#ee4f9a"}" stroke-width="2"/><text x="${x}" y="${y + 5}" text-anchor="middle" fill="#fff" font-size="${i === 2 ? 14 : 13}" font-weight="700">${n[i]}</text>`).join("")}
      <text x="380" y="146" text-anchor="middle" fill="#fff" font-size="16" font-weight="800">AI proposes.</text><text x="380" y="168" text-anchor="middle" fill="#fff" font-size="16" font-weight="800">People decide.</text>
      <text x="${pts[2][0] + 6}" y="${pts[2][1] + 56}" text-anchor="middle" fill="#ff8ec2" font-size="13" font-weight="700">the human gate</text>
      <text x="${pts[4][0] - 6}" y="${pts[4][1] + 52}" text-anchor="middle" fill="#a3a3ad" font-size="13">reversible</text>
    </svg>`; }
  };

  dgm.stages = () => { const st = [["1", "Pre-analysis", "Who has multiple profiles, what is unsupported, what will change", 1], ["2", "Connected Enterprise on", "Org relationship set. No users changed yet", 1], ["3", "Test mode", "A small test list is unified first", 1], ["4", "Batches", "Roll out in groups", 0], ["5", "All eligible users", "The point of no return", 0]];
    return `<svg class="dgm" viewBox="0 0 760 250" role="img" aria-label="Five-step staged enablement model">
      <path d="M40 92H720" stroke="rgba(255,255,255,.18)" stroke-width="2"/>
      ${st.map((s, i) => { const x = 76 + i * 152; return `<circle cx="${x}" cy="92" r="26" fill="${s[3] ? "#1a1c3a" : "#2a1224"}" stroke="${s[3] ? "#6d7bff" : "#ee4f9a"}" stroke-width="2"/><text x="${x}" y="99" text-anchor="middle" fill="#fff" font-size="20" font-weight="800">${s[0]}</text>
        <text x="${x}" y="146" text-anchor="middle" fill="#fff" font-size="14" font-weight="700">${s[1]}</text>${s[2].match(/.{1,24}(\s|$)/g).map((l, k) => `<text x="${x}" y="${168 + k * 16}" text-anchor="middle" fill="#a3a3ad" font-size="11.5">${l.trim()}</text>`).join("")}`; }).join("")}
      <text x="228" y="40" text-anchor="middle" fill="#8c97ff" font-size="12" font-weight="800" letter-spacing="1.5">REVERSIBLE</text>
      <text x="608" y="40" text-anchor="middle" fill="#ff8ec2" font-size="12" font-weight="800" letter-spacing="1.5">NOT REVERSIBLE</text>
      <path d="M380 54V130" stroke="#fff" stroke-width="1.5" stroke-dasharray="3 5" opacity=".0"/>
    </svg>`; };

  /* ---------- building blocks ---------- */
  const media = (m, clsPre) => {
    if (m.src) return `<figure class="media"><div class="shot"><img src="${m.src}" alt="${m.cap || ""}" loading="lazy"></div>${m.cap ? `<figcaption>${m.cap}</figcaption>` : ""}</figure>`;
    if (m.video) return `<figure class="media"><div class="shot"><video src="${m.video}" controls muted loop playsinline ${m.poster ? `poster="${m.poster}"` : ""}></video></div>${m.cap ? `<figcaption>${m.cap}</figcaption>` : ""}</figure>`;
    if (m.diagram) return `<figure class="media"><div class="shot" style="padding:24px;background:#0d0d11">${dgm[m.diagram]()}</div>${m.cap ? `<figcaption>${m.cap}</figcaption>` : ""}</figure>`;
    if (m.demo) return `<figure class="media"><div class="demo-host"></div>${m.cap ? `<figcaption style="text-align:center">${m.cap}</figcaption>` : ""}</figure>`;
    return `<figure class="media"><div class="ph"><div class="rec"></div><b>Placeholder${/recording/i.test(m.ph) ? " · screen recording" : ""}</b><strong>${m.ph}</strong><span>${m.note || ""}</span></div></figure>`;
  };
  const tag = b => `<div class="beat-tag"><span class="beat-n">${String(b.n).padStart(2, "0")}</span><span class="pill">${grpName[b.group]}</span></div>`;
  const lens = (b, id = state.persona) => { const p = PE[id]; return `<div class="lens" data-lens="${b.n}"><small><img src="${p.img}" alt="">Through ${p.name}'s eyes</small><p>${b.persona[id]}</p></div>`; };
  const beatText = (b, withLens = true) => `<div class="beat ${grpCls(b.group)}">${tag(b)}<h3>${b.title}</h3><p class="line">${b.line}</p><p class="story">${b.story}</p>
    ${(b.quotes || (b.quote ? [b.quote] : [])).map(q => `<div class="quote">\u201c${q.text}\u201d<small>${q.by}</small></div>`).join("")}
    <p class="value">${b.value}</p>${b.status ? `<p class="status">${b.status}</p>` : ""}${withLens ? lens(b) : ""}</div>`;
  const pswitch = () => `<div class="pswitch" role="tablist" aria-label="Choose a persona lens">${D.personas.map(p => `<button role="tab" data-p="${p.id}" class="${p.id === state.persona ? "on" : ""}" aria-selected="${p.id === state.persona}"><img src="${p.img}" alt="">${p.name}<small>${p.role}</small></button>`).join("")}</div>`;
  const findings = b => `<div class="ideas f4">${b.findings.map(x => `<div class="idea"><b>${x.t}</b><p>${x.d}</p></div>`).join("")}</div>`;
  const table = b => `<div class="rtable">${b.table.map(r => `<div><span>${r[0]}</span><b>${r[1]}</b></div>`).join("")}</div>`;
  const roles = b => `<div class="roles">${b.roles.map(r => `<div><img src="${r.img}" alt=""><b>${r.name}</b><small>${r.role}</small><span>${r.d}</span></div>`).join("")}</div>`;
  const ideas = b => `<div class="ideas">${b.ideas.map((x, i) => `<div class="idea"><i>${i + 1}</i><b>${x.t}</b><p>${x.d}</p>${x.img ? `<img class="sketch" src="${x.img}" alt="${x.t} sketch" loading="lazy">` : ""}</div>`).join("")}</div>`;
  const trust = b => `<div class="chips">${b.challenges.map(c => `<span class="chip">${c}</span>`).join("")}</div><div class="patterns">${b.patterns.map(p => `<div class="pattern"><b>${p.t}</b><p>${p.d}</p></div>`).join("")}</div>`;
  const phaseCard = p => `<div class="card ph-card c-${p.id}"><div class="num">PHASE ${p.n}</div><h3>${p.name}</h3><div class="tag">${p.tag}</div><div class="val">${p.value}</div><p>${p.body.split(". ").slice(0, 2).join(". ")}.</p><ul>${p.features.map(f => `<li>${f}</li>`).join("")}</ul></div>`;
  const personaCards = () => `<div class="cards c3">${D.personas.map(p => `<div class="card persona-card"><img src="${p.img}" alt=""><div><small>${p.kind}</small><b>${p.name}</b><span>${p.role}. ${p.hook}</span></div></div>`).join("")}</div>`;
  const principles = () => `<div class="principles">${D.principles.map(p => `<div class="principle rv"><i>${p.n}</i><b>${p.t}</b><p>${p.d}</p></div>`).join("")}</div>`;
  const footer = () => `<footer class="footer wrap">${principles()}<div class="eyebrow">What I'm taking forward</div><h2>${D.closing}</h2><div class="cta"><a class="btn solid" href="../../index.html">Back to all work</a><a class="btn ghost" href="#top" onclick="scrollTo({top:0})">Back to top</a></div>${D.disclaimer ? `<p class="disclaimer">${D.disclaimer}</p>` : ""}</footer>`;

  /* ---------- AI demo (preview before consent) ---------- */
  function demo(host) {
    const S = D.demo, A = PE.ethan; let k = 0, phase = "ask";
    host.innerHTML = `<div class="stepper"><span data-s="intent">Intent</span><span data-s="preview">Preview</span><span data-s="consent">Consent</span></div>
      <div class="demo"><div class="demo-bar"><img src="${A.img}" alt=""><div>${S.admin} <small>· ${S.adminRole} · Unified Admin Console</small></div><button type="button" data-reset>Restart</button></div>
      <div class="demo-body" aria-live="polite"></div><div class="demo-foot"><div class="hint">Try it: choose a reply</div><div class="sug"></div></div></div>`;
    const body = $(".demo-body", host), sug = $(".sug", host), hint = $(".hint", host);
    const add = h => { body.insertAdjacentHTML("beforeend", h); body.scrollTop = body.scrollHeight; };
    const ai = t => add(`<div class="msg ai">${t}</div>`), me = t => add(`<div class="msg me">${t}</div>`);
    const setStep = s => $$(".stepper span", host).forEach(e => { const order = ["intent", "preview", "consent", "done"], i = order.indexOf(s), j = order.indexOf(e.dataset.s); e.className = j < i ? "done" : j === i ? "on" : ""; });
    const btns = (arr) => { sug.innerHTML = arr.map(([t, c, fn]) => `<button type="button" class="${c || ""}">${t}</button>`).join(""); $$("button", sug).forEach((b, i) => b.onclick = arr[i][2]); };
    const think = (fn) => { sug.innerHTML = ""; hint.textContent = "Assistant is thinking"; setTimeout(fn, 650); };
    const card = a => {
      if (a.kind === "text") return ai(a.text);
      if (a.kind === "stats") return add(`<div class="card-ai"><header>${a.title}<span>${a.tag}</span></header><div class="kpis">${a.stats.map(s => `<div><b>${s[0]}</b><span>${s[1]}</span></div>`).join("")}</div><p style="font-size:14px;color:var(--muted)">${a.text}</p></div>`);
      add(`<div class="card-ai"><header>${a.title}<span>${a.tag}</span></header>
        <div class="merge"><div class="from">${a.from.map(f => `<div class="node">${f}</div>`).join("")}</div>
        <svg viewBox="0 0 44 44" fill="none" stroke="#2ec4b6" stroke-width="2.5"><path d="M6 22h30M26 12l10 10-10 10"/></svg><div class="to"><div class="node">${a.to}</div></div></div>
        <div class="tradeoff"><div class="b"><em>Benefit</em>${a.benefit}</div><div class="r"><em>Risk</em>${a.risk}</div></div>
        <div class="conf">Confidence: ${a.confidence}% benefit, minor risk<div class="bar"><i></i></div></div></div>`);
      requestAnimationFrame(() => setTimeout(() => { const i = $(".conf .bar i", body); if (i) i.style.width = a.confidence + "%"; }, 80));
    };
    const showReplay = () => { hint.textContent = "Want to run it again?"; btns([["Replay the demo", "go", () => start()]]); };
    const consent = () => { setStep("consent"); hint.textContent = "Your decision"; add(`<div class="consent"><b>${S.consent.title}</b><p>${S.consent.text}</p></div>`);
      btns([[S.consent.approve, "go", () => { me(S.consent.approve); setStep("done"); think(() => { ai(S.done.text); hint.textContent = "Consequential actions stay reversible"; btns([[S.done.undo, "", () => { me(S.done.undo); think(() => { ai(S.undone.text); showReplay(); }); }], ["Replay the demo", "no", () => start()]]); }); }], [S.consent.decline, "no", () => { me(S.consent.decline); think(() => { ai("No problem. Nothing was changed."); showReplay(); }); }]]); };
    const ask = () => { const st = S.steps[k]; hint.textContent = "Try it: choose a reply"; btns([[st.prompt, "", () => { me(st.prompt); phase = k; think(() => { card(st.answer); k++; if (k === 1) setStep("intent"); if (k === 2) setStep("intent"); if (k >= S.steps.length) { setStep("preview"); hint.textContent = "Review the impact before anything changes"; btns([["Review and approve", "go", () => { me("Review and approve"); think(consent); }], ["Not now", "no", () => { me("Not now"); think(() => { ai("No problem. Nothing was changed."); showReplay(); }); }]]); } else ask(); }); }]]); };
    function start() { body.innerHTML = ""; k = 0; setStep("intent"); ai(S.greeting); ask(); }
    $("[data-reset]", host).onclick = start; start();
  }

  /* ---------- persona state ---------- */
  function setPersona(id) {
    state.persona = id;
    $$(".pswitch button").forEach(b => { const on = b.dataset.p === id; b.classList.toggle("on", on); b.setAttribute("aria-selected", on); });
    $$("[data-lens]").forEach(el => { const b = D.beats.find(x => x.n == el.dataset.lens), p = PE[id]; el.classList.add("swap");
      setTimeout(() => { el.querySelector("small").innerHTML = `<img src="${p.img}" alt="">Through ${p.name}'s eyes`; el.querySelector("p").textContent = b.persona[id]; el.classList.remove("swap"); }, 180); });
    document.dispatchEvent(new CustomEvent("ce-persona", { detail: id }));
  }
  const bindPersona = () => document.addEventListener("click", e => { const b = e.target.closest(".pswitch button"); if (b) setPersona(b.dataset.p); });

  /* ---------- page shell ---------- */
  const header = `<header class="site-header site-header--c"><div class="sh-inner">
    <a class="sh-brand" href="../../index.html" aria-label="Pu Yang, home">pu yang<span class="sh-dot">.</span></a>
    <div class="sh-right"><nav class="sh-nav" aria-label="Main"><ul><li><a href="../../index.html" aria-current="page">Work</a></li><li><a href="../../about/">About</a></li></ul></nav><a class="sh-cta" href="mailto:depp899@gmail.com">Get in touch</a></div></div></header>`;
  function mount(opt, html) {
    document.body.insertAdjacentHTML("afterbegin", `<div class="dots"></div>${header}<main id="top">${html}</main>${footer()}
      <nav class="opt-switch" aria-label="Design options (preview only)"><span>Option</span>${[["a1", "A1", "index.html"], ["a2", "A2", "archive/a2.html"], ["b", "B", "archive/b.html"], ["c", "C", "archive/c.html"]].filter(o => o[0][0] === "a" || opt === "b" || opt === "c").map(o => `<a href="${o[2]}" class="${o[0] === opt ? "on" : ""}">${o[1]}</a>`).join("")}</nav>`);
    $$(".demo-host").forEach(demo);
    bindPersona();
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .1 });
    $$(".rv").forEach(el => io.observe(el));
  }

  window.CEU = { findings, table, roles, D, PE, PH, state, media, beatText, lens, pswitch, ideas, trust, phaseCard, personaCards, mount, dgm, grpName, tag, demo, setPersona, $, $$ };
})();
