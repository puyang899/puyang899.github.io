/* Connected Enterprise v2: content overlay on data.js. Loaded after data.js, before common-v2.js.
   Video slots: any step image may be .mp4 / .webm / .gif. Walkthroughs: D.walkthroughs (full-width video after each phase's last step). */
(function () {
  const D = window.DATA;

  D.headline = ["Connecting orgs into", "one AI-ready platform."];
  D.lead = "Large enterprises often manage their Adobe products across separate organizations, for good reasons. But their people pay the price: a separate profile in every org. I led design for Connected Enterprise across three phases, from an expert-led pilot to AI-assisted self-serve to one unified admin platform.";

  /* Placeholders marked "XX" / "#" are to be filled in by Pu */
  D.roleStrip = [
    ["Project info", ["20XX - Present", "Adobe Design", "Location TBD"]],
    ["Teammates", ["# Product Managers", "# Engineers", "UX Research partner", "Dozens of product teams"]],
    ["My role", "Staff designer and design lead across all three phases. I owned the admin and end-user experience and the AI interaction model, working closely with product, engineering and research."]
  ];

  D.problem = {
    statement: "Admins need separate orgs. Users need one place to work.",
    lead: "Each org keeps its own users, contracts and policies, which is exactly what admins want. But anyone who works across orgs gets a separate profile in each, and their files, assets and access split with it.",
    pains: [
      ["Workflow friction", "Users switch profiles to move between Express, Creative Cloud, GenStudio and AEM."],
      ["Storage fragmentation", "Each profile has its own storage, so files get scattered and collaboration stalls."],
      ["Escalated to the top", "Executives at key enterprise customers raised it directly. Their content supply chains depend on a fix."]
    ],
    mapIntro: "Here is what that looks like for Bert, a designer whose company runs three Adobe orgs."
  };

  D.whyOrder = null;
  D.researchV2 = {
    lead: "Before Phase 1 shipped, UX research and I tested the rules, rollout states and Figma prototypes with enterprise admins. They wanted a simpler setup, but not at the cost of control or a way back.",
    meta: [["8", "enterprises"], ["16", "sessions total"], ["2", "advisory board workshops"]],
    customers: [
      ["workday", "Workday", 1.45], ["coca-cola", "The Coca-Cola Company", 1.1], ["thermofisher", "Thermo Fisher Scientific", 1.1], ["@MIG", "Multi Image Group"],
      ["volkswagen", "Volkswagen Group", 1.0], ["eon", "E.ON", .95], ["@WPP", "WPP"], ["@NSW Education", "NSW Department of Education"]
    ],
    loved: [
      { q: "It is just going to be so significant for our users. I cannot wait!", d: "Straight into a pilot with early enterprise customers.", who: ["amy","Amy","System admin"] },
      { q: "Each console keeps its own contracts, projects and products.", d: "Only the profile is unified. Admin control stays the same.", alt: true },
      { q: "I think that's a very good idea to have that level of refinement.", d: "Separate sharing for internal and external audiences." }
    ],
    feared: [
      { q: "I need to feel confident I can go back if it doesn't turn out as expected.", d: "Test mode, batches, preview before consent, and undo.", who: ["ethan","Ethan","Global admin"], alt: true },
      { q: "Can we get a list of all the unsupported products?", d: "Impacted-feature banners, with risk shown next to benefit." },
      { q: "I would never want to manage this at an individual level. That is not scalable.", d: "Batches and groups, then the assistant handles scale." }
    ]
  };


  D.designPrinciples = [
    { t: "End users never feel the walls", d: "One person, one profile, one place for their work, no matter how many orgs sit behind it.", ic: "user", c: "gov" },
    { t: "Admins stay in control", d: "Boundaries, contracts and access stay with each org. Connecting is staged and opt-in.", ic: "shield", c: "pro" },
    { t: "AI proposes, people decide", d: "Admins state intent. The assistant previews the result, shows risk next to benefit, and nothing happens without a yes.", ic: "ai", c: "vis", ai: true },
    { t: "Reversible by default", d: "Pre-analysis, test mode, batches and undo. Trust grows one step at a time.", ic: "undo", c: "com" }
  ];

  D.phaseIntro = {
    gov: { goal: "Prove the value safely, with Adobe experts running setup beside the admin.", who: ["ethan", "amy", "bert"], pr: [1, 2, 4] },
    vis: { goal: "Put the expert inside the product, so admins can set it up themselves without the anxiety.", who: ["ethan"], pr: [3, 4] },
    com: { goal: "One platform and one permission model, so self-serve and AI scale across every cloud.", who: ["amy", "ethan"], pr: [1, 2] }
  };

  D.personas.forEach(p => {
    p.need = { bert: "Needs: open a shared brand and find his own work, without switching profiles.", amy: "Needs: keep her org's rules intact, and know what changes before it does.", ethan: "Needs: connect the whole hierarchy without an expert and without surprises." }[p.id];
  });

  D.acmeV2 = {
    title: "Meet Acme Corporation.",
    lead: "A fictional enterprise with two Adobe orgs, Marketing and Creative. Bert works across both. Amy and Ethan keep them running.",
    stats: [["2", "Adobe orgs, kept separate"], ["2", "profiles for one Bert"]],
    voices: [
      { id: "bert", tag: "End user problem", q: "Why do I have to switch profiles just to find my own files?" },
      { id: "amy", tag: "Admin need", q: "Unify the profile, but don't touch my org's rules." },
      { id: "ethan", tag: "Global admin need", q: "Connect the whole company without an expert, and without surprises." }
    ]
  };

  D.impact = {
    lead: "Early enterprise customers are already running on it. Here is what the pilot rollout shows so far.",
    stats: [
      [2000, "+", "users now work with one profile"],
      [10, "", "enterprise customers in the pilot"],
      [1400, "+", "users at one global enterprise, across 21 groups"],
      [800, "+", "users unified in a single two-day rollout"]
    ],
    logos: [
      ["volkswagen", "Volkswagen Group", 1.0], ["kpmg-mono", "KPMG", 1.05], ["thermofisher", "Thermo Fisher Scientific", 1.15], ["costco-mono", "Costco", .95],
      ["redhat", "Red Hat", 1.0], ["medtronic", "Medtronic", .85], ["sandisk", "SanDisk", .75], ["eon", "E.ON", .85],
      ["@Stagwell", "Stagwell", 1], ["@Cetera", "Cetera", 1]
    ],
    kpis: [
      { k: "Pilot customers onboarded", target: "All target pilot customers", now: "10 enterprises live, more in discovery", st: "Met", big: "10", label: "enterprises live, with more in discovery" },
      { k: "Time to unify a profile", target: "Under 2 minutes at p95", now: "800+ users unified in a two-day rollout", st: "Met", big: "<2", unit: "mins", label: "to unify a profile, with 800+ users unified in a two-day rollout" },
      { k: "Consolidation errors", target: "As close to zero as possible", now: "Largest rollout, 21 groups, finished smoothly", st: "Met", big: "21", unit: "groups", label: "in the largest rollout, which finished smoothly" },
      { k: "Customer satisfaction", target: "Positive pilot feedback", now: "Pilots are asking to expand. No repeat sign-in.", st: "Met", big: "1", unit: "sign-in", label: "for every user, and pilot customers are asking to expand" }
    ],
    next: [
      ["Fewer support tickets", "per customer, quarter over quarter"],
      ["No Adobe expert needed", "admins set it up themselves in Phase 2"]
    ]
  };

  D.closing = "Phase 1 proved the value with real customers. Phase 2 makes it self-serve with an assistant admins can trust. Phase 3 makes it last, with one platform for every admin. Connected Enterprise took administration from expert-driven operations to an AI-ready platform.";

  // Research beat (step 3) moves into its own section; index-v2.js skips it
  D.skipSteps = [3];

  // Staged enablement: copy matches the new screenshots
  D.steps.forEach(st => { if (st.title !== "Staged enablement") return;
    st.title = "Adobe at their side, one step at a time";
    st.cap = "Five steps, one gate";
    st.line = "Early steps can be undone. Later steps can't. The UI makes that line clear.";
    st.story = "Adobe specialists turn it on with the customer's admin in five steps, from a pre-analysis report to all users. Global admins see it enabled on the org. System admins get a notice and can see which users are now unified.";
    st.lens = "She's told her org is now connected, and can see Bert's unified profile."; });
  // Bert's shot: projects from every org in one place
  D.steps.forEach(st => { const i = (st.imgs || []).indexOf("assets/express-brands-shared.jpg");
    if (i > -1) { st.imgs[i] = "assets/ce-bert-projects.jpg"; st.names[i] = "Bert sees his projects from every org in one place"; } });
  // Amy's shot: the Connected Enterprise enabled notice
  D.steps.forEach(st => { const i = (st.imgs || []).indexOf("assets/impacted-features.jpg");
    if (i > -1) { st.imgs[i] = "assets/ce-enabled-amy.jpg"; st.names[i] = "System admin: notified that her org is now part of a Connected Enterprise";
      st.imgs.splice(i + 1, 0, "assets/ce-unified-bert.jpg"); st.names.splice(i + 1, 0, "System admin: Bert's user detail shows his unified profile");
      st.whos.splice(i + 1, 0, "amy"); } });
  D.steps.forEach(st => { const i = (st.imgs || []).indexOf("assets/gac-visual.jpg");
    if (i > -1 && st.whos && st.whos[i] === "ethan") { st.imgs[i] = "assets/ce-enabled-ethan.jpg"; st.names[i] = "Global admin: Connected Enterprise shown as enabled on the org"; } });
  // Phase 2: Ethan's AI screens replace the earlier shots (diagram stays first)
  const aiShots = {
    "d:intentflow": [["assets/ce-ai-ask.jpg", "Ethan describes the hierarchy he wants"],
                     ["assets/ce-ai-hierarchy.jpg", "The assistant drafts the org hierarchy for review"]],
    "d:demo": [["assets/ce-ai-report.jpg", "A pre-analysis report with benefits, impacts and confidence"],
               ["assets/ce-ai-bert-impact.jpg?v=2", "Ethan asks about Bert and sees the benefit, risk and confidence"]] };
  D.steps.forEach(st => { const a = aiShots[(st.imgs || [])[0]]; if (!a) return;
    st.imgs = [st.imgs[0], ...a.map(x => x[0])]; st.names = [st.names[0], ...a.map(x => x[1])];
    st.whos = [st.whos[0], ...a.map(() => "ethan")]; });
  // Preview before consent: drop the interactive demo, keep the screens
  D.steps.forEach(st => { if ((st.imgs || [])[0] !== "d:demo") return;
    st.imgs.shift(); st.names.shift(); st.whos.shift(); delete st.demo;
    st.story = st.story.replace(/\s*Try it yourself\.?/, ""); });
  // Trust: the admin quote moves into Ethan's chip
  D.steps.forEach(st => { const i = (st.imgs || []).indexOf("d:quote9"); if (i < 0) return;
    st.imgs.splice(i, 1); st.names.splice(i, 1); st.whos.splice(i, 1);
    st.lens = "\u201c" + D.quotes[9].text.replace(/^[\u201c"]|[\u201d"]$/g, "") + "\u201d";
    st.story = "Consumer AI ships capability and earns trust later. Enterprise AI must earn trust first, or it never gets past security review. So every change follows the same loop: intent, preview, consent, undo."; });
  // Encode the expert folds into Intent: skip it and carry its quote forward
  D.steps.forEach(st => { if ((st.imgs || [])[0] === "d:quote6") D.skipSteps.push(st.n); });
  D.steps.forEach(st => { if (st.title !== "Intent, not configuration") return;
    st.line = "Say what you want. The assistant does the setup.";
    st.story = "Setup used to need an Adobe expert and a dozen manual steps. Now Ethan just asks, for example for an Acme HQ hierarchy by region. The assistant drafts it on the canvas, and he edits and submits.";
    st.lens = "\u201cDo we have to do this manually?\u201d Not anymore. He just asks."; });
  D.steps.forEach(st => { if (st.cap !== "Unified console") return;
    const k = st.imgs.indexOf("assets/today-ac.jpg"); if (k < 0) return;
    ["imgs", "names", "whos"].forEach(f => st[f].splice(k, 1));
    st.imgs = st.imgs.map(x => x === "assets/unified-wire.jpg" ? "d:unify" : x);
    const r = st.imgs.indexOf("d:roles"); if (r >= 0) ["imgs", "names", "whos"].forEach(f => st[f].splice(r, 1));
    const u = st.imgs.indexOf("d:unify"); st.names[u] = "One shell, a view for each admin role"; st.whos[u] = null; });
  // Phase 3 copy: fuller phase line, tighter step story, Ethan and Amy share the lens
  D.pillars.forEach(p => { if (p.id === "com") p.value = "One console and one permission model. Every admin gets a view shaped to their role."; if (p.id === "vis") p.value = "Admins say what they want. An assistant does the setup, in the open and only with their approval."; });
  D.steps.forEach(st => { if (st.cap !== "Unified console") return;
    st.title = "One platform, a view per role";
    st.line = "One front door for every admin, and the assistant works on every floor.";
    st.story = "Admins still bounced between the Global Admin Console, the Admin Console and product surfaces. I defined one model for permissions, ownership and policies across every cloud, then built one shell where each role gets its own view. The AI moves in natively, on the same trust model.";
    st.pids = ["ethan", "amy"];
    st.lens = "Ethan oversees every org from one console. Amy sees only what her role needs: her org's users, identity and settings."; });
  // Walkthroughs play full width after each phase's last step; drop the Phase 3 placeholder slot
  D.steps.forEach(st => { if (st.cap !== "Unified console") return;
    const k = st.imgs.findIndex(x => x.startsWith("ph:")); if (k >= 0) ["imgs", "names", "whos"].forEach(f => st[f].splice(k, 1)); });
  D.walkthroughs = {
    vis: { src: "assets/ce-phase2.mp4", rate: 1.75, eyebrow: "Walkthrough \u00b7 Phase 2", title: "From one sentence to a connected enterprise", sub: "Ethan describes the hierarchy he wants. The assistant drafts it, previews the impact, and waits for his approval." },
    com: { src: "assets/ce-phase3.mp4", rate: 1.5, eyebrow: "Walkthrough \u00b7 Phase 3", title: "One console, every admin", sub: "The unified Admin Console, end to end: one place to sign in, with a view shaped for each admin\u2019s role." }
  };
})();
