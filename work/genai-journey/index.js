/* Option A2 · Lens: one pinned journey, re-told through the selected persona */
(function () {
  const { D, P, PE, PS, $, $$ } = GJ;
  const DESC = {
    dana: "Gives the whole company the right AI, on budget, with control and proof built in.",
    maya: "Creates fast with the best models, and never hits a dead end waiting on IT.",
    marcus: "Sees what GenAI is delivering and costing, by department, and plans with confidence.",
    theo: "Traces every asset back to its prompt and model, so Acme's answers are audit-ready."
  };
  let pid = "dana", groups = [], shots = [], copies = [], rail = [], beats = [], last = -1, cur = 1;

  const baseDgm = GJ.dgm;
  GJ.dgm = kind => {
    if (kind === "policy") {
      const M = [["Firefly Image 5", 1], ["Partner model A", 1], ["Partner model B", 0], ["Custom model", 0]];
      return `<div class="dg" role="img" aria-label="Legal sets a policy that marks models as approved or restricted, so creatives only reach approved models">
        <div class="pl-node"><small>LEGAL</small><b>Policy</b><span>Set once</span></div>
        <div class="dg-ar acc"><i></i><i></i></div>
        <div class="pl-list"><h5>Model access</h5>${M.map((m, i) => `<div class="pl-row" style="--i:${i}"><span>${m[0]}</span><em class="${m[1] ? "ok" : "no"}">${m[1] ? "Approved" : "Restricted"}</em></div>`).join("")}</div>
        <div class="dg-ar acc"><i></i><i></i></div>
        <div class="pl-node"><small>CREATIVES</small><b>Approved only</b><span>Enforced everywhere</span></div>
      </div>`;
    }
    if (kind !== "usage") return baseDgm(kind);
    const H = ["User", "Team", "Product", "Model", "Operations", "Credits"];
    const R = [["priya.raman", "Creative", "Firefly", "Firefly Image 5", "412", "1,240"], ["marcus.webb", "Marketing", "Express", "Partner: Flux", "268", "910"], ["sofia.alvarez", "Brand", "Photoshop", "Generative Fill", "190", "850"], ["daniel.okafor", "Operations", "Firefly", "Custom model", "144", "790"]];
    const cols = "grid-template-columns:1.5fr 1.1fr 1fr 1.5fr 1fr .9fr;font-size:1.75cqw";
    return `<div class="dg" role="img" aria-label="Spreadsheet of detailed usage by user, team, product, model, operations and credits">
      <div class="dg-sheet" style="flex:1"><h5>UsageReport_2026-10-27.xlsx</h5>
        <div class="sr hd" style="--i:0;${cols}">${H.map(h => `<span>${h}</span>`).join("")}</div>
        ${R.map((r, i) => `<div class="sr" style="--i:${i + 1};${cols}">${r.map(c => `<span>${c}</span>`).join("")}</div>`).join("")}
      </div></div>`;
  };

  GJ.css(`
  .pl-node{flex:1;padding:2.2cqw 1.6cqw;border-radius:2cqw;text-align:center;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.12)}
  .pl-node small{display:block;letter-spacing:.14em;font-size:.6em;color:var(--c);font-weight:700}
  .pl-node b{display:block;margin:.8cqw 0;font-size:1.05em}.pl-node span{font-size:.7em;color:var(--muted)}
  .pl-list{flex:1.5;padding:2cqw;border-radius:2cqw;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.1)}
  .pl-list h5{margin:0 0 1.2cqw;color:var(--c);letter-spacing:.08em;text-transform:uppercase;font-size:.7em}
  .pl-row{display:flex;justify-content:space-between;align-items:center;gap:1cqw;padding:.9cqw 0;font-size:.75em;border-top:1px solid rgba(255,255,255,.08)}
  .pl-row em{font-style:normal;font-size:.8em;font-weight:700;padding:.3cqw 1.1cqw;border-radius:99px}
  .pl-row em.ok{color:#7fe3a0;background:rgba(127,227,160,.14)}.pl-row em.no{color:#ff8a8a;background:rgba(255,120,120,.14)}
  .a-bar{position:sticky;top:var(--stk);z-index:40;margin:0 calc(50% - 50vw);padding:12px calc(50vw - 50%) 12px;background:rgba(9,9,11,.88);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);margin-bottom:56px}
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
  :root{--stk:106px}
  .a-bar{transition:padding .35s var(--ease),background .35s}
  .a-bar.stuck{background:transparent;backdrop-filter:none;-webkit-backdrop-filter:none;padding-top:0;padding-bottom:0}
  .a-bar.stuck .a-card{position:relative;gap:0;padding:14px 16px 20px 14px;background:rgba(20,20,24,.86);backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px);box-shadow:0 10px 30px -12px rgba(0,0,0,.7)}
  .a-bar.stuck .a-card:hover{background:rgba(30,30,36,.9)}
  .a-bar.stuck .a-card.on{background:rgba(34,34,40,.92)}
  .a-bar.stuck .a-card .ex{margin-top:0}
  .a-bar.stuck .a-card img{width:36px;height:36px}
  .a-bar.stuck .a-card .k{display:none}
  .a-bar.stuck .a-card b{font-size:15px}
  .a-bar.stuck .a-card small{margin-top:1px}
  .a-bar.stuck .a-card .d{position:absolute;left:14px;right:14px;bottom:8px;gap:3px}
  .a-bar.stuck .a-card .d i{height:2px}
  .a-sent{height:1px;margin-bottom:-1px}
  .a-card img{width:40px;height:40px;border-radius:50%;background:#1a1a20;flex:none}
  .a-card b{font-size:16px;display:block;line-height:1.1}
  .a-card small{display:block;font-size:11.5px;color:var(--muted);margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .a-card .d{display:flex;gap:4px}
  .a-card .d{opacity:0;transition:opacity .3s}
  .a-card.on .d{opacity:1}
  .a-card .d i{flex:1;height:4px;border-radius:2px;background:rgba(255,255,255,.12)}
  .a-card .d i.y{background:var(--c)}
  .a-pin{gap:16px;justify-content:flex-start;padding-top:0;top:calc(var(--stk) + var(--abh,150px) + 84px);height:calc(100vh - var(--abh,150px) - 160px)}
  .f-group{scroll-margin-top:calc(var(--stk) + var(--abh,150px) + 78px);padding:14px 0 14vh}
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
  #acme .pers{margin-top:72px}@media(max-width:980px){#acme .pers{margin-top:8px}}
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
    <div class="sx-eyebrow"><span class="sx-num">${b.n}</span>${P[b.pillar].name}</div>
    <h3>${b.title}</h3>
    <div class="sx-meta"><span class="pill cap" style="--c:var(--${b.pillar})">${b.cap}</span></div>
    <p class="line">${b.line}</p>
    <p class="story">${b.text}</p>
  </div>`;

  const group = b => `<section class="f-group${b.imgs.length > 1 ? " multi" : ""}" data-n="${b.n}" style="--c:var(--${b.pillar})"><div class="f-brk"><i></i></div><div class="m-copy">${copy(b)}</div>${b.imgs.map((u, i) => {
    const who = [b.pid];
    const lp = b.loops && b.loops[i];
    return `<div class="f-shot${u.startsWith("d:") ? " dgm" : ""}" data-n="${b.n}">
      <div class="f-tag">${b.names ? b.names[i] : b.cap}</div>
      <div class="f-card"><div class="f-frame">${lp ? lp.map((l, k) => `<img class="f-lp${k ? "" : " on"}" src="${l}" alt="${b.cap} screen ${k + 1}">`).join("") : GJ.media(u, `${b.names ? b.names[i] : b.cap}`)}</div>
        <div class="f-who">${who.map(w => `<span><img src="${PE[w].img}" alt=""><b>${PE[w].name}</b>${PE[w].role}</span>`).join("")}</div></div>
    </div>`;
  }).join("")}${b.demo ? `<a class="f-demo" href="${b.demo.url}" target="_blank" rel="noopener">${b.demo.label}<span aria-hidden="true">\u2197</span></a>` : ""}</section>`;

  function render(p) {
    pid = p; beats = GJ.beats(p); last = -1;
    if (p === "theo") beats.forEach(b => { if (b.n === 1) { b.imgs = ["d:policy"]; b.names = ["Policy sets which models are approved"]; } });
    if (p === "dana") beats.forEach(b => { if (b.n === 3) { b.imgs = ["assets/s3-approve-figma.png"]; b.names = [b.names[1]]; b.whos = [b.whos[1]]; } });
    if (p === "maya") beats.forEach(b => { if (b.n === 3) { const k = [0, 2, 3]; b.imgs = k.map(i => b.imgs[i]); b.names = k.map(i => b.names[i]); if (b.whos) b.whos = k.map(i => b.whos[i]); } });
    if (p === "dana") beats.forEach(b => { delete b.demo; });
    if (p === "maya") beats.forEach(b => { if (b.n === 2) b.cap = b.cap.replace(/\s*\(console\)/i, ""); });
    if (p === "marcus") beats.forEach(b => { if (b.n === 4) { b.imgs = ["d:usage"]; b.names = ["Detailed usage report"]; } });
    if (p === "marcus") {
      const x = beats.find(b => b.n === 4), y = beats.find(b => b.n === 5);
      if (x && y) ["title", "line", "text", "value", "imgs", "names", "links", "loops", "demo", "pillar", "cap", "when", "status"].forEach(k => { const t = x[k]; x[k] = y[k]; y[k] = t; });
    }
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
      el.innerHTML = GJ.storyHead("See the journey through each persona.", `Pick a persona to see what GenAI adoption and governance means for them.`) +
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
      const fit = () => { bar.classList.toggle("stuck", sent.getBoundingClientRect().top < 106); document.documentElement.style.setProperty("--abh", bar.offsetHeight + "px"); };
      addEventListener("scroll", fit, { passive: true }); addEventListener("resize", fit); fit();
      bar.addEventListener("transitionend", fit);
      GJ.onScroll(update);
    }
  });

  // step navigation: roadmap items switch to Dana if the current persona skips that step
  GJ.goStep = n => {
    if (!GJ.has(pid, n)) return swap("dana", n);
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