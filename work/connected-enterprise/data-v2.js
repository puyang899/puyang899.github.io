/* Connected Enterprise v2: content overlay on data.js. Loaded after data.js, before common-v2.js.
   Video slots: any step image may be .mp4 / .webm / .gif. Planned walkthroughs:
   - Phase 2 (step 8): AI preview-before-consent walkthrough
   - Phase 1 (step 4/5): self-serve / staged enablement walkthrough */
(function () {
  const D = window.DATA;

  D.headline = ["Connecting orgs into", "one AI-ready platform."];
  D.lead = "Big companies split Adobe into separate organizations on purpose. The people doing the work pay for it, with a profile for every org. I led design for Connected Enterprise across three phases: a pilot run by Adobe experts, then AI-assisted self-serve, then one unified admin platform.";

  D.roleStrip = [
    ["My role", "Staff designer, design lead for the platform"],
    ["Scope", "Admin and end-user experience, staged enablement, AI interaction model"],
    ["Partners", "Product, engineering, UX research, dozens of product teams"],
    ["Status", "Phase 1 shipped · Phase 2 validated · Phase 3 in progress"]
  ];

  D.problem = {
    statement: "Admins want to manage separately, without limiting end users' cross-org work.",
    lead: "Enterprises keep separate Adobe organizations for legal, budget and compliance reasons. That's healthy for admins. But a person who works in two orgs gets two profiles, and every workflow that crosses the boundary breaks.",
    pains: [
      ["Workflow friction", "Users switch profiles to move between Express, Creative Cloud, GenStudio and AEM."],
      ["Storage fragmentation", "Each profile has its own storage, so files get scattered and collaboration stalls."],
      ["Escalated to the top", "Executives at key enterprise customers escalated it. Content supply chains depend on fixing it."]
    ],
    hard: "Why it's hard: connecting orgs is a high-stakes, partly irreversible change to identity, storage and licensing for every user."
  };

  D.researchV2 = {
    lead: "I partnered with UX research on concept testing before Phase 1 shipped. We walked enterprise admins through the rules, the rollout states, and Figma prototypes of the admin and end-user experiences.",
    method: [
      ["Concept testing", "Two sessions with each enterprise admin, using concept slides and Figma prototypes"],
      ["Advisory board", "Two workshops with the customer advisory board"],
      ["Field teams", "Sounding-board sessions with account and solution teams"],
      ["Limitation", "We tested with admins only. End users come next."]
    ],
    useCases: [
      ["Consoles split by product", "Each console has expert admins for its own products. They don't want that structure to limit what end users can do."],
      ["Consoles split for legal reasons", "Businesses must stay separate, but a central team still provides assets across all of them."]
    ],
    findings: [
      { t: "Huge relief for end users", q: "It is just going to be so significant for our users. I cannot wait!", d: "We moved straight into a pilot with early enterprise customers.", ph: "Phase 1" },
      { t: "Keep admin boundaries", q: "Contracts, projects and products stay with each console.", d: "Admins keep control. Only the profile is unified, and access stays the same.", ph: "Principle", alt: true },
      { t: "Fear of no way back", q: "Participants need to feel confident they can go back if it doesn't turn out as expected.", d: "Test mode, batches, a preview before consent, and undo.", ph: "Phases 1 & 2", alt: true },
      { t: "Unsupported products are the top risk", q: "Can we get a list of all the unsupported products?", d: "Impacted-feature banners, and risk shown next to benefit.", ph: "Phases 1 & 2" },
      { t: "Manual doesn't scale", q: "I would never want to manage this at an individual level. That is not scalable.", d: "Batches and groups in Phase 1. The assistant handles scale in Phase 2.", ph: "Phase 2" },
      { t: "\u201cMesh\u201d meant nothing", q: "No one would understand the word \u201cmesh\u201d. It would have to be learned.", d: "Renamed it Connected Enterprise and used plain-language labels.", ph: "Naming", alt: true }
    ],
    validated: ["Connected Enterprise indicators", "Unified-profile indicator", "First sign-in notification", "Unified view of assets", "No profile picker for admins", "Batch consolidation"]
  };

  D.statusTags = { gov: "Shipped", vis: "Designed & validated", com: "In progress" };

  D.designPrinciples = [
    { t: "End users never feel the walls", d: "One person, one profile, one place for their work.", ph: ["gov", "com"] },
    { t: "Admins keep control", d: "Boundaries, contracts and access stay with each org. Connecting is staged and opt-in.", ph: ["gov", "com"] },
    { t: "Intent, preview, consent", d: "Admins say what they want. The system shows the result first, and nothing consequential happens without a yes.", ph: ["vis"] },
    { t: "Risk next to benefit", d: "Every recommendation shows what could go wrong and how confident the system is.", ph: ["gov", "vis"] },
    { t: "Reversible by default", d: "Pre-analysis, test mode, batches and undo. Trust grows one step at a time.", ph: ["gov", "vis"] }
  ];

  D.phaseIntro = {
    gov: { goal: "Prove the value safely, with Adobe experts running setup beside the admin.", who: ["ethan", "amy", "bert"], pr: [1, 2, 5] },
    vis: { goal: "Put the expert inside the product, so admins can set it up themselves without the anxiety.", who: ["ethan"], pr: [3, 4, 5] },
    com: { goal: "One platform and one permission model, so self-serve and AI scale across every cloud.", who: ["amy", "ethan"], pr: [1, 2] }
  };

  D.personas.forEach(p => {
    p.need = { bert: "Needs: open a shared brand and find his own work, without switching profiles.", amy: "Needs: keep her org's rules intact, and know what changes before it does.", ethan: "Needs: connect the whole hierarchy without an expert and without surprises." }[p.id];
  });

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
      { k: "Pilot customers onboarded", target: "All target pilot customers", now: "10 enterprises live, with more in discovery", lvl: 1 },
      { k: "Time to unify one profile", target: "Under 2 minutes (p95)", now: "800+ users unified in a two-day rollout", lvl: 1 },
      { k: "Users hit by consolidation errors", target: "As close to zero as possible", now: "The largest rollout, 21 groups, finished smoothly", lvl: 1 },
      { k: "Customer satisfaction", target: "Positive feedback from pilots", now: "Pilots want to expand. Apps work with no repeat sign-in.", lvl: 1 },
      { k: "Issues caught before execution", target: "Catch problems in the dry run, not in production", now: "Pre-analysis flags unsupported products and ineligible users up front. It's the seed of the AI readiness score.", lvl: .7 }
    ],
    next: "Next goals: fewer support tickets per customer over time, and setup that no longer needs an Adobe expert."
  };

  D.closing = "Phase 1 proved the value with real customers. Phase 2 makes it self-serve with an assistant admins can trust. Phase 3 makes it last, with one platform for every admin. Connected Enterprise took administration from expert-driven operations to an AI-ready platform.";

  // Research beat (step 3) moves into its own section; index-v2.js skips it
  D.skipSteps = [3];
})();
