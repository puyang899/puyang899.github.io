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
    ? `<video class="${cls} v2-vid" src="${u}" muted loop playsinline preload="metadata" aria-label="${alt}"></video>`
    : baseMedia(u, alt, cls);
  const reduceMo = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const vio = new IntersectionObserver(es => es.forEach(e => { if (reduceMo) return; e.isIntersecting ? e.target.play().catch(() => {}) : e.target.pause(); }), { threshold: .4 });

  const baseDgm = GJ.dgm;
  GJ.dgm = kind => {
    if (D.flows && D.flows[kind]) { const F = D.flows[kind]; return `<div class="dg dg-col" role="img" aria-label="${F.note}"><div class="bd-flow">${F.steps.map((x, i) => `<div><em>${i + 1}</em><small>${x[0]}</small><b>${x[1]}</b><span>${x[2]}</span></div>`).join("")}</div></div>`; }
    if (kind === "boundaries") return `<div class="dg" role="img" aria-label="Two orgs, each with their own products, storage and admins, separated by a boundary that one person works across">
      <div class="pl-node"><small>ORG 1</small><b>Marketing</b><span>Products, storage, admins</span></div>
      <div class="bd-wall"><i></i><i></i><i></i></div>
      <div class="pl-node"><small>ORG 2</small><b>Creative</b><span>Products, storage, admins</span></div>
      <div class="bd-user"><img src="${PE.bert.img}" alt=""><span>Bert works across both</span></div></div>`;
    if (kind === "stages") return `<div class="dg dg-col" role="img" aria-label="Five-step staged enablement, reversible until batches begin"><div class="bd-stg">${D.stages.map(x => `<div class="${x[3] ? "rev" : "irr"}"><em>${x[0]}</em><b>${x[1]}</b><span>${x[2]}</span></div>`).join("")}</div><div class="bd-legend"><span class="rev">Reversible</span><span class="irr">Not reversible</span></div></div>`;
    if (kind === "research") { const R = D.research; return `<div class="dg dg-col" role="img" aria-label="Customer quotes and research findings">${R.quotes.map(q => `<div class="bd-quote sm"><q>${q.text}</q><small>${q.by}</small></div>`).join("")}<div class="bd-pats four">${R.findings.map(x => `<div><b>${x.t}</b><span>${x.d}</span></div>`).join("")}</div></div>`; }
    if (kind === "roles") return `<div class="dg dg-col" role="img" aria-label="Four admin roles share one platform, each with a view scoped to the role"><div class="bd-shell"><b>One platform</b><span>One permission and ownership model</span></div><div class="bd-roles4">${D.roles.map(r => `<div><img src="${r.img}" alt=""><b>${r.name}</b><small>${r.role}</small><span>${r.d}</span></div>`).join("")}</div></div>`;
    if (kind === "trust") { const T = D.trust, st = ["Intent", "Preview", "Consent", "Undo"];
      return `<div class="dg dg-col" role="img" aria-label="The trust loop: intent, preview, consent, with undo available, plus the five challenges and three patterns">
        <div class="bd-loop">${st.map((x, i) => `<span style="--i:${i}">${x}</span>`).join('<i class="dg-ar acc"><i></i></i>')}</div>
        <div class="bd-chips">${T.challenges.map(c => `<em>${c}</em>`).join("")}</div>
        <div class="bd-pats">${T.patterns.map(p => `<div><b>${p.t}</b><span>${p.d}</span></div>`).join("")}</div></div>`; }
    if (kind === "ideas") return `<div class="dg dg-col" role="img" aria-label="Three ideas that rose to the top of the workshop">${D.ideas.map((x, i) => `<div class="bd-idea" style="--i:${i}"><em>${i + 1}</em><div><b>${x.t}</b><span>${x.d}</span></div>${x.img ? `<img src="${x.img}" alt="${x.t} sketch">` : ""}</div>`).join("")}</div>`;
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
  .a-pin .f-rail{margin-top:20px}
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
  @media(max-width:980px){.f-grid{grid-template-columns:1fr}.f-pin{position:relative;top:0;height:auto}.a-bar .in{grid-template-columns:repeat(2,minmax(0,1fr))}.a-bar{position:relative;top:0}
    .a-pin{display:none}.m-copy{display:block;margin-bottom:22px}.m-copy .sx{position:static;opacity:1;visibility:visible;transform:none;filter:none;pointer-events:auto}
    .a-bar{padding-left:0;padding-right:0}.a-bar .in{padding:0 14px;gap:8px}.a-card{min-width:0;padding:12px}.a-card .ex,.a-card .t{overflow-wrap:anywhere}.a-card small{white-space:normal}.a-card *{min-width:0}.a-card{overflow:hidden}.a-card>span,.a-card>div{min-width:0}.a-card .t{min-width:0}.f-group{padding-bottom:6vh}.f-brk{display:none}}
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
    return `<div class="f-shot${u.startsWith("d:") ? " dgm" : ""}" data-n="${b.n}">
      <div class="f-tag">${b.names ? b.names[i] : b.cap}</div>
      <div class="f-card"><div class="f-frame">${lp ? lp.map((l, k) => `<img class="f-lp${k ? "" : " on"}" src="${l}" alt="${b.cap} screen ${k + 1}">`).join("") : GJ.media(u, `${b.names ? b.names[i] : b.cap}`)}</div>
        ${who.length ? `<div class="f-who">${who.map(w => `<span><img src="${PE[w].img}" alt=""><b>${PE[w].name}</b>${PE[w].role}</span>`).join("")}</div>` : ""}</div>
    </div>`;
  }).join("")}${b.demo ? `<a class="f-demo" href="${b.demo.url}" target="_blank" rel="noopener">${b.demo.label}<span aria-hidden="true">\u2197</span></a>` : ""}</section>`;

  const intro = p => {
    const I = D.phaseIntro && D.phaseIntro[p.id];
    if (!I) return `<div class="wrap story-intro"><div class="sec-head rv" style="--c:var(--${p.id})"><div class="eyebrow" style="color:var(--c)">${p.kind}</div><h2>${p.name}</h2><p class="lead">Before any phase, here is what the walls feel like for Bert, and why admins still want them.</p></div></div>`;
    const pr = I.pr.map(n => D.designPrinciples[n - 1].t);
    return `<div class="wrap story-intro"><div class="sec-head rv v2-ph" style="--c:var(--${p.id})">
      <div class="eyebrow" style="color:var(--c)">${p.kind}${D.statusTags ? ` <span class="v2-status s-${p.id}">${D.statusTags[p.id]}</span>` : ""}</div><h2>${p.name}</h2><p class="lead">${p.desc}</p>
      <dl class="v2-ph-meta"><div><dt>Goal</dt><dd>${I.goal}</dd></div>
        <div><dt>Persona in focus</dt><dd class="v2-who">${I.who.map(w => `<span><img src="${PE[w].img}" alt=""><b>${PE[w].name}</b></span>`).join("")}</dd></div>
        <div><dt>Principles applied</dt><dd class="v2-chips">${pr.map(t => `<em>${t}</em>`).join("")}</dd></div></dl></div></div>`;
  };

  const secs = [];
  function build(p) {
    const bs = beatsOf().filter(x => x.pillar === p.id).map((x, i, arr) => ({ ...x, k: i + 1, of: arr.length })), host = $(`#sec-${p.id}`);
    host.innerHTML = `${intro(p)}
      <div class="wrap f-grid a-host"><aside class="f-pin a-pin"><div class="f-copies">${bs.map(copy).join("")}</div><div class="f-rail">${bs.map(x => `<button data-s="${x.n}" style="--c:var(--${x.pillar})" aria-label="${x.title}"><span>${x.cap}</span></button>`).join("")}</div></aside><div class="a-screens">${bs.map(group).join("")}</div></div>`;
    const sec = { host, bs, last: -1, copies: $$(".f-copies>.sx", host), rail: $$(".f-rail button", host), shots: $$(".a-screens .f-shot", host), groups: $$(".a-screens .f-group", host) };
    sec.rail.forEach(b => b.onclick = () => GJ.goStep(+b.dataset.s));
    sec.shots.forEach(x => io.observe(x)); $$(".f-brk", host).forEach(x => io.observe(x));
    $$(".v2-vid", host).forEach(v => vio.observe(v));
    $$(".demo-host", host).forEach(h => window.CEdemo && window.CEdemo(h));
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
      el.innerHTML = PH.map(p => `<div class="a-sec" id="sec-${p.id}"></div>`).join("");
      PH.forEach(build);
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
    const ns = beatsOf().map(b => b.n), i = ns.indexOf(cur) + (e.key === "ArrowRight" ? 1 : -1);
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