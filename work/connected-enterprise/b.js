(function () {
  const U = CEU, D = U.D;
  const chapter = (g, head, beats, cls = "") => `<section class="b-chapter c-${g} ${cls}" id="ch-${g}"><div class="b-chap-head">${head}</div>
    ${beats.map(b => `<div class="b-beat" ${b.n === 7 ? 'id="ai"' : ""}><div class="b-text">${U.beatText(b)}</div>
      <div class="b-media ${b.imgs.length > 1 ? "multi" : ""}">${b.imgs.map(m => U.media(m)).join("")}</div></div>
      ${b.ideas ? `<div style="grid-column:1/-1">${U.ideas(b)}</div>` : ""}${b.challenges ? `<div>${U.trust(b)}</div>` : ""}`).join("")}</section>`;
  const phHead = p => `<div><div class="big">${p.n}</div><div class="eyebrow" style="color:var(--c)">Phase ${p.n} · ${p.tag}</div><h2>${p.name}</h2><p class="body">${p.body}</p></div>
    <div><h3 style="margin-bottom:12px">${p.value}</h3><div class="b-out">${p.outcomes.map(o => `<span>${o}</span>`).join("")}</div>
    <ul style="margin-top:22px;padding-left:18px;color:var(--muted)">${p.features.map(f => `<li>${f}</li>`).join("")}</ul></div>`;
  const B = n => D.beats.filter(b => n.includes(b.n));
  const html = `<section class="wrap b-hero"><div class="eyebrow">${D.eyebrow}</div><h1>${D.headline[0]}<br>${D.headline[1]}</h1><p class="lead">${D.lead}</p>
    <div class="b-strip">${D.phases.map(p => `<a class="c-${p.id}" href="#ch-${p.id}"><small>Phase ${p.n}</small><b>${p.name}</b><span>${p.value}</span></a>`).join("")}</div></section>
    <div class="wrap"><div class="b-pbar">${U.pswitch()}</div>
    ${chapter("problem", `<div><div class="big">?</div><div class="eyebrow">The problem</div><h2>One person, many profiles</h2><p class="body">Admins manage orgs, products and storage separately. Users work across all of them. Three moments show where that breaks.</p></div><div></div>`, B([1, 2, 3]))}
    ${chapter("p1", phHead(D.phases[0]), B([4, 5]))}
    ${chapter("p2", phHead(D.phases[1]), B([6]))}
    ${chapter("p3", phHead(D.phases[2]), B([7, 8]), "b-chap-ai")}
    <section class="sec"><div class="sec-head rv"><div class="eyebrow">Connecting it all</div><h2>The foundations underneath</h2></div><div class="cards c4">${D.connect.map(c => `<div class="card rv"><h3>${c.t}</h3><p>${c.d}</p></div>`).join("")}</div></section></div>`;
  U.mount("b", html);
})();
