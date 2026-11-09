/* Option A2 · Lens: one pinned journey, re-told through the selected persona */
(function () {
  const { D, P, PE, PS, $, $$ } = GJ;
  const DESC = {
    bert: "Wants to design, not manage profiles. Feels every seam between his orgs.",
    amy: "Keeps her org running and absorbs every escalation when work goes missing.",
    ethan: "Oversees the whole hierarchy and carries the platform decisions."
  };
  let pid = "bert", groups = [], shots = [], copies = [], rail = [], beats = [], last = -1, cur = 1;

  const baseDgm = GJ.dgm;
  GJ.dgm = kind => {
    if (kind === "boundaries") return `<div class="dg" role="img" aria-label="Two orgs, each with their own products, storage and admins, separated by a boundary that one person works across">
      <div class="pl-node"><small>ORG 1</small><b>Marketing</b><span>Products, storage, admins</span></div>
      <div class="bd-wall"><i></i><i></i><i></i></div>
      <div class="pl-node"><small>ORG 2</small><b>Creative</b><span>Products, storage, admins</span></div>
      <div class="bd-user"><img src="${PE.bert.img}" alt=""><span>Bert works across both</span></div></div>`;
    if (kind === "unify") return `<div class="dg" role="img" aria-label="Two admin consoles become one platform with a view for each admin role">
      <div class="bd-stack"><div class="pl-node"><small>BEFORE</small><b>Global Admin Console</b></div><div class="pl-node"><small>BEFORE</small><b>Admin Console</b></div></div>
      <div class="dg-ar acc"><i></i><i></i></div>
      <div class="pl-node" style="flex:1.4"><small>AFTER</small><b>One platform</b><span>One permission and ownership model</span><div class="bd-roles"><em>Global admin</em><em>System admin</em><em>Product admin</em></div></div></div>`;
    if (kind === "trust") { const T = D.trust, st = ["Intent", "Preview", "Consent", "Undo"];
      return `<div class="dg dg-col" role="img" aria-label="The trust loop: intent, preview, consent, with undo available, plus the five challenges and three patterns">
        <div class="bd-loop">${st.map((x, i) => `<span style="--i:${i}">${x}</span>`).join('<i class="dg-ar acc"><i></i></i>')}</div>
        <div class="bd-chips">${T.challenges.map(c => `<em>${c}</em>`).join("")}</div>
        <div class="bd-pats">${T.patterns.map(p => `<div><b>${p.t}</b><span>${p.d}</span></div>`).join("")}</div></div>`; }
    if (kind === "ideas") return `<div class="dg dg-col" role="img" aria-label="Three ideas that rose to the top of the workshop">${D.ideas.map((x, i) => `<div class="bd-idea" style="--i:${i}"><em>${i + 1}</em><div><b>${x.t}</b><span>${x.d}</span></div></div>`).join("")}</div>`;
    if (kind === "quote") return `<div class="dg dg-col" role="img" aria-label="Customer quote"><div class="bd-quote"><q>${D.quote.text}</q><small>${D.quote.by}</small></div></div>`;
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
  .a-bar{position:sticky;top:62px;z-index:40;margin:0 calc(50% - 50vw);padding:12px calc(50vw - 50%) 12px;background:rgba(9,9,11,.88);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);margin-bottom:56px}
  .a-bar .in{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;max-width:1240px;padding:0 40px;box-sizing:border-box;margin:0 auto}
  .a-card{text-align:left;display:flex;flex-direction:column;gap:12px;padding:16px 16px;border-radius:16px;border:1px solid var(--line);background:rgba(255,255,255,.03);color:inherit;transition:border-color .3s,background .3s,transform .3s var(--ease)}
  .a-next{display:flex;justify-content:flex-start;margin-left:-16px;padding:8px 0 8vh}
  #a-screens .f-group:nth-last-child(2){padding-bottom:6vh}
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
    <div class="sx-eyebrow"><span class="sx-num">${b.n}</span>${b.pillar === "pro" ? "The problem" : b.when + " \u00b7 " + P[b.pillar].name}</div>
    <h3>${b.title}</h3>
    <div class="sx-meta"><span class="pill cap" style="--c:var(--${b.pillar})">${b.cap}</span></div>
    <p class="line">${b.line}</p>
    <p class="story">${b.text}</p>
    <div class="lens"><img src="${PE[b.pid].img}" alt=""><div><small>Through ${PE[b.pid].name}'s eyes</small><p>${b.lens}</p></div></div>
  </div>`;

  const group = b => `<section class="f-group${b.imgs.length > 1 ? " multi" : ""}" data-n="${b.n}" style="--c:var(--${b.pillar})"><div class="f-brk"><i></i></div><div class="m-copy">${copy(b)}</div>${b.imgs.map((u, i) => {
    const w = b.whos && b.whos[i], who = w ? [w] : [];
    const lp = b.loops && b.loops[i];
    return `<div class="f-shot${u.startsWith("d:") ? " dgm" : ""}" data-n="${b.n}">
      <div class="f-tag">${b.names ? b.names[i] : b.cap}</div>
      <div class="f-card"><div class="f-frame">${lp ? lp.map((l, k) => `<img class="f-lp${k ? "" : " on"}" src="${l}" alt="${b.cap} screen ${k + 1}">`).join("") : GJ.media(u, `${b.names ? b.names[i] : b.cap}`)}</div>
        ${who.length ? `<div class="f-who">${who.map(w => `<span><img src="${PE[w].img}" alt=""><b>${PE[w].name}</b>${PE[w].role}</span>`).join("")}</div>` : ""}</div>
    </div>`;
  }).join("")}${b.demo ? `<a class="f-demo" href="${b.demo.url}" target="_blank" rel="noopener">${b.demo.label}<span aria-hidden="true">\u2197</span></a>` : ""}</section>`;

  function render(p) {
    pid = p; beats = GJ.beats(p); last = -1;
    const ps = PS[p], pe = PE[p];
    $$("#story .a-card").forEach(t => { const on = t.dataset.p === p; t.classList.toggle("on", on); t.setAttribute("aria-pressed", on); });
    $("#a-copies").innerHTML = beats.map(copy).join("");
    $("#frail").innerHTML = D.steps.map(s => {
      const has = GJ.has(p, s.n);
      return `<button data-s="${s.n}" class="${has ? "" : "off"}" style="--c:var(--${s.pillar})" aria-label="${s.title}${has ? "" : `, not part of ${pe.name}'s story`}" ${has ? "" : "aria-disabled=\"true\""}>${s.n}<span>${has ? s.cap : `Not in ${pe.name}'s story`}</span></button>`;
    }).join("");
    const ord = GJ.order, nx = ord[(ord.indexOf(p) + 1) % ord.length], wrap = ord.indexOf(p) === ord.length - 1;
    $("#a-screens").innerHTML = beats.map(group).join("");
    $("#a-screens").insertAdjacentHTML("beforeend", `<div class="a-next"><button data-p="${nx}"><img src="${PE[nx].img}" alt=""><span><small>${wrap ? "Back to the start" : "Next story"}</small>${PE[nx].name}, ${PE[nx].role}</span><span aria-hidden="true">\u2192</span></button></div>`);
    copies = $$("#a-copies>.sx"); rail = $$("#frail button"); shots = $$("#a-screens .f-shot"); groups = $$("#a-screens .f-group");
    rail.forEach(b => b.onclick = () => !b.classList.contains("off") && GJ.goStep(+b.dataset.s));
    shots.forEach(s => io.observe(s)); $$("#a-screens .f-brk").forEach(s => io.observe(s));
    $$("#a-screens .demo-host").forEach(h => window.CEdemo && window.CEdemo(h));
    alignNext(); $$("#a-screens img").forEach(i => i.addEventListener("load", alignNext)); update();
  }

  function alignNext() {
    const b = $(".a-next"), c = $$("#a-screens .f-card").pop(), host = $("#a-screens");
    if (!b || !c) return;
    b.style.marginLeft = "0px";
    const w = b.firstElementChild.getBoundingClientRect().width;
    const host0 = b.getBoundingClientRect().left;
    b.style.marginLeft = Math.round(document.documentElement.clientWidth / 2 - w / 2 - host0) + "px";
  }
  addEventListener("resize", alignNext);

  function swap(p, n) {
    const host = $("#a-host");
    host.classList.add("swap");
    setTimeout(() => {
      render(p);
      const g = groups.find(x => +x.dataset.n === n) || groups[0];
      g.scrollIntoView({ block: "start", behavior: "instant" });
      host.classList.remove("swap");
    }, 300);
  }

  const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && e.target.classList.add("f-in")), { rootMargin: "0px 0px -25% 0px" });

  function update() {
    if (!shots.length) return;
    let best = 0, bd = 1e9;
    shots.forEach((s, i) => { const r = s.getBoundingClientRect(), d = Math.abs(r.top + r.height / 2 - innerHeight / 2); if (d < bd) { bd = d; best = i; } });
    const n = +shots[best].dataset.n, idx = beats.findIndex(b => b.n === n);
    if (idx === last) return;
    last = idx; cur = n;
    copies.forEach((c, i) => { c.classList.toggle("on", i === idx); c.classList.toggle("past", i < idx); });
    rail.forEach(b => { const k = +b.dataset.s; b.classList.toggle("on", k === n); b.classList.toggle("done", k < n && !b.classList.contains("off")); });
    $("#frail").style.setProperty("--p", (n - 1) / (D.steps.length - 1));
  }

  GJ.mount({
    story(el) {
      el.innerHTML = GJ.storyHead("See the journey through each persona.", `Pick a persona to see what Connected Enterprise means from their seat.`) +
        `<div class="a-sent" id="a-sent"></div><div class="a-bar" id="a-bar"><div class="in">${GJ.order.map(id => `<button class="a-card${id === pid ? " on" : ""}" data-p="${id}" aria-pressed="${id === pid}"><span class="t"><img src="${PE[id].img}" alt=""><span><span class="k">${PE[id].kind}</span><b>${PE[id].name}</b><small>${PE[id].role} \u00b7 ${PS[id].home}</small></span></span><span class="ex"><span class="ds">${DESC[id]}</span></span><span class="d" aria-label="${PS[id].beats.length} of 8 steps">${D.steps.map(st => `<i class="${GJ.has(id, st.n) ? "y" : ""}" style="--c:var(--${st.pillar})"></i>`).join("")}</span></button>`).join("")}</div></div>` +
        `<div class="wrap f-grid a-host" id="a-host">
          <aside class="f-pin a-pin">
            <div class="f-copies" id="a-copies"></div>
            <div class="f-rail" id="frail"></div>
          </aside>
          <div id="a-screens"></div>
        </div><div class="wrap" id="a-nextw"></div>`;
      $$("#story .a-card").forEach(t => t.onclick = () => t.dataset.p !== pid && swap(t.dataset.p, GJ.beats(t.dataset.p)[0].n));
      el.addEventListener("click", e => { const x = e.target.closest(".a-next button"); if (x) { swap(x.dataset.p, GJ.beats(x.dataset.p)[0].n); return; } const l = e.target.closest(".lk"); if (l) swap(l.dataset.to, +l.dataset.n); });
      render(pid);
      const bar = $("#a-bar"), sent = $("#a-sent");
      const fit = () => { bar.classList.toggle("stuck", sent.getBoundingClientRect().top < 62); document.documentElement.style.setProperty("--abh", bar.offsetHeight + "px"); };
      addEventListener("scroll", fit, { passive: true }); addEventListener("resize", fit); fit();
      bar.addEventListener("transitionend", fit);
      GJ.onScroll(update);
    }
  });

  // step navigation: steps switch to Bert if the current persona skips that step
  GJ.goStep = n => {
    if (!GJ.has(pid, n)) return swap("bert", n);
    groups.find(g => +g.dataset.n === n).scrollIntoView({ block: "start" });
  };
  GJ.cur = null;
  addEventListener("keydown", e => {
    if (!["ArrowRight", "ArrowLeft"].includes(e.key)) return;
    const r = $("#story").getBoundingClientRect();
    if (r.top > innerHeight * .5 || r.bottom < innerHeight * .5) return;
    const i = beats.findIndex(b => b.n === cur) + (e.key === "ArrowRight" ? 1 : -1);
    if (beats[i]) GJ.goStep(beats[i].n);
  });

  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) setInterval(() => $$("#a-screens .f-frame").forEach(f => {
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

  GJ.wireCards(p => swap(p, GJ.beats(p)[0].n));

})();