/* Preview-only toggle between the two CE storytelling options. Remove when one is chosen. */
(function () {
  const opts = [["Option 1", "index.html"], ["Option 2", "v2.html"]];
  const here = location.pathname.split("/").pop() || "index.html";
  const css = document.createElement("style");
  css.textContent = `.opt-tg{position:fixed;right:20px;bottom:16px;z-index:90;display:flex;align-items:center;gap:4px;padding:5px;border-radius:99px;background:rgba(18,19,22,.82);border:1px solid rgba(255,255,255,.18);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);font:700 13px/1 "Source Sans 3",system-ui,sans-serif;box-shadow:0 8px 30px rgba(0,0,0,.4)}
.opt-tg span{padding:0 8px 0 10px;color:#6b6b76;letter-spacing:.08em;text-transform:uppercase;font-size:11px}
.opt-tg a{text-decoration:none;padding:8px 14px;border-radius:99px;color:#a3a3ad;transition:color .2s,background .2s}
.opt-tg a:hover{color:#fff}
.opt-tg a.on{background:#fff;color:#000}
@media(max-width:640px){.opt-tg{right:12px;bottom:12px}.opt-tg span{display:none}}`;
  document.head.appendChild(css);
  const nav = document.createElement("nav");
  nav.className = "opt-tg";
  nav.setAttribute("aria-label", "Story options (preview only)");
  nav.innerHTML = `<span>Story</span>` + opts.map(([t, u]) => `<a href="${u}"${u === here ? ' class="on" aria-current="page"' : ""}>${t}</a>`).join("");
  document.body.appendChild(nav);
})();
