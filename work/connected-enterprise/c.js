(function () {
  const U = CEU, D = U.D, { $, $$ } = U;
  const b7 = D.beats[6], b8 = D.beats[7];
  const era = (p, i) => `<div class="c-era c-${p.id} rv"><i>${p.n}</i><div><div class="eyebrow" style="color:var(--c)">Phase ${p.n} · ${p.tag}</div><h3>${p.name}: ${p.value}</h3><p>${p.body.split(". ")[0]}.</p></div></div>`;
  const col = p => `<div class="c-col rv" style="--c:${p.id === "bert" ? "var(--p1)" : p.id === "amy" ? "var(--p2)" : "var(--p3)"}"><header><img src="${p.img}" alt=""><div><b>${p.name}</b><span>${p.role}</span></div></header>
    <ol>${D.beats.filter(b => [1, 5, 6, 7].includes(b.n)).map(b => `<li><b>${b.title}</b>${b.persona[p.id]}</li>`).join("")}</ol></div>`;
  const panel = (p, i) => { const bs = D.beats.filter(b => b.group === p.id), b = bs[0]; return `<div class="c-panel c-${p.id} ${i === 0 ? "on" : ""}" data-p="${p.id}"><div>${bs.map(x => U.beatText(x, false)).join("")}</div><div>${bs.flatMap(x => x.imgs).map(m => U.media(m)).join("")}</div></div>`; };
  const html = `<section class="wrap c-hero"><div><div class="eyebrow">${D.title}</div><h1>${b7.title}. Then approve what it proposes.</h1><p class="lead">Admins can ask for a change in plain words and see the impact first. Nothing happens until they say yes. Try it, then see the platform that made it possible.</p>
      <div class="cta"><a class="btn solid" href="#earned">How the platform earned it</a><a class="btn ghost" href="#people">Meet the people</a></div></div>
      <div>${U.media({ demo: true })}</div></section>
    <section class="wrap sec"><div class="c-trust"><div><div class="eyebrow">${b8.title}</div><h2 style="margin:14px 0 16px">${b8.line}</h2><p class="lead">${b8.story}</p><p class="value" style="margin-top:20px">${b8.value}</p></div><div>${U.media(b8.imgs[0])}${U.ideas(b7)}</div></div>
      <div style="margin-top:48px">${U.trust(b8)}</div></section>
    <section class="wrap sec" id="earned"><div class="sec-head rv"><div class="eyebrow">How the platform earned it</div><h2>AI needed a platform it could trust</h2><p class="lead">Each phase made the next one possible. Read it backwards from the AI, or choose a phase.</p></div>
      <div class="c-earned">${[...D.phases].reverse().map(era).join("")}</div>
      <div style="margin-top:56px"><div class="c-tabs">${D.phases.map((p, i) => `<button class="c-${p.id} ${i === 0 ? "on" : ""}" data-p="${p.id}"><i></i>Phase ${p.n} · ${p.name}</button>`).join("")}</div>${D.phases.map(panel).join("")}</div></section>
    <section class="wrap sec" id="people"><div class="sec-head rv"><div class="eyebrow">Three people, one platform</div><h2>What changed for each of them</h2></div><div class="c-three">${D.personas.map(col).join("")}</div></section>
    <section class="wrap sec"><div class="sec-head rv"><div class="eyebrow">Connecting it all</div><h2>The foundations underneath</h2></div><div class="cards c4">${D.connect.map(c => `<div class="card rv"><h3>${c.t}</h3><p>${c.d}</p></div>`).join("")}</div></section>`;
  U.mount("c", html);
  $$(".c-tabs button").forEach(b => b.onclick = () => { $$(".c-tabs button").forEach(x => x.classList.toggle("on", x === b)); $$(".c-panel").forEach(p => p.classList.toggle("on", p.dataset.p === b.dataset.p)); });
})();
