/* Variant B (flipped): story copy stays pinned on the left, product screens scroll on the right */
(function () {
  const { D, P, PE, $, $$, clamp } = GJ;
  let cur = 1;
  GJ.cur = () => cur;
  GJ.css(`
  .f-grid{display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.2fr);gap:70px;align-items:start}
  .f-pin{position:sticky;top:96px;height:calc(100vh - 120px);display:flex;flex-direction:column;justify-content:center;gap:28px}
  .f-copies{display:grid}
  .f-copies>.sx{grid-area:1/1;opacity:0;transform:translateY(20px);filter:blur(6px);transition:opacity .55s var(--ease),transform .65s var(--ease),filter .55s var(--ease);pointer-events:none}
  .f-copies>.sx.on{opacity:1;transform:none;filter:none;pointer-events:auto}
  .f-copies>.sx.past{transform:translateY(-20px)}
  .f-copies .sx h3{font-size:clamp(30px,3vw,44px)}

  .f-rail{position:relative;display:flex;justify-content:space-between;align-items:center;max-width:460px}
  .f-rail::before,.f-rail::after{content:"";position:absolute;left:16px;right:16px;top:50%;height:2px;margin-top:-1px;background:var(--line);border-radius:2px}
  .f-rail::after{right:auto;width:calc((100% - 32px) * var(--p,0));background:linear-gradient(90deg,var(--governance),var(--visibility),var(--compliance));transition:width .6s var(--ease)}
  .f-rail button{position:relative;z-index:1;width:32px;height:32px;border-radius:50%;border:1.5px solid var(--line);background:#121215;font-weight:800;font-size:12px;color:var(--muted);transition:transform .3s var(--ease),background .3s,color .3s,border-color .3s,box-shadow .3s}
  .f-rail button:hover{color:#fff;transform:scale(1.15);border-color:var(--c)}
  .f-rail button.done{background:color-mix(in srgb,var(--c) 25%,#121215);border-color:color-mix(in srgb,var(--c) 60%,transparent);color:#fff}
  .f-rail button.on{background:var(--c);color:#000;border-color:var(--c);transform:scale(1.12);box-shadow:0 0 0 6px color-mix(in srgb,var(--c) 20%,transparent),0 0 24px color-mix(in srgb,var(--c) 60%,transparent)}
  .f-rail button.on::after{content:"";position:absolute;inset:-6px;border-radius:50%;border:2px solid var(--c);animation:fring 1.8s ease-out infinite}
  @keyframes fring{from{opacity:.7;transform:scale(1)}to{opacity:0;transform:scale(1.6)}}
  .f-rail button span{position:absolute;bottom:calc(100% + 10px);left:50%;transform:translate(-50%,4px);white-space:nowrap;font-size:11px;font-weight:600;color:#fff;background:#222228;border:1px solid var(--line);padding:4px 8px;border-radius:6px;opacity:0;pointer-events:none;transition:.25s}
  .f-rail button:hover span{opacity:1;transform:translate(-50%,0)}

  .f-group{padding:14vh 0 8vh}
  .f-group+.f-group{border-top:0}
  .f-brk{margin-bottom:6vh}
  .f-shot.sm .f-card{width:34%;margin-left:auto;margin-right:auto}
  .f-shot.sm .f-who{left:calc(100% + 16px);bottom:0}
  .f-demo{display:flex;width:fit-content;margin-left:auto;margin-right:auto;align-items:center;gap:.5em;margin-top:4vh;padding:.55em 1.1em;border-radius:999px;border:1px solid color-mix(in srgb,var(--c) 45%,transparent);color:var(--c);font-size:.9em;font-weight:600;text-decoration:none;background:transparent;transition:background .2s,border-color .2s}
  .f-demo:hover{background:color-mix(in srgb,var(--c) 14%,transparent);border-color:var(--c)}
  .f-brk i{display:block;height:3px;border-radius:3px;background:linear-gradient(90deg,var(--c),transparent);transform:scaleX(0);transform-origin:left;transition:transform 1.2s var(--ease)}
  .f-brk.f-in i{transform:none}
  .f-shot{min-height:78vh;display:flex;flex-direction:column;justify-content:center;gap:18px;perspective:1400px}
  .f-group:not(.multi) .f-shot{min-height:0;padding:0}
  .f-group.multi .f-shot{min-height:0;padding:4vh 0}
  .f-group.multi .f-brk+.f-shot{padding-top:0}
  .f-group.multi .f-shot:last-child{padding-bottom:0}
  .f-tag{display:flex;align-items:center;gap:10px;font-size:12px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:var(--c);opacity:0;transform:translateX(-12px);transition:.6s var(--ease)}
  .f-tag i{flex:1;height:1px;background:linear-gradient(90deg,var(--c),transparent)}
  .f-tag em{font-style:normal;color:var(--dim)}
  .f-card{position:relative;align-self:center;max-width:100%;opacity:.25;transform:translateY(60px) scale(.92) rotateX(8deg);filter:blur(8px) saturate(.5);transition:opacity .9s var(--ease),transform 1s var(--ease),filter .9s var(--ease)}
  .f-card::before{content:"";position:absolute;inset:10% 6% -6%;z-index:-1;background:radial-gradient(closest-side,color-mix(in srgb,var(--c) 50%,transparent),transparent);filter:blur(40px);opacity:0;transition:opacity 1s}
  .f-in .f-tag{opacity:1;transform:none}
  .f-in .f-card{opacity:1;transform:none;filter:none}
  .f-in .f-card::before{opacity:.6;animation:fglow 5s ease-in-out infinite}
  @keyframes fglow{50%{opacity:.9;transform:scale(1.05)}}
  .f-frame{position:relative;border-radius:12px;overflow:hidden;box-shadow:0 30px 80px -25px rgba(0,0,0,.9),0 0 0 1px rgba(255,255,255,.08);transform:rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg));transition:transform .5s var(--ease)}
  .f-frame img{display:block;max-width:100%;max-height:68vh;width:auto;height:auto}
  .f-frame::after{display:none}
  .f-glare{display:none}
  .f-lp{opacity:0;transition:opacity .7s ease}
  .f-lp.on{opacity:1}
  .f-lp+.f-lp{position:absolute;left:0;top:0;width:100%;height:100%}
  .f-who{position:absolute;left:-16px;bottom:-20px;z-index:3;display:flex;flex-direction:column;gap:8px;pointer-events:none}
  .f-who span{display:flex;align-items:center;gap:10px;padding:6px 14px 6px 6px;border-radius:999px;background:rgba(22,22,28,.78);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);border:1px solid rgba(255,255,255,.14);box-shadow:0 12px 30px -10px rgba(0,0,0,.8);font-size:13px;color:var(--muted);white-space:nowrap;opacity:0;transform:translateY(12px) scale(.9);transition:opacity .5s var(--ease),transform .6s cubic-bezier(.34,1.56,.64,1)}
  .f-who b{color:#fff;font-weight:700}
  .f-who img{width:34px;height:34px;border-radius:50%;background:#1a1a20}
  .f-in .f-who span{opacity:1;transform:none;transition-delay:.7s}
  .f-in .f-who span:nth-child(2){transition-delay:.85s}
  @media(max-width:980px){.f-grid{grid-template-columns:1fr}.f-pin{position:relative;top:0;height:auto}.f-copies>.sx{position:static}}
  @media(prefers-reduced-motion:reduce){.f-card,.f-copies>.sx{transition:none;filter:none}.f-in .f-frame img,.f-in .f-frame::after,.f-in .f-card::before,.f-rail button.on::after{animation:none}}
  .f-shot.dgm .f-card{width:100%}
  .f-shot.dgm .f-frame{container-type:inline-size;background:radial-gradient(120% 90% at 20% 0%,color-mix(in srgb,var(--c) 14%,#101015),#0c0c10 70%)}
  .dg{aspect-ratio:16/10;padding:4cqw;display:flex;align-items:center;justify-content:center;gap:2.2cqw;font-size:2.2cqw;color:var(--text)}
  .dg small{display:block;font-size:.8em;color:var(--muted);letter-spacing:.04em}
  .dg h5{font-size:1.1em;font-weight:700;margin:0 0 1.6cqw}
  .dg-src{display:flex;flex-direction:column;gap:1.6cqw;flex:1.15}
  .dg-n{padding:2.2cqw 1.6cqw;border-radius:1.8cqw;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.1);text-align:center;font-weight:700;line-height:1.25}
  .dg-ar{position:relative;flex:0 0 5cqw;height:2px;background:rgba(255,255,255,.22)}
  .dg-ar::after{content:"";position:absolute;right:-1px;top:-4px;border:5px solid transparent;border-left:8px solid rgba(255,255,255,.4);border-right:0}
  .dg-ar.acc{background:var(--c)}.dg-ar.acc::after{border-left-color:var(--c)}
  .dg-ar i{position:absolute;top:-3px;left:0;width:8px;height:8px;border-radius:50%;background:#fff;box-shadow:0 0 10px var(--c),0 0 4px var(--c);opacity:0}
  .dg-api{position:relative;flex:1.2;padding:3.2cqw 1.6cqw;border-radius:2.6cqw;text-align:center;background:linear-gradient(160deg,color-mix(in srgb,var(--c) 85%,#fff 8%),color-mix(in srgb,var(--c) 70%,#000));box-shadow:0 1.4cqw 4cqw -1cqw var(--c)}
  .dg-api b{display:block;font-size:1.25em;line-height:1.2}.dg-api small{color:rgba(255,255,255,.85);margin-top:.8cqw}
  .dg-api::before{content:"";position:absolute;inset:0;border-radius:inherit;border:2px solid var(--c);opacity:0}
  .dg-q{flex:1.5;padding:2.2cqw;border-radius:2cqw;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.1)}
  .dg-r{margin-bottom:1.5cqw}.dg-r:last-child{margin-bottom:0}
  .dg-r span{display:block;font-size:.85em;color:var(--muted);margin-bottom:.6cqw}
  .dg-r u{display:block;height:1.1cqw;border-radius:9px;background:rgba(255,255,255,.1);overflow:hidden}
  .dg-r em{display:block;height:100%;width:var(--w);border-radius:9px;background:linear-gradient(90deg,var(--c),color-mix(in srgb,var(--c) 55%,#fff));transform-origin:left}
  .dg-code{flex:1.5;padding:2cqw 2.2cqw;border-radius:1.8cqw;background:#1c2029;box-shadow:0 1.6cqw 4cqw -1cqw rgba(0,0,0,.8),0 0 0 1px rgba(255,255,255,.08);font:500 1.7cqw/1.75 ui-monospace,SFMono-Regular,Menlo,monospace;color:#c8d3e0;white-space:pre}
  .dg-code .k{color:#8fd0a0}.dg-code .n{color:#f0b060}.dg-code .s{color:#a8d8a0}.dg-code .hl{display:inline-block;border-radius:4px}
  .dg-gauge{flex:1;padding:2.4cqw;border-radius:2cqw;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.1)}
  .dg-big{font-size:3.6em;font-weight:800;line-height:1;letter-spacing:-.02em;color:var(--c)}
  .dg-spark{display:flex;align-items:flex-end;gap:1cqw;height:9cqw;margin-top:2cqw}
  .dg-spark i{flex:1;height:var(--h);border-radius:4px 4px 0 0;background:linear-gradient(180deg,var(--c),color-mix(in srgb,var(--c) 30%,transparent));transform-origin:bottom}
  @property --n{syntax:"<integer>";inherits:false;initial-value:8125}
  .dg-big::after{content:counter(num);counter-reset:num var(--n)}
  @media(prefers-reduced-motion:no-preference){
    .f-in .dg-ar i{animation:dgtrav 1.8s linear infinite}.f-in .dg-ar i+i{animation-delay:.9s}
    .f-in .dg-api::before{animation:dgring 2.4s ease-out infinite}
    .f-in .dg-r em{animation:dgfill 9s ease-in-out infinite;animation-delay:calc(var(--i)*.18s)}
    .f-in .dg-code>span{animation:dgln 10s ease infinite;animation-delay:calc(var(--i)*.28s)}
    .f-in .dg-code .hl{animation:dghl 10s ease infinite;animation-delay:3.2s}
    .f-in .dg-big{animation:dgcnt 10s ease-out infinite;animation-delay:3.4s}
    .f-in .dg-spark i{animation:dgbar 10s ease-out infinite;animation-delay:calc(3.2s + var(--i)*.2s)}
  }
  @keyframes dgtrav{0%{left:0;opacity:0}15%,85%{opacity:1}100%{left:calc(100% - 8px);opacity:0}}
  @keyframes dgring{0%{transform:scale(1);opacity:.7}100%{transform:scale(1.18);opacity:0}}
  @keyframes dgfill{0%{transform:scaleX(0)}14%,40%{transform:scaleX(1)}55%{transform:scaleX(1.12)}70%{transform:scaleX(.92)}85%,97%{transform:scaleX(1)}100%{transform:scaleX(0)}}
  @keyframes dgln{0%{opacity:0;transform:translateX(-8px)}5%,90%{opacity:1;transform:none}97%,100%{opacity:0}}
  @keyframes dghl{0%,6%{background:transparent}14%,60%{background:rgba(240,176,96,.28)}80%,100%{background:transparent}}
  @keyframes dgcnt{0%{--n:0}25%,92%{--n:8125}100%{--n:0}}
  @keyframes dgbar{0%{transform:scaleY(.05)}20%,92%{transform:scaleY(1)}100%{transform:scaleY(.05)}}
  .dg-asset{flex:.85;text-align:center}
  .dg-tile{aspect-ratio:1;border-radius:2cqw;background:linear-gradient(135deg,color-mix(in srgb,var(--c) 32%,#1b1b22),color-mix(in srgb,var(--c) 18%,#111116));border:1px solid color-mix(in srgb,var(--c) 35%,transparent);display:grid;place-items:center;font-weight:600;color:rgba(255,255,255,.75)}
  .dg-asset b{display:block;margin-top:1.6cqw;font-size:1em}
  .dg-tl{flex:2.7}
  .dg-tl h5{color:var(--c);letter-spacing:.08em;text-transform:uppercase;font-size:.95em}
  .tl-r{display:grid;grid-template-columns:3cqw 1.05fr 1.05fr 1.5fr;align-items:center;gap:1.4cqw;padding:1.1cqw 0;position:relative;font-size:.92em}
  .tl-r i{position:relative;width:2.4cqw;height:2.4cqw;border-radius:50%;border:2px solid var(--c);background:transparent;box-sizing:border-box}
  .tl-r:not(:last-child) i::after{content:"";position:absolute;left:calc(50% - 1px);top:100%;width:2px;height:calc(2.2cqw + 1.4cqw);background:var(--c);transform-origin:top}
  .tl-r b{font-size:1.1em}.tl-r em{font-style:normal;font-weight:700;color:var(--c)}.tl-r span{color:var(--muted)}
  .dg-modal{flex:1.05;padding:2.2cqw;border-radius:2cqw;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.12)}
  .dg-modal h5{margin-bottom:1.4cqw}
  .dg-fld{margin-top:.6cqw;padding:1cqw 1.2cqw;border-radius:.8cqw;border:1px solid rgba(255,255,255,.18);background:rgba(0,0,0,.25);font-size:.8em;white-space:nowrap}
  .dg-btn{display:inline-block;margin-top:2cqw;padding:.8cqw 2.4cqw;border-radius:99px;background:var(--c);color:#0b0b0f;font-weight:700;font-size:.9em}
  .dg-sheet{flex:2.5;border-radius:1.4cqw;overflow:hidden;background:#15171d;box-shadow:0 0 0 1px rgba(255,255,255,.1)}
  .dg-sheet h5{margin:0;padding:1.2cqw 1.6cqw;font-size:.9em;text-align:center;background:rgba(255,255,255,.05)}
  .sr{display:grid;grid-template-columns:2fr 1.1fr 2.2fr .9fr;font-size:1.3cqw;border-top:1px solid rgba(255,255,255,.08)}
  .sr span{padding:1.1cqw 1cqw;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .sr.hd{background:rgba(255,255,255,.1);font-weight:700}
  @media(prefers-reduced-motion:no-preference){
    .f-in .tl-r{animation:dgln 10s ease infinite;animation-delay:calc(var(--i)*1.1s)}
    .f-in .tl-r i{animation:tlnode 10s ease infinite;animation-delay:calc(var(--i)*1.1s)}
    .f-in .tl-r i::after{animation:tlline 10s ease infinite;animation-delay:calc(var(--i)*1.1s + .5s)}
    .f-in .dg-tile{animation:tltile 10s ease infinite}
    .f-in .sr{animation:dgln 10s ease infinite;animation-delay:calc(3.2s + var(--i)*.55s)}
    .f-in .dg-btn{animation:dgpress 10s ease infinite}
    .f-in .dg-fld{animation:dgfld 10s ease infinite}
  }
  @keyframes tlnode{0%{background:transparent}6%,88%{background:var(--c)}96%,100%{background:transparent}}
  @keyframes tlline{0%,4%{transform:scaleY(0)}12%,88%{transform:scaleY(1)}96%,100%{transform:scaleY(0)}}
  @keyframes tltile{0%,44%{filter:saturate(.15) brightness(.55);box-shadow:none}54%,90%{filter:none;box-shadow:0 0 2cqw -.8cqw var(--c)}100%{filter:saturate(.15) brightness(.55);box-shadow:none}}
  @keyframes dgpress{0%,18%{transform:none;box-shadow:none}22%{transform:scale(.92)}28%{transform:none;box-shadow:0 0 0 .9cqw color-mix(in srgb,var(--c) 30%,transparent)}40%,100%{transform:none;box-shadow:none}}
  @keyframes dgfld{0%,4%{border-color:rgba(255,255,255,.18)}8%,20%{border-color:var(--c)}30%,100%{border-color:rgba(255,255,255,.18)}}
  `);

  const dgm = kind => {
    if (kind === "flow") {
      const rows = [["Brand Studio", 80], ["Marketing", 55], ["Social", 38], ["Agency", 22]];
      return `<div class="dg" role="img" aria-label="Acme IT service management and FinOps tools call the Quota management API in bulk and real time to set GenAI quotas per team">
        <div class="dg-src"><div class="dg-n"><small>ACME</small>IT service management</div><div class="dg-n"><small>ACME</small>FinOps tools</div></div>
        <div class="dg-ar"><i></i><i></i></div>
        <div class="dg-api"><b>Quota management API</b><small>bulk \u00b7 real time</small></div>
        <div class="dg-ar acc"><i></i><i></i></div>
        <div class="dg-q"><h5>GenAI quotas</h5>${rows.map((r, i) => `<div class="dg-r" style="--w:${r[1]}%;--i:${i}"><span>${r[0]}</span><u><em></em></u></div>`).join("")}</div>
      </div>`;
    }
    if (kind === "trace") {
      const R = [["Prompt", "Firefly Web", "\u201cSpring florals, soft light\u201d"], ["Generated", "Firefly Web", "Partner model"], ["Edited", "Photoshop", "Generative Fill"], ["Edited", "Express", "Text and resize"], ["Final asset", "Express", "Exported"]];
      return `<div class="dg" role="img" aria-label="Traceability timeline for one asset, from prompt in Firefly Web through edits in Photoshop and Express to the final exported asset">
        <div class="dg-asset"><div class="dg-tile">Asset</div><b>Spring_campaign_v3</b><small>Final asset \u00b7 Express</small></div>
        <div class="dg-tl"><h5>Traceability</h5>${R.map((r, i) => `<div class="tl-r" style="--i:${i}"><i></i><b>${r[0]}</b><em>${r[1]}</em><span>${r[2]}</span></div>`).join("")}</div>
      </div>`;
    }
    if (kind === "report") {
      const rows = [["Firefly Video"], ["Veo 3.1"], ["Sora 2"]], ids = ["0b8990f7-810c-3a\u2026", "fd7945be-413b-371\u2026", "1cf0be7b-7503-375\u2026"];
      return `<div class="dg" role="img" aria-label="Create a content log report for a date range, then get a spreadsheet listing the prompt, model and item ID of each generation">
        <div class="dg-modal"><h5>Create report</h5><small>Date range</small><div class="dg-fld">10/21/2026 \u2013 10/28/2026</div><span class="dg-btn">Create</span></div>
        <div class="dg-ar acc"><i></i><i></i></div>
        <div class="dg-sheet"><h5>ContentLogs_2026-07-13</h5>
          <div class="sr hd" style="--i:0"><span>Prompt</span><span>Model Name</span><span>Item ID</span><span>Product</span></div>
          ${rows.map((r, i) => `<div class="sr" style="--i:${i + 1}"><span>Generate a video of birds and butterfly fighting for a flower</span><span>${r[0]}</span><span>urn:aaid:sc:AP:${ids[i]}</span><span>Firefly</span></div>`).join("")}
        </div>
      </div>`;
    }
    const L = [
      `<span class="k">"product"</span>: {`, `  <span class="k">"name"</span>: <span class="s">"All Apps \u2013 Edition 4"</span>,`, `  <span class="k">"application"</span>: <span class="s">"Firefly"</span>,`,
      `  <span class="k">"currentLicensesTotal"</span>: <span class="n">10</span>,`, `  <span class="k">"currentLicensesAssigned"</span>: <span class="n">1</span>,`, `  <span class="k">"creditsAvailablePerUserPerMonth"</span>: <span class="n">4000</span>`,
      `},`, `<span class="k">"usage"</span>: {`, `  <span class="k">"totalInteractions"</span>: <span class="n">5</span>,`, `  <span class="k">"totalCreditsConsumed"</span>: <span class="hl n">8125</span>`, `}`];
    return `<div class="dg" role="img" aria-label="Quota management API returns live usage data, such as total credits consumed, that feeds Acme's own tools">
      <div class="dg-code">${L.map((l, i) => `<span style="--i:${i}">${l}</span>`).join("\n")}</div>
      <div class="dg-ar acc"><i></i><i></i></div>
      <div class="dg-gauge"><h5>Live usage</h5><div class="dg-big"></div><small>credits consumed</small><div class="dg-spark">${[30, 48, 62, 80, 100].map((h, i) => `<i style="--h:${h}%;--i:${i}"></i>`).join("")}</div></div>
    </div>`;
  };

  GJ.dgm = dgm;
  if (GJ.noFlip) return;
  GJ.mount({
    story(el) {
      el.innerHTML = GJ.storyHead("Scroll through Dana's journey.", "The story holds still while the product moves. Each scene shows the capability, the moment it matters, and the value it delivers.") +
        `<div class="wrap f-grid">
          <aside class="f-pin" id="fpin">
            <div class="f-copies">${D.steps.map(s => GJ.copy(s)).join("")}</div>
            <div class="f-rail" id="frail">${D.steps.map(s => `<button data-s="${s.n}" style="--c:var(--${s.pillar})" aria-label="${s.title}">${s.n}<span>${s.cap}</span></button>`).join("")}</div>
          </aside>
          <div>${D.steps.map(s => `<section class="f-group${s.imgs.length > 1 ? " multi" : ""}" data-n="${s.n}" style="--c:var(--${s.pillar})"><div class="f-brk"><i></i></div>${s.imgs.map((u, i) => `
            <div class="f-shot${s.small && s.small[i] ? " sm" : ""}${u.startsWith("d:") ? " dgm" : ""}" data-n="${s.n}">
              <div class="f-tag">${s.names ? s.names[i] : s.cap}</div>
              <div class="f-card"><div class="f-frame">${u.startsWith("d:") ? dgm(u.slice(2)) : s.loops && s.loops[i] ? s.loops[i].map((l, k) => `<img class="f-lp${k ? "" : " on"}" src="${l}" alt="${s.cap} screen ${k + 1}">`).join("") : `<img src="${u}" alt="${s.cap} screenshot ${i + 1}">`}<div class="f-glare"></div></div>
                <div class="f-who">${(s.whos ? [].concat(s.whos[i]) : s.who).map(w => `<span><img src="${PE[w].img}" alt=""><b>${PE[w].name}</b>${PE[w].role}</span>`).join("")}</div></div>
            </div>`).join("")}${s.demo ? `<a class="f-demo" href="${s.demo.url}" target="_blank" rel="noopener">${s.demo.label}<span aria-hidden="true">\u2197</span></a>` : ""}</section>`).join("")}</div>
        </div>`;
      const copies = $$(".f-copies>.sx"), rail = $$("#frail button"), shots = $$(".f-shot"), groups = $$(".f-group");
      let last = -1;
      GJ.goStep = n => groups[n - 1].scrollIntoView({ block: "start" });
      rail.forEach(b => b.onclick = () => GJ.goStep(+b.dataset.s));

      const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && e.target.classList.add("f-in")), { rootMargin: "0px 0px -25% 0px" });
      shots.forEach(s => io.observe(s)); $$(".f-brk").forEach(s => io.observe(s));

      const loops = $$(".f-frame").filter(f => f.querySelector(".f-lp+.f-lp"));
      if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
        setInterval(() => loops.forEach(f => {
          if (!f.closest(".f-shot").classList.contains("f-in")) return;
          const im = [...f.querySelectorAll(".f-lp")], k = im.findIndex(x => x.classList.contains("on"));
          im[k].classList.remove("on"); im[(k + 1) % im.length].classList.add("on");
        }), 2800);
      }

      GJ.onScroll(() => {
        let best = 0, bd = 1e9;
        shots.forEach((s, i) => { const r = s.getBoundingClientRect(), d = Math.abs(r.top + r.height / 2 - innerHeight / 2); if (d < bd) { bd = d; best = i; } });
        const idx = +shots[best].dataset.n - 1;
        if (idx === last) return;
        last = idx;
        const st = D.steps[idx];
        cur = st.n;
        copies.forEach((c, i) => { c.classList.toggle("on", i === idx); c.classList.toggle("past", i < idx); });
        rail.forEach((b, i) => { b.classList.toggle("on", i === idx); b.classList.toggle("done", i < idx); });
        $("#frail").style.setProperty("--p", idx / (D.steps.length - 1));
      });
    }
  });
})();
