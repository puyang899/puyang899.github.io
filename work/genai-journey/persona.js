/* Shared helpers for the persona-idea options (A lens, B chapters, C swimlane) */
(function () {
  const { D, PE, $, $$ } = GJ;
  const PS = D.personaStories;
  GJ.noFlip = true;
  GJ.PS = PS;
  GJ.order = ["dana", "maya", "marcus", "theo"];

  // A persona's beats, merged with the step they belong to
  GJ.beats = pid => PS[pid].beats.map(b => {
    const s = D.steps[b.n - 1];
    const own = pid === "dana";
    return Object.assign({ pid, step: s, pillar: s.pillar, cap: s.cap, when: s.when, status: s.status, tbd: s.tbd },
      own ? { title: s.title, line: s.line, text: s.story, value: s.value, imgs: s.imgs, names: s.names, whos: s.whos, loops: s.loops, small: s.small, demo: s.demo } : {},
      b, { links: b.links || [] });
  });
  GJ.beat = (pid, n) => GJ.beats(pid).find(b => b.n === n);
  GJ.has = (pid, n) => PS[pid].beats.some(b => b.n === n);

  // first real screenshot a persona has for a step (used as a handoff thumbnail)
  GJ.thumb = (pid, n) => {
    const b = GJ.beat(pid, n);
    if (!b || !b.imgs) return "";
    const i = b.whos ? Math.max(0, b.whos.findIndex(w => [].concat(w).includes(pid))) : 0;
    const u = b.imgs[i] || b.imgs[0];
    return u && !u.startsWith("d:") && !u.startsWith("ph:") ? u : "";
  };

  GJ.media = (u, alt, cls = "") => {
    if (u.startsWith("d:")) return GJ.dgm(u.slice(2));
    if (u.startsWith("ph:")) return `<div class="ph ${cls}"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 15l5-5 4 4 3-3 6 6"/><circle cx="15.5" cy="8.5" r="1.5"/></svg><b>Screen to come</b><span>${u.slice(3)}</span></div>`;
    return `<img class="${cls}" src="${u}" alt="${alt}" loading="lazy">`;
  };

  GJ.link = (l, from) => {
    const t = PE[l.to], th = GJ.thumb(l.to, l.n);
    return `<button class="lk" data-to="${l.to}" data-n="${l.n}" aria-label="Switch to ${t.name}'s view of step ${l.n}">
      <span class="lk-ic" aria-hidden="true"><svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 5h10l-3-3M14 11H4l3 3"/></svg></span>
      <img class="lk-av" src="${t.img}" alt=""><span class="lk-t"><small>Meanwhile · ${t.name} in ${PS[l.to].home}</small>${l.text}</span>
      ${th ? `<img class="lk-th" src="${th}" alt="">` : ""}<span class="lk-go" aria-hidden="true">\u2192</span></button>`;
  };

  // stacked screens with named tabs; diagrams animate via .f-in like option A
  GJ.gallery = b => {
    const nm = i => (b.names && b.names[i]) || b.cap;
    const whoOf = i => b.whos ? [].concat(b.whos[i]) : [b.pid];
    return `<div class="gal" style="--c:var(--${b.pillar})">
      <div class="gal-main">${b.imgs.map((u, i) => `<figure class="gal-s${i ? "" : " on"}${u.startsWith("d:") ? " dgm" : ""}">${GJ.media(u, nm(i))}
        <figcaption>${whoOf(i).map(w => `<img src="${PE[w].img}" alt="">`).join("")}<span>${whoOf(i).map(w => PE[w].name).join(" & ")}</span></figcaption></figure>`).join("")}</div>
      ${b.imgs.length > 1 ? `<div class="gal-th" role="tablist">${b.imgs.map((u, i) => `<button role="tab" class="${i ? "" : "on"}" data-i="${i}" aria-selected="${!i}"><em>${i + 1}</em>${nm(i)}</button>`).join("")}</div>` : `<div class="gal-th one"><span>${nm(0)}</span></div>`}
    </div>`;
  };
  GJ.galShow = (g, i) => {
    $$(".gal-s", g).forEach((f, k) => { f.classList.toggle("on", k === i); if (k === i) { f.classList.remove("f-in"); void f.offsetWidth; f.classList.add("f-in"); } });
    $$(".gal-th button", g).forEach((t, k) => { t.classList.toggle("on", k === i); t.setAttribute("aria-selected", k === i); });
    g.dataset.i = i;
  };
  GJ.wireGalleries = root => {
    $$(".gal", root).forEach(g => {
      g.dataset.i = 0;
      $$(".gal-th button", g).forEach(t => t.onclick = () => { g.dataset.held = 1; GJ.galShow(g, +t.dataset.i); });
      g.onmouseenter = () => g.dataset.hover = 1; g.onmouseleave = () => delete g.dataset.hover;
      galIO.observe(g);
    });
  };
  const galIO = new IntersectionObserver(es => es.forEach(e => {
    e.target.classList.toggle("vis", e.isIntersecting);
    if (e.isIntersecting) GJ.galShow(e.target, +e.target.dataset.i || 0);
  }), { threshold: .35 });
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) setInterval(() => $$(".gal.vis").forEach(g => {
    const n = $$(".gal-s", g).length;
    if (n > 1 && !g.dataset.held && !g.dataset.hover) GJ.galShow(g, (+g.dataset.i + 1) % n);
  }), 4200);

  GJ.tabs = (active, cls = "") => `<div class="ptabs ${cls}" role="tablist" aria-label="Choose a persona">${GJ.order.map(id => {
    const p = PE[id];
    return `<button role="tab" class="ptab${id === active ? " on" : ""}" data-p="${id}" aria-selected="${id === active}"><img src="${p.img}" alt=""><span><b>${p.name}</b><small>${p.role}</small></span></button>`;
  }).join("")}</div>`;

  GJ.css(`
  .ph{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;aspect-ratio:16/10;width:min(100%,760px);border-radius:12px;border:1.5px dashed color-mix(in srgb,var(--c,#fff) 45%,transparent);background:repeating-linear-gradient(135deg,rgba(255,255,255,.025) 0 12px,transparent 12px 24px),#111116;color:var(--muted);text-align:center;padding:24px}
  .ph svg{color:var(--c,#fff);opacity:.8}.ph b{color:#fff;font-size:15px}.ph span{font-size:13px;max-width:34ch}
  .lk{display:flex;align-items:center;gap:12px;width:100%;text-align:left;padding:10px 14px 10px 10px;border-radius:14px;background:rgba(255,255,255,.04);border:1px solid var(--line);transition:background .25s,border-color .25s,transform .25s var(--ease)}
  .lk:hover{background:rgba(255,255,255,.08);border-color:rgba(255,255,255,.28);transform:translateX(3px)}
  .lk-ic{flex:none;display:grid;place-items:center;width:26px;height:26px;border-radius:50%;background:color-mix(in srgb,var(--c,#fff) 22%,transparent);color:#fff}
  .lk-av{flex:none;width:34px;height:34px;border-radius:50%;background:#1a1a20}
  .lk-t{flex:1;font-size:14px;color:var(--text);line-height:1.35}.lk-t small{display:block;font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--muted);margin-bottom:2px}
  .lk-th{flex:none;width:64px;height:40px;object-fit:cover;object-position:top left;border-radius:6px;border:1px solid var(--line)}
  .lk-go{flex:none;color:var(--muted);font-weight:700}
  .lks{display:grid;gap:8px;margin-top:16px}
  .gal{display:flex;flex-direction:column;gap:14px;min-width:0}
  .gal-main{display:grid;position:relative}
  .gal-s{grid-area:1/1;margin:0;position:relative;display:flex;align-items:center;justify-content:center;opacity:0;transform:translateY(14px) scale(.98);transition:opacity .6s var(--ease),transform .7s var(--ease);pointer-events:none}
  .gal-s.on{opacity:1;transform:none;pointer-events:auto}
  .gal-s>img{width:100%;max-height:62vh;object-fit:contain;border-radius:12px;box-shadow:0 30px 80px -25px rgba(0,0,0,.9),0 0 0 1px rgba(255,255,255,.08)}
  .gal-s.dgm .dg{width:100%;border-radius:12px;container-type:inline-size;background:radial-gradient(120% 90% at 20% 0%,color-mix(in srgb,var(--c) 14%,#101015),#0c0c10 70%);box-shadow:0 30px 80px -25px rgba(0,0,0,.9),0 0 0 1px rgba(255,255,255,.08)}
  .gal-s.dgm{container-type:inline-size}
  .gal-s figcaption{position:absolute;left:12px;bottom:12px;display:flex;align-items:center;gap:8px;padding:4px 12px 4px 4px;border-radius:999px;background:rgba(18,18,24,.8);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);border:1px solid rgba(255,255,255,.14);font-size:12px;font-weight:700}
  .gal-s figcaption img{width:24px;height:24px;border-radius:50%;background:#1a1a20;box-shadow:0 0 0 1.5px var(--c)}
  .gal-s figcaption img+img{margin-left:-14px}
  .gal-th{display:flex;flex-wrap:wrap;gap:6px}
  .gal-th button,.gal-th span{display:flex;align-items:center;gap:8px;padding:6px 12px;border-radius:999px;border:1px solid var(--line);font-size:13px;color:var(--muted);transition:.25s}
  .gal-th.one span{border:0;padding-left:0;font-size:12px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:var(--c)}
  .gal-th button:hover{color:#fff;border-color:rgba(255,255,255,.3)}
  .gal-th button em{font-style:normal;font-size:11px;font-weight:800;width:18px;height:18px;border-radius:50%;display:grid;place-items:center;background:rgba(255,255,255,.08)}
  .gal-th button.on{color:#fff;border-color:var(--c);background:color-mix(in srgb,var(--c) 16%,transparent)}
  .gal-th button.on em{background:var(--c);color:#000}
  .ptabs{display:flex;gap:8px;flex-wrap:wrap}
  .ptab{display:flex;align-items:center;gap:10px;padding:6px 16px 6px 6px;border-radius:999px;border:1px solid var(--line);background:rgba(255,255,255,.03);transition:background .25s,border-color .25s,opacity .25s;opacity:.7}
  .ptab:hover{opacity:1;border-color:rgba(255,255,255,.3)}
  .ptab img{width:34px;height:34px;border-radius:50%;background:#1a1a20}
  .ptab span{display:flex;flex-direction:column;line-height:1.15;text-align:left}.ptab b{font-size:14px}.ptab small{font-size:11px;color:var(--muted)}
  .ptab.on{opacity:1;background:#fff;color:#000;border-color:#fff}.ptab.on small{color:#444}
  .persona.pick{cursor:pointer;transition:transform .3s var(--ease),border-color .3s}
  .persona.pick:hover{transform:translateY(-4px);border-color:rgba(255,255,255,.35)}
  .persona .pgo{display:inline-flex;gap:6px;margin-top:12px;font-size:13px;font-weight:700;color:#fff;opacity:.8}
  .persona.pick:hover .pgo{opacity:1}
  `);


  // make the Acme persona cards open that persona's story
  GJ.wireCards = pick => $$(".persona").forEach(c => {
    c.classList.add("pick");
    c.setAttribute("role", "button"); c.tabIndex = 0;
    c.insertAdjacentHTML("beforeend", `<span class="pgo">See ${PE[c.dataset.id].name}'s story <span aria-hidden="true">\u2192</span></span>`);
    const go = () => { pick(c.dataset.id); $("#story").scrollIntoView(); };
    c.onclick = go; c.onkeydown = e => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), go());
  });
})();
