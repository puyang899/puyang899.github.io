/* Connected Enterprise v2: A1 pinned journey with phase intros (goal, persona in focus, principles applied). */
(function () {
  const { D, P, PE, $, $$ } = GJ;
  const PH = D.pillars.map(p => ({ id: p.id, kind: p.id === "pro" ? "Start here" : "Phase " + p.n, name: p.id === "pro" ? "The problem, through their eyes" : p.name, sub: p.tag, desc: p.value }));
  const skip = D.skipSteps || [];
  const beatsOf = () => D.steps.filter(b => !skip.includes(b.n)).map(b => ({ ...b, text: b.story }));
  let pid = "pro", groups = [], shots = [], copies = [], rail = [], beats = [], last = -1, cur = 1;

  // video support: .mp4/.webm render as muted loops that only play on screen
  const baseMedia = GJ.media;
  GJ.media = (u, alt, cls = "") => /\.(mp4|webm)(\?|$)/i.test(u)
    ? `<video class="${cls} v2-vid" src="${u}" poster="${u.replace(/\.(mp4|webm)(\?.*)?$/i, ".jpg")}" muted loop playsinline preload="metadata" aria-label="${alt}"></video>`
    : baseMedia(u, alt, cls);
  const reduceMo = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const vio = new IntersectionObserver(es => es.forEach(e => { if (reduceMo) return; e.isIntersecting ? e.target.play().catch(() => {}) : e.target.pause(); }), { threshold: .4 });

  const baseDgm = GJ.dgm;
  GJ.dgm = kind => {
    if (kind === "oneprofile") { const F = D.flows.oneprofile, bi = PE.bert.img, row = (ic, t) => `<i class="r">${ic}<span>${t}</span></i>`;
      return `<div class="dg dg-col mo" data-s="0" role="img" aria-label="Before: two profiles. Sign in: one identity. After: one place for the shared brand and his own work."><div class="mo-stage">
        <div class="mo-card a"><div class="h"><img src="${bi}" alt=""><b>Bert</b><small>Marketing</small></div>${row(`<svg viewBox="0 0 24 24"><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>`, "Brand files")}${row(`<svg viewBox="0 0 24 24"><rect x="4" y="4" width="6" height="6" rx="1.5"/><rect x="14" y="4" width="6" height="6" rx="1.5"/><rect x="4" y="14" width="6" height="6" rx="1.5"/><rect x="14" y="14" width="6" height="6" rx="1.5"/></svg>`, "4 apps")}</div>
        <div class="mo-wall"><span>&times;</span></div>
        <div class="mo-card b"><div class="h"><img src="${bi}" alt=""><b>Bert</b><small>Creative</small></div>${row(`<svg viewBox="0 0 24 24"><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>`, "His work")}${row(`<svg viewBox="0 0 24 24"><rect x="4" y="4" width="6" height="6" rx="1.5"/><rect x="14" y="4" width="6" height="6" rx="1.5"/><rect x="4" y="14" width="6" height="6" rx="1.5"/><rect x="14" y="14" width="6" height="6" rx="1.5"/></svg>`, "6 apps")}</div>
        <div class="mo-one"><div class="h"><img src="${bi}" alt=""><b>Bert</b><small>One profile</small></div>${row(`<svg viewBox="0 0 24 24"><path d="M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.6 6.6 19.5l1.2-6L3.3 9.3l6.1-.7z"/></svg>`, "WKND brand, shared")}${row(`<svg viewBox="0 0 24 24"><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>`, "His work")}${row(`<svg viewBox="0 0 24 24"><rect x="4" y="4" width="6" height="6" rx="1.5"/><rect x="14" y="4" width="6" height="6" rx="1.5"/><rect x="4" y="14" width="6" height="6" rx="1.5"/><rect x="14" y="14" width="6" height="6" rx="1.5"/></svg>`, "All 10 apps")}</div>
      </div><div class="mo-steps"><div class="mo-line"><i></i></div>${F.steps.map((x, i) => `<div class="mo-st"><em>${i + 1}</em><small>${x[0]}</small><b>${x[1]}</b></div>`).join("")}</div>
      <div class="mo-cap">${F.steps.map(x => `<span>${x[2]}</span>`).join("")}</div></div>`; }
    const tk = (steps, cap) => `<div class="tk" style="--n:${steps.length}"><div class="tk-line"><i></i></div>${steps.map((x, i) => `<div class="tk-i"><em>${i + 1}</em><small>${x[0]}</small><b>${x[1]}</b></div>`).join("")}</div>${cap ? `<div class="an-cap">${steps.map(x => `<span>${x[2]}</span>`).join("")}</div>` : ""}`;
    if (kind === "intentflow") { const F = D.flows.intentflow, eb = PE.ethan.img;
      return `<div class="dg dg-col an if" data-n="4" data-ms="2300" role="img" aria-label="Ethan states his intent, the assistant drafts an org hierarchy, he edits it, then previews and approves. Nothing changes until he approves.">
        <div class="if-stage"><div class="if-chat"><div class="if-u"><img src="${eb}" alt=""><p><span>Put our design teams under one Creative org.</span></p></div><div class="if-a"><i>AI</i><p>Here is a draft. Nothing changes until you approve.</p></div><div class="if-btn">Preview, then approve</div></div>
        <div class="if-canvas"><small class="if-tag"><span>Draft</span><span>Approved</span></small><div class="if-root">Acme Corp</div><div class="if-kids"><div class="if-k"><div class="if-n" style="--i:0">Marketing</div></div><div class="if-k"><div class="if-n ren" style="--i:1"><span>Creative</span><span>Creative &amp; Design</span></div></div><div class="if-k rm"><div class="if-n" style="--i:2">Agency</div></div></div></div></div>
        ${tk(F.steps, true)}</div>`; }
    if (kind === "trust") { const st = [["Intent", "Ethan says what he wants. The AI never acts alone.", "He asks"], ["Preview", "Benefit is always shown with its risk and confidence.", "He sees the impact"], ["Consent", "The AI proposes. Ethan approves.", "He approves"], ["Undo", "Consequential changes stay reversible.", "He can roll back"]];
      const ic = ['<path d="M4 5h16v11H9l-5 4z"/>', '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>', '<path d="M5 12.5l4.5 4.5L19 7.5"/>', '<path d="M4 9h11a5 5 0 010 10H8"/><path d="M8 5L4 9l4 4"/>'], sv = d => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
      return `<div class="dg dg-col an tr" data-hold="0" data-n="4" data-ms="2200" role="img" aria-label="The trust loop: intent, preview, consent, undo">
        <div class="tr-ring"><svg class="tr-svg" viewBox="0 0 100 100" aria-hidden="true"><circle class="tr-base" cx="50" cy="50" r="48"/><circle class="tr-fill" cx="50" cy="50" r="48" pathLength="100"/></svg>
        <div class="tr-arm"><i></i></div>${st.map((x, i) => `<b class="tr-n an-i p${i}">${sv(ic[i])}<span>${x[0]}</span></b>`).join("")}
        <div class="tr-mid"><small>Admin in control</small><div class="tr-say">${st.map(x => `<span class="an-i">${x[2]}</span>`).join("")}</div></div></div>
        <div class="tr-list">${st.map((x, i) => `<div class="an-i"><em>${sv(ic[i])}</em><div><small>Step ${i + 1}</small><b>${x[0]}</b><span>${x[1]}</span></div><i class="tr-bar"></i></div>`).join("")}</div></div>`; }
    if (kind === "unify") { const R = D.roles, lit = ["0 1 2 3 4 5", "1 2 4 5", "1 2", "3"], sk = n => Array.from({ length: n }, () => "<i></i>").join(""),
        cap = ["Today: two consoles, two mental models", "One shell replaces both", ...R.map(r => `${r.name}, ${r.role.toLowerCase()}, sees ${r.d}`)];
      return `<div class="dg dg-col an un" data-hold="0" data-n="${R.length + 2}" data-ms="2000" role="img" aria-label="The Admin Console and Global Admin Console merge into one shell, where each admin role gets its own view">
        <div class="un-stage">
          <div class="un-win a"><div class="un-bar"><u></u><b>Admin Console</b></div><div class="un-sk">${sk(4)}</div></div>
          <div class="un-win b"><div class="un-bar"><u></u><b>Global Admin Console</b></div><div class="un-sk">${sk(4)}</div></div>
          <div class="un-one"><div class="un-bar"><u></u><b>One platform</b><span class="un-role">${R.map((r, i) => `<span data-r="${i}"><img src="${r.img}" alt="">${r.name} · ${r.role}</span>`).join("")}</span></div>
            <div class="un-cards">${[0, 1, 2, 3, 4, 5].map(c => `<div data-c="${c}">${sk(3)}</div>`).join("")}</div></div>
        </div>
        <div class="un-who">${R.map((r, i) => `<div data-r="${i}"><img src="${r.img}" alt=""><b>${r.name}</b><small>${r.role}</small></div>`).join("")}</div>
        <div class="an-cap">${cap.map(c => `<span>${c}</span>`).join("")}</div></div>`; }
    if (kind === "ideas") return `<div class="dg dg-col an ia" data-n="3" data-ms="2600" role="img" aria-label="Three ideas that rose to the top of the workshop">${D.ideas.map((x, i) => `<div class="bd-idea an-i" style="--i:${i}"><em>${i + 1}</em><div><b>${x.t}</b><span>${x.d}</span></div>${x.img ? `<img src="${x.img}" alt="${x.t} sketch">` : ""}<i class="ia-bar"></i></div>`).join("")}</div>`;
    if (kind === "roles") { const cap = t => t.charAt(0).toUpperCase() + t.slice(1), pills = D.roles.flatMap((r, i) => r.d.split(/, | and /).map(t => `<em data-r="${i}">${cap(t)}</em>`));
      return `<div class="dg dg-col an ro" data-hold="0" data-n="${D.roles.length}" data-ms="2000" role="img" aria-label="One platform, with a view scoped to each admin role">
        <div class="ro-shell"><div class="ro-bar"><b>One platform</b><span class="ro-who">${D.roles.map(r => `<span class="an-i">Signed in as ${r.name} · ${r.role}</span>`).join("")}</span></div><div class="ro-nav">${pills.join("")}</div></div>
        <div class="ro-cards">${D.roles.map(r => `<div class="an-i"><img src="${r.img}" alt=""><b>${r.name}</b><small>${r.role}</small></div>`).join("")}</div></div>`; }
    if (D.flows && D.flows[kind]) { const F = D.flows[kind]; return `<div class="dg dg-col" role="img" aria-label="${F.note}"><div class="bd-flow">${F.steps.map((x, i) => `<div><em>${i + 1}</em><small>${x[0]}</small><b>${x[1]}</b><span>${x[2]}</span></div>`).join("")}</div></div>`; }
    if (kind === "boundaries") return `<div class="dg" role="img" aria-label="Two orgs, each with their own products, storage and admins, separated by a boundary that one person works across">
      <div class="pl-node"><small>ORG 1</small><b>Marketing</b><span>Products, storage, admins</span></div>
      <div class="bd-wall"><i></i><i></i><i></i></div>
      <div class="pl-node"><small>ORG 2</small><b>Creative</b><span>Products, storage, admins</span></div>
      <div class="bd-user"><img src="${PE.bert.img}" alt=""><span>Bert works across both</span></div></div>`;
    if (kind === "stages") return `<div class="dg dg-col" role="img" aria-label="Five-step staged enablement, reversible until batches begin"><div class="st" style="--p:0"><div class="st-zone rev"><span>Reversible</span></div><div class="st-zone irr"><span>Permanent</span></div><div class="st-line"><i></i></div><div class="st-gate"><span>Point of no return</span></div><div class="st-nodes">${D.stages.map((x, i) => `<div class="st-n ${x[3] ? "rev" : "irr"}"><em>${x[0]}</em><b>${["Pre-analysis", "Connect orgs", "Test mode", "Batches", "All users"][i]}</b></div>`).join("")}</div></div></div>`;
    if (kind === "research") { const R = D.research; return `<div class="dg dg-col" role="img" aria-label="Customer quotes and research findings">${R.quotes.map(q => `<div class="bd-quote sm"><q>${q.text}</q><small>${q.by}</small></div>`).join("")}<div class="bd-pats four">${R.findings.map(x => `<div><b>${x.t}</b><span>${x.d}</span></div>`).join("")}</div></div>`; }
    if (/^quote\d+$/.test(kind)) { const q = D.quotes[kind.slice(5)]; return `<div class="dg dg-col" role="img" aria-label="Customer quote"><div class="bd-quote"><q>${q.text}</q><small>${q.by}</small></div></div>`; }
    if (kind === "demo") return `<div class="demo-host"></div>`;
    return baseDgm(kind);
  };

  GJ.css(`
  .bd-wall{flex:0 0 7cqw;align-self:stretch;display:flex;flex-direction:column;justify-content:space-evenly;align-items:center;border-left:2px dashed rgba(255,255,255,.3);border-right:2px dashed rgba(255,255,255,.3);margin:0 1cqw}
  .bd-wall i{width:1.4cqw;height:1.4cqw;border-radius:50%;background:var(--c)}
  .bd-user{position:absolute;left:50%;bottom:4.5cqw;transform:translateX(-50%);display:flex;align-items:center;gap:1.2cqw;padding:.6cqw 2cqw .6cqw .6cqw;border-radius:99px;background:rgba(18,18,24,.85);border:1px solid var(--c);font-size:.8em;font-weight:700}
  .bd-user img{width:4.2cqw;height:4.2cqw;border-radius:50%}
  .dg{position:relative}
  .bd-stack{flex:1;display:flex;flex-direction:column;gap:1.6cqw}
  .bd-roles{display:flex;flex-wrap:wrap;gap:.8cqw;justify-content:center;margin-top:1.6cqw}
  .bd-roles em,.bd-chips em{font-style:normal;font-size:.72em;font-weight:700;padding:.5cqw 1.6cqw;border-radius:99px;border:1px solid color-mix(in srgb,var(--c) 60%,transparent);background:color-mix(in srgb,var(--c) 14%,transparent)}
  .dg-col{flex-direction:column;align-items:stretch;justify-content:center;gap:2cqw;aspect-ratio:auto;min-height:56cqw}
  .bd-loop{display:flex;align-items:center;justify-content:center;gap:1cqw}
  .bd-loop span{padding:1.6cqw 2.6cqw;border-radius:99px;border:1.5px solid var(--c);background:color-mix(in srgb,var(--c) 14%,transparent);font-weight:800;font-size:.95em}
  .bd-loop .dg-ar{flex:0 0 4cqw}
  .bd-chips{display:flex;flex-wrap:wrap;gap:1cqw;justify-content:center}
  .bd-pats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:1.4cqw}
  .bd-pats div{padding:1.8cqw;border-radius:1.6cqw;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.1)}
  .bd-pats b{display:block;font-size:.82em;margin-bottom:.6cqw}.bd-pats span{font-size:.7em;color:var(--muted)}
  .bd-idea{display:flex;gap:2cqw;align-items:flex-start;padding:2.2cqw;border-radius:2cqw;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.1)}
  .bd-idea em{flex:none;width:4.6cqw;height:4.6cqw;border-radius:50%;display:grid;place-items:center;background:var(--c);color:#000;font-style:normal;font-weight:800;font-size:.9em}
  .bd-idea b{display:block;font-size:1em}.bd-idea span{font-size:.78em;color:var(--muted)}
  .bd-idea img{flex:none;width:16cqw;border-radius:1cqw;margin-left:auto;align-self:center}
  .bd-quote.sm{padding:2cqw}.bd-quote.sm q{font-size:1.05em}
  .bd-pats.four{grid-template-columns:repeat(2,minmax(0,1fr))}
  .st{position:relative;width:100%;padding:6cqw 0 7cqw}
  .st-zone{position:absolute;top:0;bottom:0;border-radius:2cqw;border:1px dashed}
  .st-zone.rev{left:0;width:calc(60% - .6cqw);border-color:rgba(109,123,255,.35);background:rgba(109,123,255,.06)}
  .st-zone.irr{right:0;width:calc(40% - .6cqw);border-color:rgba(238,79,154,.35);background:rgba(238,79,154,.06)}
  .st-zone span{position:absolute;top:1.6cqw;left:2cqw;font-size:.6em;font-weight:800;letter-spacing:.14em;text-transform:uppercase}
  .st-zone.rev span{color:#8c97ff}.st-zone.irr span{color:#ff8ec2}
  .st-line{position:absolute;left:10%;right:10%;top:9cqw;height:.4cqw;margin-top:-.2cqw;background:rgba(255,255,255,.1);border-radius:9px}
  .st-line i{position:absolute;inset:0;border-radius:inherit;background:linear-gradient(90deg,#6d7bff 0 62.5%,#ee4f9a 62.5%);clip-path:inset(0 calc((1 - var(--p)) * 100%) 0 0);transition:clip-path .8s cubic-bezier(.4,0,.2,1)}
  .st-gate{position:absolute;left:60%;top:2cqw;bottom:2cqw;border-left:.25cqw dashed #ee4f9a;opacity:.35;transition:opacity .4s}
  .st-gate span{position:absolute;bottom:0;left:1.2cqw;white-space:nowrap;font-size:.55em;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:#ff8ec2}
  .st.past .st-gate{opacity:1;animation:stPulse 1.2s ease-out}
  @keyframes stPulse{0%{filter:drop-shadow(0 0 0 #ee4f9a)}40%{filter:drop-shadow(0 0 1.2cqw #ee4f9a)}100%{filter:drop-shadow(0 0 0 #ee4f9a)}}
  .st-nodes{position:relative;display:grid;grid-template-columns:repeat(5,minmax(0,1fr))}
  .st-n{display:flex;flex-direction:column;align-items:center;gap:1.6cqw;text-align:center}
  .st-n.rev{--k:#6d7bff}.st-n.irr{--k:#ee4f9a}
  .st-n em{width:6cqw;height:6cqw;border-radius:50%;display:grid;place-items:center;font-style:normal;font-weight:800;font-size:.85em;background:#15151c;border:.25cqw solid rgba(255,255,255,.18);color:var(--muted);transition:all .45s cubic-bezier(.4,0,.2,1)}
  .st-n.on em{background:var(--k);border-color:var(--k);color:#fff;transform:scale(1.1);box-shadow:0 0 0 1cqw color-mix(in srgb,var(--k) 22%,transparent)}
  .st-n b{font-size:.8em;color:var(--muted);transition:color .4s}.st-n.on b{color:#fff}
  @media(max-width:640px){.st{font-size:3.2cqw}.st-n b{font-size:.75em}}
  .mo{gap:3cqw}
  .mo-stage{position:relative;height:30cqw;margin:0 2cqw}
  .mo-card,.mo-one{position:absolute;top:50%;width:30cqw;padding:2cqw;border-radius:2cqw;background:#16161d;border:1px solid rgba(255,255,255,.12);display:flex;flex-direction:column;gap:1.1cqw;transition:transform .9s cubic-bezier(.65,0,.35,1),opacity .7s,filter .7s}
  .mo-card .h,.mo-one .h{display:flex;align-items:center;gap:1.2cqw;margin-bottom:.4cqw}
  .mo .h img{width:4.4cqw;height:4.4cqw;border-radius:50%;object-fit:cover}
  .mo .h b{font-size:.8em}.mo .h small{margin-left:auto;font-size:.55em;font-weight:800;letter-spacing:.1em;text-transform:uppercase;padding:.4cqw 1cqw;border-radius:99px;color:var(--k);background:color-mix(in srgb,var(--k) 16%,transparent)}
  .mo .r{display:flex;align-items:center;gap:1cqw;font-style:normal;font-size:.62em;color:#cfd0d8;padding:.9cqw 1.2cqw;border-radius:1cqw;background:rgba(255,255,255,.04)}
  .mo .r svg{width:2.2cqw;height:2.2cqw;fill:none;stroke:var(--k);stroke-width:2;stroke-linejoin:round;flex:none}
  .mo-card.a{--k:#6d7bff;left:0;transform:translateY(-50%)}
  .mo-card.b{--k:#2ec4b6;right:0;transform:translateY(-50%)}
  .mo-one{--k:#3ddc97;left:50%;width:36cqw;transform:translate(-50%,-50%) scale(.85);opacity:0;border-color:color-mix(in srgb,#3ddc97 45%,transparent);box-shadow:0 0 6cqw -1cqw color-mix(in srgb,#3ddc97 35%,transparent)}
  .mo-wall{position:absolute;left:50%;top:6%;bottom:6%;border-left:.3cqw dashed var(--red);transition:opacity .5s}
  .mo-wall span{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:4.4cqw;height:4.4cqw;border-radius:50%;display:grid;place-items:center;background:#0c0c10;border:.25cqw solid var(--red);color:var(--red);font-weight:800;font-size:.9em;line-height:1}
  .mo[data-s="1"] .mo-wall,.mo[data-s="2"] .mo-wall{opacity:0}
  .mo[data-s="1"] .mo-card.a{transform:translate(calc(50% + 1cqw),-50%) scale(.9)}
  .mo[data-s="1"] .mo-card.b{transform:translate(calc(-50% - 1cqw),-50%) scale(.9)}
  .mo[data-s="1"] .mo-card{filter:blur(.15cqw)}
  .mo[data-s="1"] .mo-one{opacity:.6;transform:translate(-50%,-50%) scale(.92)}
  .mo[data-s="2"] .mo-card.a{transform:translate(calc(50% + 1cqw),-50%) scale(.8);opacity:0}
  .mo[data-s="2"] .mo-card.b{transform:translate(calc(-50% - 1cqw),-50%) scale(.8);opacity:0}
  .mo[data-s="2"] .mo-one{opacity:1;transform:translate(-50%,-50%) scale(1)}
  .mo-steps{position:relative;display:grid;grid-template-columns:repeat(3,minmax(0,1fr))}
  .mo-line{position:absolute;left:16.66%;right:16.66%;top:2cqw;height:.35cqw;margin-top:-.175cqw;background:rgba(255,255,255,.1);border-radius:9px}
  .mo-line i{position:absolute;inset:0;border-radius:inherit;background:var(--c);transform-origin:left;transform:scaleX(0);transition:transform .9s cubic-bezier(.65,0,.35,1)}
  .mo[data-s="1"] .mo-line i{transform:scaleX(.5)}.mo[data-s="2"] .mo-line i{transform:scaleX(1)}
  .mo-st{position:relative;display:flex;flex-direction:column;align-items:center;gap:.5cqw;text-align:center}
  .mo-st em{width:4cqw;height:4cqw;border-radius:50%;display:grid;place-items:center;font-style:normal;font-weight:800;font-size:.7em;background:#15151c;border:.25cqw solid rgba(255,255,255,.18);color:var(--muted);margin-bottom:.6cqw;transition:all .45s}
  .mo-st small{font-size:.5em;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:var(--dim)}
  .mo-st b{font-size:.72em;color:var(--muted);transition:color .4s}
  .mo[data-s="0"] .mo-st:nth-of-type(2) em,.mo[data-s="1"] .mo-st:nth-of-type(-n+3) em,.mo[data-s="2"] .mo-st em{background:var(--c);border-color:var(--c);color:#fff}
  .mo[data-s="0"] .mo-st:nth-of-type(2) b,.mo[data-s="1"] .mo-st:nth-of-type(3) b,.mo[data-s="2"] .mo-st:nth-of-type(4) b{color:#fff}
  .mo-cap{display:grid;text-align:center;font-size:.68em;color:var(--muted)}
  .mo-cap span{grid-area:1/1;opacity:0;transition:opacity .5s}
  .mo[data-s="0"] .mo-cap span:nth-child(1),.mo[data-s="1"] .mo-cap span:nth-child(2),.mo[data-s="2"] .mo-cap span:nth-child(3){opacity:1}
  @media(max-width:640px){.mo{font-size:3.2cqw}.mo-stage{height:44cqw;margin:0}.mo-card{width:42cqw}.mo-one{width:50cqw}.mo .h img{width:6cqw;height:6cqw}.mo .r svg{width:3cqw;height:3cqw}.mo-wall span{width:6cqw;height:6cqw}.mo-st em{width:6cqw;height:6cqw}.mo-line{top:3cqw}}
  .f-frame{box-shadow:0 30px 80px -25px rgba(0,0,0,.9)!important}
  .wt{position:relative;margin-top:-50px;padding:0 0 clamp(40px,6vw,90px);text-align:center}
  .wt::before{content:"";position:absolute;inset:18% 0 0;background:radial-gradient(60% 50% at 50% 55%,color-mix(in srgb,var(--c) 22%,transparent),transparent 70%);pointer-events:none}
  .wt-hd{position:relative;max-width:760px;margin:0 auto 32px;padding:0 22px}
  .wt-eb{display:inline-flex;align-items:center;gap:10px;padding:7px 14px;border-radius:99px;border:1px solid color-mix(in srgb,var(--c) 45%,transparent);background:color-mix(in srgb,var(--c) 12%,transparent);color:var(--c);font-size:12px;font-weight:600;letter-spacing:.14em;text-transform:uppercase}
  .wt-eb i{width:0;height:0;border-left:8px solid currentColor;border-top:5px solid transparent;border-bottom:5px solid transparent}
  .wt h2{margin:16px 0 10px;font-size:clamp(26px,2.4vw,36px);line-height:1.15;letter-spacing:-.02em;font-weight:700}
  .wt-hd p{margin:0 auto;max-width:560px;color:var(--muted);font-size:clamp(14px,1.1vw,16px);line-height:1.55}
  .wt-card{position:relative;width:min(960px,calc(100vw - 80px));margin:0 auto;border-radius:20px;padding:1px;background:linear-gradient(160deg,color-mix(in srgb,var(--c) 70%,transparent),rgba(255,255,255,.08) 35%,rgba(255,255,255,.04) 70%,color-mix(in srgb,var(--c) 40%,transparent));box-shadow:0 50px 140px -40px color-mix(in srgb,var(--c) 55%,transparent),0 40px 100px -30px rgba(0,0,0,.9)}
  .wt-win{border-radius:19px;overflow:hidden;background:#111116}
  .wt-bar{display:flex;align-items:center;gap:7px;height:36px;padding:0 16px;border-bottom:1px solid rgba(255,255,255,.07)}
  .wt-bar b{width:11px;height:11px;border-radius:50%;background:rgba(255,255,255,.16)}
  .wt-bar span{flex:1;text-align:center;margin-right:50px;font-size:12px;color:var(--muted);letter-spacing:.02em}
  .wt-win video{display:block;width:100%;height:auto;background:#fff;cursor:pointer}
  .wt-vw{position:relative;line-height:0}
  .wt-pr{position:absolute;left:0;right:0;bottom:0;height:2px;background:rgba(0,0,0,.12);transition:opacity .3s;pointer-events:none}.wt-pr i{display:block;height:100%;width:calc(var(--t,0)*100%);background:var(--c)}
  .wt-hz{position:absolute;left:0;right:0;bottom:0;height:max(70px,22%);display:flex;align-items:flex-end}
  .wt-ctl{flex:1;display:flex;align-items:center;gap:12px;padding:30px 16px 10px;background:linear-gradient(transparent,rgba(10,10,14,.35) 40%,rgba(10,10,14,.75));opacity:0;transform:translateY(4px);transition:opacity .3s,transform .3s;font-size:11px;font-weight:500;line-height:1;color:rgba(255,255,255,.85);font-variant-numeric:tabular-nums;text-shadow:0 1px 2px rgba(0,0,0,.4)}
  .wt-hz:hover .wt-ctl,.wt-card.drag .wt-ctl,.wt-card.tap .wt-ctl,.wt-ctl:focus-within{opacity:1;transform:none}
  .wt-hz:hover~.wt-pr,.wt-card.drag .wt-pr,.wt-card.tap .wt-pr{opacity:0}
  .wt-tm{flex:none;padding:4px 8px;border-radius:99px;background:rgba(10,10,14,.6);backdrop-filter:blur(6px);color:#fff;text-shadow:none}.wt-tm time:last-child{opacity:.6}
  .wt-tr{position:relative;flex:1;height:14px;cursor:pointer;touch-action:none;outline:none}
  .wt-tr::before,.wt-tr i{content:"";position:absolute;left:0;top:50%;height:2px;margin-top:-1px;border-radius:2px;transition:height .15s,margin .15s}
  .wt-tr::before{right:0;background:rgba(255,255,255,.3)}.wt-tr i{width:calc(var(--t,0)*100%);background:var(--c);pointer-events:none}
  .wt-tr:hover::before,.wt-tr:hover i,.drag .wt-tr::before,.drag .wt-tr i{height:4px;margin-top:-2px}
  .wt-tr b{position:absolute;top:50%;left:calc(var(--t,0)*100%);width:10px;height:10px;margin:-5px 0 0 -5px;border-radius:50%;background:#fff;transform:scale(0);transition:transform .15s;pointer-events:none}
  .wt-tr:hover b,.drag .wt-tr b,.wt-tr:focus-visible b{transform:none}
  .wt-tr em{position:absolute;bottom:calc(100% + 6px);line-height:1.2;left:calc(var(--h,0)*100%);transform:translateX(-50%);padding:3px 6px;border-radius:5px;background:rgba(10,10,14,.75);color:#fff;font-style:normal;opacity:0;transition:opacity .15s;pointer-events:none;text-shadow:none}
  .wt-tr:hover em,.drag .wt-tr em{opacity:1}
  .wt-ps{position:absolute;left:50%;top:50%;width:64px;height:64px;margin:-14px 0 0 -32px;border-radius:50%;background:rgba(10,10,14,.6);backdrop-filter:blur(8px);display:grid;place-items:center;opacity:0;transition:opacity .3s;pointer-events:none}
  .wt-ps::before{content:"";border-left:18px solid #fff;border-top:11px solid transparent;border-bottom:11px solid transparent;margin-left:5px}
  .wt-card.paused .wt-ps{opacity:1}
  .wt-hd,.wt-card{opacity:0;transform:translateY(40px);transition:opacity .9s ease,transform .9s cubic-bezier(.2,.7,.2,1)}
  .wt-card{transform:translateY(60px) scale(.96);transition-delay:.12s}
  .wt.in .wt-hd,.wt.in .wt-card{opacity:1;transform:none}
  @media(prefers-reduced-motion:reduce){.wt-hd,.wt-card{opacity:1;transform:none;transition:none}}
  @media(max-width:640px){.wt{margin-top:0}.wt-hd{margin-bottom:28px}.wt-card{width:calc(100vw - 28px);border-radius:14px}.wt-win{border-radius:13px}.wt-bar{height:26px;padding:0 10px;gap:5px}.wt-bar b{width:8px;height:8px}.wt-bar span{font-size:10px;margin-right:30px}.wt-ctl{padding:24px 10px 6px;gap:8px;font-size:10px}.wt-tr em{display:none}.wt-ps{width:48px;height:48px;margin:-10px 0 0 -24px}}
  .tk{position:relative;display:grid;grid-template-columns:repeat(var(--n),minmax(0,1fr))}
  .tk-line{position:absolute;left:calc(50% / var(--n));right:calc(50% / var(--n));top:2cqw;height:.35cqw;margin-top:-.175cqw;background:rgba(255,255,255,.1);border-radius:9px}
  .tk-line i{position:absolute;inset:0;border-radius:inherit;background:var(--c);transform-origin:left;transform:scaleX(var(--p,0));transition:transform .9s cubic-bezier(.65,0,.35,1)}
  .tk-i{position:relative;display:flex;flex-direction:column;align-items:center;gap:.5cqw;text-align:center}
  .tk-i em{width:4cqw;height:4cqw;border-radius:50%;display:grid;place-items:center;font-style:normal;font-weight:800;font-size:.7em;background:#15151c;border:.25cqw solid rgba(255,255,255,.18);color:var(--muted);margin-bottom:.6cqw;transition:all .45s}
  .tk-i small{font-size:.5em;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:var(--dim)}
  .tk-i b{font-size:.72em;color:var(--muted);transition:color .4s}
  .tk-i.on em{background:var(--c);border-color:var(--c);color:#0b0b0f}.tk-i.cur b{color:#fff}
  .an-cap{display:grid;text-align:center;font-size:.68em;color:var(--muted)}
  .an-cap span{grid-area:1/1;opacity:0;transition:opacity .5s}.an-cap span.on{opacity:1}
  .if{gap:3cqw}
  .if-stage{display:grid;grid-template-columns:38% 1fr;gap:2.4cqw;height:30cqw}
  .if-chat{display:flex;flex-direction:column;gap:1.4cqw;padding:2cqw;border-radius:2cqw;background:#121218;border:1px solid rgba(255,255,255,.08)}
  .if-chat p{margin:0;font-size:.62em;line-height:1.45;padding:1.2cqw 1.6cqw;border-radius:1.6cqw}
  .if-u{display:flex;gap:1cqw;align-items:flex-start}.if-u img{width:3.6cqw;height:3.6cqw;border-radius:50%;object-fit:cover;flex:none}
  .if-u p{background:rgba(255,255,255,.07);color:#fff}
  .if-u span{display:inline-block;clip-path:inset(0 100% 0 0);animation:ifType 1.4s steps(28) .2s forwards}
  .if[data-s="0"] .if-u span{animation-name:ifType}.if:not([data-s="0"]) .if-u span{animation:none;clip-path:none}
  @keyframes ifType{to{clip-path:inset(0 0 0 0)}}
  .if-a{display:flex;gap:1cqw;align-items:flex-start;opacity:0;transform:translateY(1cqw);transition:all .5s}
  .if-a i{flex:none;width:3.6cqw;height:3.6cqw;border-radius:50%;display:grid;place-items:center;font-style:normal;font-size:.5em;font-weight:800;color:#0b0b0f;background:var(--c)}
  .if-a p{background:color-mix(in srgb,var(--c) 14%,transparent);color:#dff}
  .if:not([data-s="0"]) .if-a{opacity:1;transform:none}
  .if-btn{margin-top:auto;align-self:flex-start;font-size:.58em;font-weight:800;padding:1cqw 1.8cqw;border-radius:99px;border:1px solid rgba(255,255,255,.18);color:var(--muted);transition:all .4s}
  .if[data-s="3"] .if-btn{background:var(--c);border-color:var(--c);color:#0b0b0f;box-shadow:0 0 0 1cqw color-mix(in srgb,var(--c) 20%,transparent)}
  .if-canvas{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:0;padding-top:2cqw;border-radius:2cqw;border:1px dashed rgba(255,255,255,.14);background:radial-gradient(rgba(255,255,255,.07) 1px,transparent 1px) 0 0/2.2cqw 2.2cqw}
  .if-tag{position:absolute;top:1.6cqw;left:1.6cqw;display:grid;font-size:.5em;font-weight:800;letter-spacing:.14em;text-transform:uppercase}
  .if-tag span{grid-area:1/1;justify-self:start;padding:.4cqw 1.2cqw;border-radius:99px;transition:opacity .4s;opacity:0}
  .if-tag span:first-child{color:var(--c);background:color-mix(in srgb,var(--c) 14%,transparent)}.if-tag span:last-child{color:#3ddc97;background:rgba(61,220,151,.14)}
  .if[data-s="1"] .if-tag span:first-child,.if[data-s="2"] .if-tag span:first-child,.if[data-s="3"] .if-tag span:last-child{opacity:1}
  .if-root,.if-n{white-space:nowrap;font-size:.68em;font-weight:700;padding:1.2cqw 2cqw;border-radius:1.2cqw;background:#16161d;border:.2cqw dashed color-mix(in srgb,var(--c) 70%,transparent);transition:all .5s cubic-bezier(.4,0,.2,1)}
  .if-root{position:relative;margin-bottom:2.4cqw}.if-root::after{content:"";position:absolute;left:50%;top:100%;height:2.4cqw;border-left:.2cqw solid rgba(255,255,255,.2)}
  .if-kids{display:flex;align-items:flex-start}
  .if-k{position:relative;display:flex;justify-content:center;padding:2.4cqw 1cqw 0;max-width:30cqw;transition:max-width .6s,padding .6s,opacity .5s}
  .if-k::before{content:"";position:absolute;top:0;left:0;right:0;border-top:.2cqw solid rgba(255,255,255,.2)}.if-k:first-child::before{left:50%}.if-k:last-child::before{right:50%}
  .if-k::after{content:"";position:absolute;top:0;left:50%;height:2.4cqw;border-left:.2cqw solid rgba(255,255,255,.2)}
  .if-n{display:grid}
  .if-n.ren span{grid-area:1/1;text-align:center;transition:opacity .4s}.if-n.ren span:last-child{opacity:0}
  .if[data-s="0"] .if-root,.if[data-s="0"] .if-kids{opacity:.12}
  .if[data-s="0"] .if-n{opacity:0;transform:scale(.7)}
  .if-n{transition-delay:calc(var(--i) * .15s)}
  .if[data-s="2"] .if-n.ren{border-style:solid;border-color:#fff}
  .if[data-s="2"] .if-n.ren span:first-child,.if[data-s="3"] .if-n.ren span:first-child{opacity:0}.if[data-s="2"] .if-n.ren span:last-child,.if[data-s="3"] .if-n.ren span:last-child{opacity:1}
  .if[data-s="2"] .if-k.rm .if-n{opacity:.35;text-decoration:line-through;border-color:var(--red);border-style:solid}
  .if[data-s="3"] .if-k.rm{max-width:0;padding-left:0;padding-right:0;opacity:0;overflow:hidden}
  .if[data-s="3"] .if-k:has(+.if-k.rm)::before{right:50%}
  .if[data-s="3"] .if-root,.if[data-s="3"] .if-n{border-style:solid;border-color:#3ddc97;transition-delay:0s}
  .un{gap:2.4cqw}
  .un-stage{position:relative;height:31cqw}
  .un-win,.un-one{position:absolute;top:50%;border-radius:1.6cqw;background:#16161d;border:1px solid rgba(255,255,255,.12);overflow:hidden;box-shadow:0 2cqw 5cqw -1cqw rgba(0,0,0,.6);transition:all .9s cubic-bezier(.65,0,.35,1)}
  .un-bar{display:flex;align-items:center;gap:1cqw;padding:1.1cqw 1.6cqw;background:rgba(255,255,255,.04);border-bottom:1px solid rgba(255,255,255,.08);font-size:.66em;white-space:nowrap}
  .un-bar u{width:1.4cqw;height:1.4cqw;border-radius:.4cqw;background:var(--c);flex:none}
  .un-sk{display:grid;gap:1cqw;padding:1.6cqw}.un-sk i,.un-cards i{display:block;height:1.2cqw;border-radius:.4cqw;background:rgba(255,255,255,.08)}.un-sk i:nth-child(2n),.un-cards i:last-child{width:60%}
  .un-win{width:36cqw}
  .un-win.a{left:3%;transform:translateY(-50%) rotate(-3deg)}.un-win.a .un-bar u{background:#6d7bff}
  .un-win.b{right:3%;transform:translateY(-50%) rotate(3deg)}.un-win.b .un-bar u{background:#ee4f9a}
  .un[data-s="1"] .un-win.a{left:50%;transform:translate(-55%,-50%) scale(.85);opacity:0;filter:blur(4px)}
  .un[data-s="1"] .un-win.b{right:50%;transform:translate(55%,-50%) scale(.85);opacity:0;filter:blur(4px)}
  .un:not([data-s="0"]):not([data-s="1"]) .un-win{opacity:0;transform:translate(0,-50%) scale(.8)}
  .un:not([data-s="0"]):not([data-s="1"]) .un-win.a{left:30%}.un:not([data-s="0"]):not([data-s="1"]) .un-win.b{right:30%}
  .un-one{left:50%;width:70cqw;transform:translate(-50%,-50%) scale(.6);opacity:0;border-color:color-mix(in srgb,var(--c) 40%,transparent)}
  .un[data-s="1"] .un-one{opacity:1;transform:translate(-50%,-50%) scale(.88);transition-delay:.3s}
  .un:not([data-s="0"]):not([data-s="1"]) .un-one{opacity:1;transform:translate(-50%,-50%);box-shadow:0 0 8cqw -2cqw color-mix(in srgb,var(--c) 35%,transparent),0 2cqw 5cqw -1cqw rgba(0,0,0,.6)}
  .un-role{margin-left:auto;display:grid;color:var(--muted)}.un-role span{grid-area:1/1;display:flex;align-items:center;justify-content:flex-end;gap:.8cqw;opacity:0;transform:translateY(.6cqw);transition:all .4s}
  .un-role img{width:2.4cqw;height:2.4cqw;border-radius:50%;object-fit:cover;border:1px solid var(--c)}
  .un-cards{display:grid;grid-template-columns:repeat(3,1fr);gap:1.2cqw;padding:1.8cqw}
  .un-cards>div{padding:1.4cqw;border-radius:1cqw;background:rgba(255,255,255,.03);border:1px solid rgba(255,255,255,.06);display:grid;gap:.8cqw;opacity:.18;transform:scale(.95);transition:all .45s}
  .un-who{display:grid;grid-template-columns:repeat(4,1fr);gap:1.4cqw}
  .un-who>div{display:grid;justify-items:center;gap:.4cqw;padding:1.6cqw 1cqw;border-radius:1.6cqw;border:1px solid rgba(255,255,255,.07);background:rgba(255,255,255,.02);opacity:.45;transition:all .45s}
  .un-who img{width:6cqw;height:6cqw;border-radius:50%;object-fit:cover;border:.25cqw solid transparent;transition:border-color .45s}
  .un-who b{font-size:.74em}.un-who small{font-size:.58em;font-weight:800;color:var(--c)}
  .un:not([data-s="0"]):not([data-s="1"]) .un-cards>div{opacity:.35}
  .un[data-s="2"] .un-role [data-r="0"]{opacity:1;transform:none;color:#fff}.un[data-s="2"] .un-who [data-r="0"]{opacity:1;transform:translateY(-.8cqw);border-color:color-mix(in srgb,var(--c) 55%,transparent)}.un[data-s="2"] .un-who [data-r="0"] img{border-color:var(--c)}
  .un[data-s="2"] .un-cards [data-c="0"],.un[data-s="2"] .un-cards [data-c="1"],.un[data-s="2"] .un-cards [data-c="2"],.un[data-s="2"] .un-cards [data-c="3"],.un[data-s="2"] .un-cards [data-c="4"],.un[data-s="2"] .un-cards [data-c="5"]{opacity:1;transform:none;border-color:color-mix(in srgb,var(--c) 40%,transparent);background:color-mix(in srgb,var(--c) 8%,transparent)}
  .un[data-s="3"] .un-role [data-r="1"]{opacity:1;transform:none;color:#fff}.un[data-s="3"] .un-who [data-r="1"]{opacity:1;transform:translateY(-.8cqw);border-color:color-mix(in srgb,var(--c) 55%,transparent)}.un[data-s="3"] .un-who [data-r="1"] img{border-color:var(--c)}
  .un[data-s="3"] .un-cards [data-c="1"],.un[data-s="3"] .un-cards [data-c="2"],.un[data-s="3"] .un-cards [data-c="4"],.un[data-s="3"] .un-cards [data-c="5"]{opacity:1;transform:none;border-color:color-mix(in srgb,var(--c) 40%,transparent);background:color-mix(in srgb,var(--c) 8%,transparent)}
  .un[data-s="4"] .un-role [data-r="2"]{opacity:1;transform:none;color:#fff}.un[data-s="4"] .un-who [data-r="2"]{opacity:1;transform:translateY(-.8cqw);border-color:color-mix(in srgb,var(--c) 55%,transparent)}.un[data-s="4"] .un-who [data-r="2"] img{border-color:var(--c)}
  .un[data-s="4"] .un-cards [data-c="1"],.un[data-s="4"] .un-cards [data-c="2"]{opacity:1;transform:none;border-color:color-mix(in srgb,var(--c) 40%,transparent);background:color-mix(in srgb,var(--c) 8%,transparent)}
  .un[data-s="5"] .un-role [data-r="3"]{opacity:1;transform:none;color:#fff}.un[data-s="5"] .un-who [data-r="3"]{opacity:1;transform:translateY(-.8cqw);border-color:color-mix(in srgb,var(--c) 55%,transparent)}.un[data-s="5"] .un-who [data-r="3"] img{border-color:var(--c)}
  .un[data-s="5"] .un-cards [data-c="3"]{opacity:1;transform:none;border-color:color-mix(in srgb,var(--c) 40%,transparent);background:color-mix(in srgb,var(--c) 8%,transparent)}
  .tr{flex-direction:row!important;align-items:center!important;gap:5cqw;padding:2cqw 1cqw}
  .tr-ring{position:relative;flex:0 0 34cqw;height:34cqw;margin-left:3cqw}
  .tr-svg{position:absolute;inset:0;width:100%;height:100%;transform:rotate(-90deg);overflow:visible}
  .tr-svg circle{fill:none;stroke-width:.6}
  .tr-base{stroke:rgba(255,255,255,.1);stroke-dasharray:1 1.6}
  .tr-fill{stroke:var(--c);stroke-linecap:round;stroke-dasharray:calc(var(--p,0) * 75 + 1) 100;transition:stroke-dasharray 1s cubic-bezier(.65,0,.35,1);filter:drop-shadow(0 0 1.2px var(--c))}
  .tr[data-s="0"] .tr-fill{stroke-dasharray:1 100}
  .tr-arm{position:absolute;inset:0;transform:rotate(calc(var(--k,0) * 90deg));transition:transform 1s cubic-bezier(.65,0,.35,1)}
  .tr-arm i{position:absolute;left:50%;top:0;width:1.6cqw;height:1.6cqw;margin:-.8cqw 0 0 -.8cqw;border-radius:50%;background:#fff;box-shadow:0 0 0 .6cqw color-mix(in srgb,var(--c) 40%,transparent),0 0 3cqw var(--c);opacity:0}
  .tr-n{position:absolute;z-index:1;transform:translate(-50%,-50%);display:flex;align-items:center;gap:.8cqw;font-size:.62em;padding:1cqw 1.8cqw 1cqw 1.2cqw;border-radius:99px;background:#121218;border:.2cqw solid rgba(255,255,255,.14);color:var(--muted);white-space:nowrap;transition:all .45s}
  .tr-n svg,.tr-list em svg{width:1.1em;height:1.1em;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
  .tr-n.p0{left:50%;top:0}.tr-n.p1{left:100%;top:50%}.tr-n.p2{left:50%;top:100%}.tr-n.p3{left:0;top:50%}
  .tr-n.cur{background:var(--c);border-color:var(--c);color:#0b0b0f;transform:translate(-50%,-50%) scale(1.1);box-shadow:0 0 0 1cqw color-mix(in srgb,var(--c) 18%,transparent),0 1cqw 3cqw rgba(0,0,0,.5)}
  .tr-mid{position:absolute;inset:16%;border-radius:50%;display:grid;place-content:center;text-align:center;gap:.8cqw;background:radial-gradient(circle,color-mix(in srgb,var(--c) 14%,transparent),transparent 70%)}
  .tr-mid small{font-size:.46em;font-weight:800;letter-spacing:.16em;text-transform:uppercase;color:var(--c)}
  .tr-say{display:grid;font-size:.9em;font-weight:800;color:#fff}.tr-say span{grid-area:1/1;opacity:0;transform:translateY(.8cqw);transition:all .45s}.tr-say span.cur{opacity:1;transform:none}
  .tr-list{flex:1;display:flex;flex-direction:column;gap:1cqw}
  .tr-list>div{position:relative;overflow:hidden;display:flex;gap:1.6cqw;align-items:center;padding:1.5cqw 1.8cqw;border-radius:1.6cqw;background:rgba(255,255,255,.02);border:1px solid rgba(255,255,255,.07);opacity:.55;transition:all .45s}
  .tr-list>div.cur{opacity:1;background:color-mix(in srgb,var(--c) 9%,transparent);border-color:color-mix(in srgb,var(--c) 45%,transparent);transform:translateX(-.6cqw)}
  .tr-list em{flex:none;width:4cqw;height:4cqw;border-radius:1.2cqw;display:grid;place-items:center;font-size:.8em;background:rgba(255,255,255,.05);color:var(--muted);transition:all .45s}
  .tr-list>div.cur em{background:var(--c);color:#0b0b0f}
  .tr-list small{display:block;font-size:.46em;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:var(--c);margin-bottom:.2cqw}
  .tr-list b{display:block;font-size:.72em;color:#fff}.tr-list span{display:block;font-size:.58em;color:var(--muted);line-height:1.4;margin-top:.2cqw}
  .tr-bar{position:absolute;left:0;bottom:0;height:.3cqw;width:100%;background:var(--c);transform-origin:left;transform:scaleX(0)}
  .tr-list>div.cur .tr-bar{animation:iaBar 2.2s linear forwards}
  .ia .bd-idea{position:relative;overflow:hidden;opacity:.45;transition:opacity .5s,border-color .5s,transform .5s}
  .ia .bd-idea img{transition:transform .5s}
  .ia .bd-idea.cur{opacity:1;border-color:color-mix(in srgb,var(--c) 55%,transparent);transform:scale(1.015)}
  .ia .bd-idea.cur img{transform:scale(1.08)}
  .ia-bar{position:absolute;left:0;bottom:0;height:.35cqw;width:100%;background:var(--c);transform-origin:left;transform:scaleX(0)}
  .ia .bd-idea.cur .ia-bar{animation:iaBar 2.6s linear forwards}
  @keyframes iaBar{to{transform:scaleX(1)}}
  .ro{gap:3cqw}
  .ro-shell{border-radius:2cqw;border:1px solid color-mix(in srgb,var(--c) 55%,transparent);background:color-mix(in srgb,var(--c) 8%,#121218);overflow:hidden}
  .ro-bar{display:flex;align-items:center;gap:2cqw;padding:1.4cqw 2.2cqw;border-bottom:1px solid rgba(255,255,255,.08);font-size:.7em}
  .ro-who{margin-left:auto;display:grid;font-size:.85em;color:var(--muted)}.ro-who span{grid-area:1/1;text-align:right;opacity:0;transition:opacity .4s}.ro-who span.cur{opacity:1}
  .ro-nav{display:flex;flex-wrap:wrap;gap:1cqw;padding:2.2cqw}
  .ro-nav em{font-style:normal;font-size:.6em;font-weight:700;padding:.8cqw 1.6cqw;border-radius:99px;border:1px solid rgba(255,255,255,.1);color:var(--dim);opacity:.45;transition:all .45s}
  .ro[data-s="0"] em[data-r="0"],.ro[data-s="1"] em[data-r="1"],.ro[data-s="2"] em[data-r="2"],.ro[data-s="3"] em[data-r="3"]{opacity:1;color:#fff;border-color:var(--c);background:color-mix(in srgb,var(--c) 22%,transparent)}
  .ro-cards{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:1.6cqw}
  .ro-cards>div{display:flex;flex-direction:column;align-items:center;gap:.6cqw;padding:2cqw 1cqw;border-radius:1.8cqw;background:#16161d;border:1px solid rgba(255,255,255,.08);opacity:.5;transition:all .45s}
  .ro-cards img{width:7cqw;height:7cqw;border-radius:50%;object-fit:cover;border:.3cqw solid transparent;transition:border-color .45s}
  .ro-cards b{font-size:.75em}.ro-cards small{font-size:.58em;font-weight:700;color:var(--c)}
  .ro-cards>div.cur{opacity:1;transform:translateY(-.8cqw);border-color:color-mix(in srgb,var(--c) 55%,transparent)}.ro-cards>div.cur img{border-color:var(--c)}
  @media(max-width:640px){.if,.tr,.ia,.ro,.un{font-size:3.2cqw}.tk-i em{width:6cqw;height:6cqw}.tk-line{top:3cqw}.tk-i b{font-size:.68em}
    .if-stage{grid-template-columns:1fr;height:auto}.if-canvas{min-height:40cqw}.if-u img,.if-a i{width:6cqw;height:6cqw}
    .un-stage{height:52cqw}.un-win{width:41cqw}.un-one{width:90cqw}.un-cards{grid-template-columns:repeat(2,1fr)}.un-cards>div:nth-child(n+5){display:none}.un-who img{width:10cqw;height:10cqw}.un-role img{width:4cqw;height:4cqw}.un-who{gap:1.6cqw}
    .tr{flex-direction:column!important}.tr-ring{flex:none;width:50cqw;height:50cqw;margin:7cqw 0 8cqw}.tr-list{width:100%}.tr-list em{width:7cqw;height:7cqw}.tr-list>div.cur{transform:none}
    .ro-cards img{width:10cqw;height:10cqw}.ro-bar{flex-direction:column;align-items:flex-start;gap:.6cqw}.ro-who span{text-align:left}}
  .bd-stg{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:1.2cqw}
  .bd-stg div{padding:1.8cqw;border-radius:1.6cqw;border:1px solid;display:flex;flex-direction:column;gap:.6cqw}
  .bd-stg .rev{border-color:#6d7bff;background:rgba(109,123,255,.12)}.bd-stg .irr{border-color:#ee4f9a;background:rgba(238,79,154,.12)}
  .bd-stg em{font-style:normal;font-weight:800;font-size:.8em;opacity:.8}.bd-stg b{font-size:.78em}.bd-stg span{font-size:.62em;color:var(--muted)}
  .bd-legend{display:flex;justify-content:center;gap:3cqw;font-size:.65em;font-weight:800;letter-spacing:.12em;text-transform:uppercase}
  .bd-legend .rev{color:#8c97ff}.bd-legend .irr{color:#ff8ec2}
  .bd-shell{padding:2.4cqw;border-radius:2cqw;border:1.5px solid var(--c);background:color-mix(in srgb,var(--c) 12%,transparent);text-align:center}.bd-shell b{display:block;font-size:1em}.bd-shell span{font-size:.7em;color:var(--muted)}
  .bd-roles4{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:1.4cqw}
  .bd-roles4 div{padding:1.6cqw;border-radius:1.6cqw;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.1);display:flex;flex-direction:column;align-items:center;text-align:center;gap:.5cqw}
  .bd-roles4 img{width:7cqw;height:7cqw;border-radius:50%;object-fit:cover}.bd-roles4 b{font-size:.8em}.bd-roles4 small{font-size:.62em;color:var(--c);font-weight:700}.bd-roles4 span{font-size:.58em;color:var(--muted)}
  .nx-n{width:40px;height:40px;border-radius:50%;display:grid;place-items:center;background:var(--c);color:#000;font-style:normal;font-weight:800;flex:none}
  .bd-quote{padding:4cqw;text-align:center}.bd-quote q{display:block;font-size:1.5em;font-weight:700;line-height:1.3;quotes:"\\201c" "\\201d"}.bd-quote small{display:block;margin-top:2cqw;color:var(--muted);font-size:.8em}
  .lens{display:flex;gap:12px;align-items:flex-start;margin-top:18px;padding:12px 14px;border-radius:14px;border:1px solid var(--line);border-left:3px solid var(--c);background:rgba(255,255,255,.04)}
  .lens img{flex:none;width:34px;height:34px;border-radius:50%;background:#1a1a20}
  .lens small{display:block;font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--muted);margin-bottom:2px}
  .lens p{margin:0;font-size:15px;line-height:1.4;color:var(--text)}
  .f-demo-wrap{width:100%}
  .pl-node{flex:1;padding:2.2cqw 1.6cqw;border-radius:2cqw;text-align:center;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.12)}
  .pl-node small{display:block;letter-spacing:.14em;font-size:.6em;color:var(--c);font-weight:700}
  .pl-node b{display:block;margin:.8cqw 0;font-size:1.05em}.pl-node span{font-size:.7em;color:var(--muted)}
  .pl-list{flex:1.5;padding:2cqw;border-radius:2cqw;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.1)}
  .pl-list h5{margin:0 0 1.2cqw;color:var(--c);letter-spacing:.08em;text-transform:uppercase;font-size:.7em}
  .pl-row{display:flex;justify-content:space-between;align-items:center;gap:1cqw;padding:.9cqw 0;font-size:.75em;border-top:1px solid rgba(255,255,255,.08)}
  .pl-row em{font-style:normal;font-size:.8em;font-weight:700;padding:.3cqw 1.1cqw;border-radius:99px}
  .pl-row em.ok{color:#7fe3a0;background:rgba(127,227,160,.14)}.pl-row em.no{color:#ff8a8a;background:rgba(255,120,120,.14)}
  .a-sec{padding-bottom:10vh}.a-sec .story-intro{margin-bottom:40px}
  .bd-flow{display:flex;gap:12px;width:100%;align-items:stretch}
  .bd-flow>div{flex:1;min-width:0;position:relative;padding:14px;border-radius:12px;border:1px solid var(--c);background:rgba(255,255,255,.04);display:flex;flex-direction:column;gap:6px}
  .bd-flow>div+div:before{content:"\\2192";position:absolute;left:-15px;top:50%;transform:translateY(-50%);color:var(--muted);font-size:14px}
  .bd-flow em{font-style:normal;width:22px;height:22px;border-radius:50%;background:var(--c);color:#000;font-weight:800;font-size:12px;display:grid;place-items:center}
  .bd-flow small{font-size:10.5px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:var(--muted)}
  .bd-flow b{font-size:15px;line-height:1.2}.bd-flow span{font-size:12.5px;line-height:1.4;color:var(--muted)}
  .ph-head{display:flex;align-items:center;gap:14px;padding:18px 20px;border-radius:16px;border:1px solid var(--c);background:rgba(255,255,255,.04);margin-bottom:56px}
  .ph-head .k{display:block;font-size:10.5px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:var(--muted)}
  .ph-head b{display:block;font-size:20px}.ph-head small{display:block;font-size:13.5px;color:var(--muted);margin-top:2px}
  @media(max-width:600px){.bd-flow{flex-direction:column}.bd-flow>div+div:before{content:"\\2193";left:50%;top:-14px;transform:translateX(-50%)}}
  .a-bar{position:sticky;top:62px;z-index:40;margin:0 calc(50% - 50vw);padding:12px calc(50vw - 50%) 12px;background:rgba(9,9,11,.88);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);margin-bottom:56px}
  .a-bar .in{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;max-width:1240px;padding:0 40px;box-sizing:border-box;margin:0 auto}
  .a-card{text-align:left;display:flex;flex-direction:column;gap:12px;padding:16px 16px;border-radius:16px;border:1px solid var(--line);background:rgba(255,255,255,.03);color:inherit;transition:border-color .3s,background .3s,transform .3s var(--ease)}
  .a-next{display:flex;justify-content:flex-start;margin-left:-16px;padding:8px 0 8vh}
  .a-screens .f-group:nth-last-child(2){padding-bottom:6vh}
  .a-next button{display:flex;align-items:center;gap:14px;padding:10px 22px 10px 10px;border-radius:999px;border:1px solid var(--line);font-size:16px;font-weight:700;color:inherit;transition:.25s}
  .a-next button:hover{border-color:#fff;background:rgba(255,255,255,.06)}
  .a-next img{width:40px;height:40px;border-radius:50%;background:#1a1a20}
  .a-next small{display:block;font-size:11px;letter-spacing:.1em;text-transform:uppercase;color:var(--muted);text-align:left}
  .a-card:hover{border-color:rgba(255,255,255,.3)}
  .a-card.on{border-color:#fff;background:rgba(255,255,255,.08)}
  .a-card .t{display:flex;align-items:center;gap:11px}
  .a-card .k{font-size:10.5px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:var(--muted)}
  .a-card .ds{font-size:13.5px;line-height:1.4;color:var(--muted);margin:0;display:block}
  .a-card .ex{display:flex;flex-direction:column;gap:12px;overflow:hidden;max-height:140px;transition:max-height .35s var(--ease),opacity .25s,margin .35s}
  .a-bar.stuck .a-card .ex{max-height:0;opacity:0;margin-top:-12px}
  .a-bar{box-shadow:none}
  .a-sent{height:1px;margin-bottom:-1px}
  .a-card img{width:40px;height:40px;border-radius:50%;background:#1a1a20;flex:none}
  .a-card b{font-size:16px;display:block;line-height:1.1}
  .a-card small{display:block;font-size:11.5px;color:var(--muted);margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .a-card .d{display:flex;gap:4px}
  .a-card .d{opacity:0;transition:opacity .3s}
  .a-card.on .d{opacity:1}
  .a-card .d i{flex:1;height:4px;border-radius:2px;background:rgba(255,255,255,.12)}
  .a-card .d i.y{background:var(--c)}
  .a-pin{gap:16px;justify-content:flex-start;padding-top:0;top:calc(62px + var(--abh,150px) + 84px);height:calc(100vh - var(--abh,150px) - 160px)}
  .f-group{scroll-margin-top:calc(62px + var(--abh,150px) + 78px);padding:14px 0 14vh}
  .f-brk{margin-bottom:44px}
  .a-pin .f-copies .sx h3{font-size:clamp(26px,2.4vw,36px)}
  .a-pin .sx .line{font-size:17px}.a-pin .sx .story{font-size:15px}
  .a-pin .sx .value{margin-top:14px}
  .a-pin .lks{margin-top:12px;gap:6px}.a-pin .lk{padding:7px 12px 7px 8px}
  .a-pin .f-copies{flex:none}
  .a-pin .f-rail{margin-top:22px;width:max-content;max-width:100%;justify-content:flex-start;gap:36px}
  .a-pin .f-rail{display:none}
  .pin-ph{display:inline-flex;align-self:flex-start;align-items:center;gap:8px;padding:6px 14px 6px 12px;border-radius:99px;font-size:12px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:var(--c);border:1px solid color-mix(in srgb,var(--c) 45%,transparent);background:color-mix(in srgb,var(--c) 10%,rgba(9,9,11,.6))}
  .pin-ph i{width:7px;height:7px;border-radius:50%;background:var(--c);box-shadow:0 0 0 3px color-mix(in srgb,var(--c) 25%,transparent)}
  .pin-ph span{color:#fff;letter-spacing:.04em;text-transform:none;font-weight:700;font-size:13px}
  .pin-ph span::before{content:"·";margin-right:8px;color:var(--c)}
  .a-pin .f-rail button{width:16px;height:16px;border-width:2px}.a-pin .f-rail::before,.a-pin .f-rail::after{left:8px;right:8px}.a-pin .f-rail::after{right:auto;width:calc((100% - 16px) * var(--p,0))}
  .a-who{display:flex;align-items:center;gap:10px;font-size:13px;color:var(--muted)}
  .a-who b{color:#fff}
  .a-who i{width:4px;height:4px;border-radius:50%;background:var(--dim)}
  .f-copies .sx .sx-home{display:inline-flex;align-items:center;gap:6px;font-size:12px;font-weight:700;color:var(--muted);margin-left:auto;letter-spacing:.04em}
  .f-copies .sx .sx-eyebrow{display:flex;align-items:center;gap:10px}
  .f-rail button.off{opacity:.28;cursor:default;border-style:dashed}
  .f-rail button.off:hover{transform:none}
  #acme .persona{flex-direction:row;align-items:center;gap:16px;padding:18px 20px}
  #acme .pers{margin-top:72px}
  .f-lp{transition:opacity .6s cubic-bezier(.4,0,.2,1)}
  #acme .persona img{width:56px;height:56px;flex:none}
  #acme .persona p,#acme .persona .pgo{display:none}
  .pcard li{font-weight:400}
  .a-host{transition:opacity .35s var(--ease)}
  .a-host.swap{opacity:0}
  .m-copy{display:none}
  .f-gap{height:38vh}
  @media(max-width:980px){.f-grid{grid-template-columns:1fr}.f-pin{position:relative;top:0;height:auto}.a-bar .in{grid-template-columns:repeat(2,minmax(0,1fr))}.a-bar{position:relative;top:0}
    .a-pin{display:none}.m-copy{display:block;margin-bottom:22px}.m-copy .sx{position:static;opacity:1;visibility:visible;transform:none;filter:none;pointer-events:auto}
    .a-bar{padding-left:0;padding-right:0}.a-bar .in{padding:0 14px;gap:8px}.a-card{min-width:0;padding:12px}.a-card .ex,.a-card .t{overflow-wrap:anywhere}.a-card small{white-space:normal}.a-card *{min-width:0}.a-card{overflow:hidden}.a-card>span,.a-card>div{min-width:0}.a-card .t{min-width:0}.f-group{padding-bottom:6vh}.f-brk{display:none}.f-gap{display:none}}
  `);

  const copy = b => `<div class="sx c-${b.pillar}" style="--c:var(--${b.pillar})">
    
    <h3>${b.title}</h3>
    <div class="sx-meta"><span class="pill cap" style="--c:var(--${b.pillar})">${b.cap}</span></div>
    <p class="line">${b.line}</p>
    <p class="story">${b.text}</p>
    <div class="lens"><img src="${PE[b.pid].img}" alt=""><div><small>Through ${PE[b.pid].name}'s eyes</small><p>${b.lens}</p></div></div>
  </div>`;

  const phHead = b => {
    const first = D.steps.find(x => x.pillar === b.pillar);
    if (first.n !== b.n) return "";
    const p = PH.find(x => x.id === b.pillar);
    return `<div class="ph-head" style="--c:var(--${p.id})"><i class="nx-n">${p.id === "pro" ? "!" : p.kind.replace("Phase ", "")}</i><div><span class="k">${p.kind}</span><b>${p.name}</b><small>${p.desc}</small></div></div>`;
  };
  const group = b => `<section class="f-group${b.imgs.length > 1 ? " multi" : ""}" data-n="${b.n}" style="--c:var(--${b.pillar})"><div class="f-brk"><i></i></div><div class="m-copy">${copy(b)}</div>${b.imgs.map((u, i) => {
    const w = b.whos && b.whos[i], who = w ? [w] : [];
    const lp = b.loops && b.loops[i];
    return `<div class="f-shot${u.startsWith("d:") ? " dgm" : ""}${/\.(mp4|webm)(\?|$)/i.test(u) ? " vid" : ""}" data-n="${b.n}">
      <div class="f-tag">${b.names ? b.names[i] : b.cap}</div>
      <div class="f-card"><div class="f-frame">${lp ? lp.map((l, k) => `<img class="f-lp${k ? "" : " on"}" src="${l}" alt="${b.cap} screen ${k + 1}">`).join("") : GJ.media(u, `${b.names ? b.names[i] : b.cap}`)}</div>
        ${who.length ? `<div class="f-who">${who.map(w => `<span><img src="${PE[w].img}" alt=""><b>${PE[w].name}</b>${PE[w].role}</span>`).join("")}</div>` : ""}</div>
    </div>`;
  }).join("")}${b.imgs.length ? "" : `<div class="f-shot f-gap" data-n="${b.n}"></div>`}${b.demo ? `<a class="f-demo" href="${b.demo.url}" target="_blank" rel="noopener">${b.demo.label}<span aria-hidden="true">\u2197</span></a>` : ""}</section>`;

  const intro = p => {
    const I = D.phaseIntro && D.phaseIntro[p.id];
    if (!I) return `<div class="wrap story-intro"><div class="sec-head rv" style="--c:var(--${p.id})"><div class="eyebrow" style="color:var(--c)">${p.kind}</div><h2>${p.name}</h2><p class="lead">Before any phase, here is what the walls feel like for Bert, and why admins still want them.</p></div></div>`;
    return `<div class="wrap story-intro"><div class="sec-head rv v2-ph" style="--c:var(--${p.id})">
      <div class="eyebrow" style="color:var(--c)">${p.kind}${D.statusTags ? ` <span class="v2-status s-${p.id}">${D.statusTags[p.id]}</span>` : ""}</div><h2>${p.name}</h2><p class="lead">${p.desc}</p></div></div>`;
  };

  const wio = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); wio.unobserve(e.target); } }), { threshold: .15 });
  function walk(p) {
    const w = (D.walkthroughs || {})[p.id]; if (!w) return "";
    return `<section class="wt" style="--c:var(--${p.id})"><div class="wt-hd"><span class="wt-eb"><i></i>${w.eyebrow}</span><h2>${w.title}</h2><p>${w.sub}</p></div>
      <div class="wt-card"><div class="wt-win"><div class="wt-bar"><b></b><b></b><b></b><span>Adobe Admin Console</span></div>
      <div class="wt-vw"><video class="v2-vid" src="${w.src}" poster="${w.src.replace(/\.mp4$/, ".jpg")}" muted loop playsinline preload="metadata" aria-label="${w.title}"></video><div class="wt-hz"><div class="wt-ctl"><div class="wt-tr" role="slider" tabindex="0" aria-label="Seek video" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><i></i><b></b><em>0:00</em></div><span class="wt-tm"><time class="wt-cur">0:00</time> / <time class="wt-dur">0:00</time></span></div></div><div class="wt-pr"><i></i></div></div></div></div><span class="wt-ps"></span></div></section>`;
  }
  const secs = [];
  function build(p) {
    const bs = beatsOf().filter(x => x.pillar === p.id).map((x, i, arr) => ({ ...x, k: i + 1, of: arr.length })), host = $(`#sec-${p.id}`);
    host.innerHTML = `${intro(p)}
      <div class="wrap f-grid a-host"><aside class="f-pin a-pin"><div class="pin-ph" style="--c:var(--${p.id})"><i></i>${/^phase/i.test(p.kind) ? `${p.kind} <span>${p.name}</span>` : "The problem"}</div><div class="f-copies">${bs.map(copy).join("")}</div><div class="f-rail${bs.length < 2 ? " one" : ""}">${bs.map(x => `<button data-s="${x.n}" style="--c:var(--${x.pillar})" aria-label="${x.title}"><span>${x.cap}</span></button>`).join("")}</div></aside><div class="a-screens">${bs.map(group).join("")}</div></div>${walk(p)}`;
    const sec = { host, bs, last: -1, copies: $$(".f-copies>.sx", host), rail: $$(".f-rail button", host), shots: $$(".a-screens .f-shot", host), groups: $$(".a-screens .f-group", host) };
    sec.rail.forEach(b => b.onclick = () => GJ.goStep(+b.dataset.s));
    sec.shots.forEach(x => io.observe(x)); $$(".f-brk", host).forEach(x => io.observe(x));
    $$(".v2-vid", host).forEach(v => vio.observe(v));
    const fmt = t => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, "0")}`;
    $$(".wt", host).forEach(w => { wio.observe(w);
      const v = $("video", w), c = $(".wt-card", w), tr = $(".wt-tr", w), tip = $("em", tr), cur = $(".wt-cur", w), dur = $(".wt-dur", w);
      let drag = false, resume = false;
      const sync = () => { const r = v.duration ? v.currentTime / v.duration : 0; w.style.setProperty("--t", r); cur.textContent = fmt(v.currentTime); tr.setAttribute("aria-valuenow", Math.round(r * 100)); };
      const at = e => { const r = tr.getBoundingClientRect(); return Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)); };
      const seek = r => { if (!v.duration) return; v.currentTime = r * v.duration; sync(); };
      const toggle = () => { v.paused ? v.play().catch(() => {}) : v.pause(); };
      v.addEventListener("loadedmetadata", () => { dur.textContent = fmt(v.duration); sync(); });
      v.addEventListener("timeupdate", () => drag || sync());
      v.addEventListener("play", () => c.classList.remove("paused")); v.addEventListener("pause", () => drag || c.classList.add("paused"));
      v.onclick = toggle; $(".wt-hz", w).addEventListener("click", e => { if (e.target.closest(".wt-tr")) return; if (matchMedia("(hover:none)").matches && !c.classList.contains("tap")) return showTap(); toggle(); });
      let tt; const showTap = () => { c.classList.add("tap"); clearTimeout(tt); tt = setTimeout(() => c.classList.remove("tap"), 3000); };
      tr.addEventListener("pointermove", e => { const r = at(e); tr.style.setProperty("--h", r); tip.textContent = fmt(r * (v.duration || 0)); if (drag) seek(r); });
      tr.addEventListener("pointerdown", e => { drag = true; resume = !v.paused; v.pause(); c.classList.add("drag"); tr.setPointerCapture(e.pointerId); const r = at(e); tr.style.setProperty("--h", r); seek(r); });
      const end = () => { if (!drag) return; drag = false; c.classList.remove("drag"); if (c.classList.contains("tap")) showTap(); resume ? v.play().catch(() => {}) : c.classList.add("paused"); };
      tr.addEventListener("pointerup", end); tr.addEventListener("pointercancel", end);
      tr.addEventListener("keydown", e => { const d = { ArrowRight: 5, ArrowLeft: -5 }[e.key]; if (d && v.duration) { e.preventDefault(); v.currentTime = Math.min(v.duration, Math.max(0, v.currentTime + d)); sync(); } else if (e.key === " ") { e.preventDefault(); toggle(); } }); });
    $$(".demo-host", host).forEach(h => window.CEdemo && window.CEdemo(h));
    $$(".mo", host).forEach(el => {
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return el.dataset.s = 2;
      let i = 0, hold = 0;
      setInterval(() => { if (i === 2 && ++hold < 2) return; hold = 0; i = (i + 1) % 3; el.dataset.s = i; }, 2200);
    });
    $$(".an", host).forEach(el => {
      const n = +el.dataset.n, ms = +el.dataset.ms || 2000, its = $$(".an-i", el), tks = $$(".tk-i", el), cps = $$(".an-cap>span", el);
      let i = 0, hold = 0, k = 0;
      const set = s => { el.dataset.s = s; el.style.setProperty("--p", n > 1 ? s / (n - 1) : 1); el.style.setProperty("--k", k);
        its.forEach((t, j) => t.classList.toggle("cur", j % n === s));
        tks.forEach((t, j) => { t.classList.toggle("on", j <= s); t.classList.toggle("cur", j === s); }); cps.forEach((c, j) => c.classList.toggle("on", j === s)); };
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return set(n - 1);
      set(0);
      setInterval(() => { if (i === n - 1 && el.dataset.hold !== "0" && ++hold < 2) return; hold = 0; i = (i + 1) % n; k++; set(i); }, ms);
    });
    $$(".st", host).forEach(el => {
      const ns = $$(".st-n", el), set = i => { ns.forEach((n, k) => n.classList.toggle("on", k <= i)); el.style.setProperty("--p", i < 0 ? 0 : i / (ns.length - 1)); el.classList.toggle("past", i >= 3); };
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return set(ns.length - 1);
      let i = -1, hold = 0;
      setInterval(() => { if (i >= ns.length - 1) { if (++hold < 3) return; hold = 0; i = -1; } else i++; set(i); }, 900);
    });
    secs.push(sec);
  }

  const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && e.target.classList.add("f-in")), { rootMargin: "0px 0px -25% 0px" });
  function update() {
    secs.forEach(sec => {
      const r0 = sec.host.getBoundingClientRect();
      if (r0.bottom < 0 || r0.top > innerHeight) return;
      let best = 0, bd = 1e9;
      sec.shots.forEach((s, i) => { const r = s.getBoundingClientRect(), d = Math.abs(r.top + r.height / 2 - innerHeight / 2); if (d < bd) { bd = d; best = i; } });
      const n = +sec.shots[best].dataset.n, idx = sec.bs.findIndex(b => b.n === n);
      cur = n;
      if (idx === sec.last) return;
      sec.last = idx;
      sec.rail.forEach(b => { const k = +b.dataset.s; b.classList.toggle("on", k === n); b.classList.toggle("done", k < n); });
      $(".f-rail", sec.host).style.setProperty("--p", sec.bs.length > 1 ? idx / (sec.bs.length - 1) : 0);
      sec.copies.forEach((c, i) => { c.classList.toggle("on", i === idx); c.classList.toggle("past", i < idx); });
    });
  }

  GJ.mount({
    story(el) {
      const ph = PH.filter(p => p.id !== "pro");
      el.innerHTML = ph.map(p => `<div class="a-sec" id="sec-${p.id}"></div>`).join("");
      ph.forEach(build);
      document.documentElement.style.setProperty("--abh", "0px");
      GJ.onScroll(update); update();
    }
  });

  // step navigation: steps switch to Bert if the current persona skips that step
  GJ.goStep = n => {
    const g = secs.flatMap(x => x.groups).find(g => +g.dataset.n === n);
    if (!g) return;
    g.scrollIntoView({ block: "start" });
    // lazy images above can grow the page mid-scroll, so re-aim once it settles
    let tries = 0;
    const fix = () => { if (Math.abs(g.getBoundingClientRect().top) > 40 && tries++ < 4) { g.scrollIntoView({ block: "start", behavior: tries > 1 ? "instant" : "smooth" }); setTimeout(fix, 700); } };
    setTimeout(fix, 900);
  };
  GJ.cur = null;
  addEventListener("keydown", e => {
    if (!["ArrowRight", "ArrowLeft"].includes(e.key)) return;
    const r = $("#story").getBoundingClientRect();
    if (r.top > innerHeight * .5 || r.bottom < innerHeight * .5) return;
    const ns = beatsOf().filter(b => b.pillar !== "pro").map(b => b.n), i = ns.indexOf(cur) + (e.key === "ArrowRight" ? 1 : -1);
    if (ns[i]) GJ.goStep(ns[i]);
  });

  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) setInterval(() => $$(".a-screens .f-frame").forEach(f => {
    const im = [...f.querySelectorAll(".f-lp")]; if (im.length < 2) return;
    const r = f.getBoundingClientRect(), c = r.top + r.height / 2;
    if (c < innerHeight * .2 || c > innerHeight * .8) { delete f.dataset.t; return; }
    const now = Date.now();
    if (!f.dataset.t) { f.dataset.t = now; im.forEach((x, k) => x.classList.toggle("on", k === 0)); return; }
    if (now - f.dataset.t >= 1400) {
      f.dataset.t = now + 1200;
      const k = im.findIndex(x => x.classList.contains("on"));
      im[k].classList.remove("on"); im[(k + 1) % im.length].classList.add("on");
    }
  }), 400);


})();