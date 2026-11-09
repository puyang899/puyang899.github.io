(function(){
  const D = window.DATA, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const PE = window.GJ.PE;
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

  window.CEdemo = demo;
})();
