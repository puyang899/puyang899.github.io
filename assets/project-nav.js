/* Project navigation: Previous / Next pills + "More projects" thumbnail strip.
   Used by every case study under work/. Order and names mirror the home page cards. */
(function () {
  var PROJECTS = [
    ["connected-enterprise", "Adobe", "AI-assisted Connected Enterprise", 1],
    ["genai-journey", "Adobe", "GenAI Adoption & Governance", 1],
    ["microsoft-azure-and-google-sync", "Adobe", "Automated User Sync from Microsoft and Google"],
    ["decision-support-for-cancer-treatment", "Siemens Healthcare", "AI-assisted Cancer Treatment Support", 1],
    ["helx-touch", "Siemens Healthcare", "HELX Ultrasound System with Touch"],
    ["adobe-global-admin-console", "Adobe", "Global Admin Console"],
    ["bluemix", "IBM Cloud", "IBM Bluemix Mobile App"],
    ["ibm-cloud-manager", "IBM Cloud", "IBM Cloud Manager with OpenStack"],
    ["photo-turntable", "Early Work", "Photo-turntable"],
    ["message-in-the-bottle", "Early Work", "Message in a Bottle"],
    ["sharestory", "Early Work", "History Learning App for Kids"],
    ["work-collection", "Archive", "Other projects"]
  ];

  var me = document.currentScript;
  var root = me ? new URL("../", me.src).href : "../../";
  var m = location.pathname.match(/\/work\/([^\/]+)/);
  var cur = m ? m[1] : "";
  var idx = -1;
  for (var i = 0; i < PROJECTS.length; i++) if (PROJECTS[i][0] === cur) idx = i;
  if (idx < 0) return;

  var n = PROJECTS.length;
  var prev = idx > 0 ? PROJECTS[idx - 1] : null, next = idx < n - 1 ? PROJECTS[idx + 1] : null;
  var esc = function (s) { return s.replace(/&/g, "&amp;").replace(/</g, "&lt;"); };
  var href = function (p) { return root + "work/" + p[0] + "/"; };
  var arrow = function (d) {
    return '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="' + (d < 0 ? "M12.5 4.5L7 10l5.5 5.5" : "M7.5 4.5L13 10l-5.5 5.5") + '"/></svg>';
  };

  var html =
    '<section class="pn" aria-label="Project navigation">' +
    '<div class="pn-panel"><div class="pn-in">' +
      '<div class="pn-head"><span class="pn-kicker">Keep exploring</span><h2 class="pn-eyebrow">More <span>projects</span></h2></div>' +
      '<ul class="pn-grid">' +
        PROJECTS.map(function (p, i) {
          var on = i === idx;
          return '<li><a class="pn-card' + (on ? " on" : "") + '" href="' + href(p) + '" aria-label="' + esc(p[2]) + (on ? ' (current project)' : "") + '"' + (on ? ' aria-current="page"' : "") + '>' +
            '<span class="pn-img"><img src="' + root + 'assets/project-thumbs/' + p[0] + '.jpg?v=3" alt="" loading="lazy" decoding="async" width="500" height="400">' +
            (on ? '<span class="pn-cur" aria-hidden="true"><i></i>Current</span>' : '') +
            (p[3] ? '<span class="pn-ai" aria-hidden="true"><svg viewBox="0 0 16 16"><path d="M8 0c.5 4.2 3.3 7 8 8-4.7 1-7.5 3.8-8 8-.5-4.2-3.3-7-8-8 4.7-1 7.5-3.8 8-8z"/></svg><b>AI</b></span>' : '') +
            '<span class="pn-ov" aria-hidden="true"><small>' + esc(p[1]) + (p[3] ? ' · AI' : '') + '</small>' + esc(p[2]) + '</span></span></a></li>';
        }).join("") +
      '</ul>' +
    '</div></div><div class="pn-in">' +
      '<nav class="pn-bar" aria-label="Previous and next project">' +
        (prev ? '<a class="pn-pill pn-prev" href="' + href(prev) + '" rel="prev" title="' + esc(prev[2]) + '" aria-label="Previous project: ' + esc(prev[2]) + '">' + arrow(-1) + '<span>Previous project</span></a>' : '') +
        (next ? '<a class="pn-pill pn-next" href="' + href(next) + '" rel="next" title="' + esc(next[2]) + '" aria-label="Next project: ' + esc(next[2]) + '"><span>Next project</span>' + arrow(1) + '</a>' : '') +
      '</nav>' +
    '</div></section>';

  // Stretch the nav to the full window when it is mounted inside a padded wrapper.
  function bleed(el) {
    if (!el) return;
    var fit = function () {
      el.style.marginLeft = el.style.width = "";
      var vw = document.documentElement.clientWidth, left = el.getBoundingClientRect().left;
      if (el.offsetWidth < vw - 1) { el.style.width = vw + "px"; el.style.marginLeft = -left + "px"; }
    };
    fit();
    window.addEventListener("resize", fit);
  }

  function mount() {
    if (document.querySelector(".pn")) return true;
    var slot = document.getElementById("pn-mount");
    if (slot) { slot.innerHTML = html; bleed(slot.querySelector(".pn")); return true; }
    var foot = document.querySelector("footer.site-copy");
    if (foot) { foot.insertAdjacentHTML("beforebegin", html); bleed(foot.previousElementSibling); return true; }
    return false;
  }
  if (!mount()) document.addEventListener("DOMContentLoaded", function () {
    if (!mount()) document.body.insertAdjacentHTML("beforeend", html);
  });
})();
