window.DATA = {
  pillars: [
    { id: "gov", name: "Governance", tag: "Control who can access what", color: "#6d7bff",
      value: "Say yes to GenAI, without losing control.",
      body: "Enterprises need to define and enforce who can use GenAI capabilities, and where. Fine-grain access, spending limits and streamlined approval for third-party models put admins in charge without becoming a bottleneck.",
      outcomes: ["No surprise overages", "Right models for the right people", "Creatives never hit a dead end"],
      features: ["Fine-grain controls", "Quota management", "Model access requests"] },
    { id: "vis", name: "Visibility", tag: "See how GenAI is used", color: "#2ec4b6",
      value: "Know who is using what, and what it costs.",
      body: "IT and finance need clear insight into GenAI consumption across the org. Org-level reporting is live today, expanding to third-party models, user-level detail and cost-center reporting.",
      outcomes: ["An answer for the CIO", "Costs mapped to departments", "Ask in plain language"],
      features: ["Org usage reports", "Usage Insights & Trends", "User-level & cost center"] },
    { id: "com", name: "Compliance", tag: "Trust where content comes from", color: "#ee4f9a",
      value: "Prove where AI-generated content came from.",
      body: "Customers need confidence in content provenance across their workflows. Metadata visibility grows into full end-to-end traceability, then coverage across Creative and Document Cloud.",
      outcomes: ["Evidence for Legal", "Prompt-to-file lineage", "Coverage across Adobe apps"],
      features: ["Metadata visibility", "End-to-end traceability", "Prompt-asset observability"] }
  ],

  personas: [
    { id: "dana", name: "Dana", role: "IT Admin", kind: "Admin", img: "assets/dana.png",
      desc: "Owns access, budgets and compliance for Acme's GenAI rollout." },
    { id: "maya", name: "Maya", role: "Designer", kind: "End user", img: "assets/maya.png",
      desc: "Wants to create fast with the best models, without waiting on IT." },
    { id: "marcus", name: "Marcus", role: "CIO", kind: "Stakeholder", img: "assets/marcus.png",
      desc: "Needs to see GenAI usage and cost across the org." },
    { id: "theo", name: "Theo", role: "Legal counsel", kind: "Stakeholder", img: "assets/theo.png",
      desc: "Needs evidence of where AI-generated content came from." }
  ],

  // status: now | beta | h1 | h2 ; tbd = experience not yet defined (internal only)
  steps: [
    { n: 1, title: "Set the guardrails", short: "Guardrails", pillar: "gov", cap: "Fine-grain controls",
      when: "Delivered", status: "now", who: ["dana"],
      line: "Before anyone starts, Dana decides who can use which AI.",
      story: "She controls Firefly access by user, user group or organization, chooses exactly which third-party models each user can reach, builds custom roles, and marks sensitive models as restricted.",
      value: "Say yes to GenAI with control built in.",
      moment: "One screen of users and groups with a clear on/off per model.",
      feeds: [3, 2], imgs: ["assets/s1b.jpg", "assets/s1a.jpg"], names: ["Fine-grain controls", "Create a custom role"] },
    { n: 2, title: "Set the quota", short: "Quota", pillar: "gov", cap: "Quota management (console)",
      when: "H1 FY27", status: "h1", who: ["dana"],
      line: "Dana wants adoption to grow, without surprise overages.",
      story: "In the Admin Console, she allocates, caps and monitors credits per user and user group, across operations, API and shared credits, and custom models.",
      value: "Predictable spend, no surprise overages.",
      moment: "A limit control with a visible \u201cusage versus limit\u201d bar.",
      depends: "Usage reports (step 4)", feeds: [6, 7], imgs: ["assets/s2-new1.png", "assets/s2-new2.png"], names: ["Assign quota", "Quota management"] },
    { n: 3, title: "A user hits a wall", short: "Access request", pillar: "gov", cap: "Third-party model access requests",
      when: "H1 FY27", status: "h1", who: ["maya", "dana"],
      line: "Maya reaches for a model she isn’t approved to use.",
      story: "Instead of a dead end, she selects Request access right inside her workflow, from an always-current model catalog. The request is routed by role to Dana, who approves or rejects it in the Admin Console. Either way, Maya hears back.",
      value: "Creatives keep moving; IT stays in control.",
      moment: "The user never leaves the workflow. Both sides get a clear, timely notification.",
      feeds: [1, 2], imgs: ["assets/s3-new1.png", "assets/s3-new2.png"], names: ["Request access", "Approve access"], whos: ["maya", "dana"] },
    { n: 4, title: "See what is happening", short: "Usage reports", pillar: "vis", cap: "Org-level usage reports",
      when: "Beta now \u00b7 GA H1 FY27", status: "beta", who: ["dana", "maya"],
      line: "CIO Marcus asks the obvious question: who is using what?",
      story: "Dana downloads usage reports covering credits, operations and custom models. The same data flows into Acme’s own tools through Adobe I/O Events, and the Global Admin Console brings every child org into a single report.",
      value: "One trusted source of GenAI usage, in the tools Acme already uses.",
      moment: "Download and automated feed side by side; multi-org view for large hierarchies.",
      hub: true, feeds: [2, 5, 6], imgs: ["assets/s4-a1.png", "assets/s4-b1.png"], loops: [["assets/s4-a1.png", "assets/s4-a2.png?v=2"], ["assets/s4-b1.png", "assets/s4-b2.png?v=2"]], names: ["Usage report in Admin Console", "Usage report in Global Admin Console"], whos: ["dana", "dana"] },
    { n: 5, title: "Just ask", short: "Ask in plain language", pillar: "vis", cap: "Usage Insights & Trends",
      when: "H2 FY27", status: "h2", tbd: true, who: ["dana"],
      line: "Dana stops downloading and reconciling reports. She just asks.",
      story: "In plain language, she asks about license, GenAI, and Sign & Stock usage, such as “Which teams used the most credits last month?”, and gets exact, sourced answers in the Admin Console and Global Admin Console.",
      value: "From reports to answers in seconds.",
      moment: "Trust: every answer shows where its numbers came from.",
      depends: "Usage reports GA (step 4)", feeds: [], imgs: ["assets/s5b-c.jpg", "assets/s5a-c.jpg", "assets/s5c-c.jpg"], names: ["Ask AI assistant", "Usage insights & trends", "Dynamic dashboard"], demo: { label: "Try the demo", url: "https://reporting-aia-for-ac.awesome-sites.corp.adobe.com/iframe.html?id=concept-modalities-cab-conversation-spectrum-charts-assistant-shell--beat-9-spreadsheet&viewMode=story" } },
    { n: 6, title: "Assign accountability", short: "Accountability", pillar: "vis", cap: "User-level & cost center reporting",
      when: "H1 \u2192 H2 FY27", status: "h2", tbd: true, who: ["marcus", "dana"],
      line: "Usage, traced to the person and the department.",
      story: "Dana accepts the terms for user-level data, bringing every report down to individual usage. Later, Marcus sees usage and cost by cost center or department, so he can allocate costs and plan budgets.",
      value: "Costs the CIO can allocate and plan around.",
      moment: "Terms acceptance is a privacy checkpoint, not a click-through.",
      depends: "Usage reports GA; quota (step 2)", feeds: [], imgs: ["assets/s6b-c.jpg"] },
    { n: 7, title: "Scale it", short: "Scale", pillar: "gov", cap: "Quota management (APIs)",
      when: "H2 FY27", status: "h2", tbd: true, who: ["dana"],
      line: "Governance has to keep pace with thousands of users.",
      story: "Acme’s IT and FinOps tools set, adjust and monitor quotas in bulk and in real time, and quota policy plugs straight into existing service management and provisioning.",
      value: "Governance that scales with adoption.",
      moment: "Largely behind the scenes: a connected-systems story, not a new screen.",
      depends: "Console quotas (step 2)", feeds: [], imgs: ["d:flow", "d:live"], names: ["Plug quotas into your own tools", "Live usage back to your systems"] },
    { n: 8, title: "Prove where content came from", short: "Traceability", pillar: "com", cap: "Metadata, traceability, observability",
      when: "Delivered \u2192 H2 FY27", status: "now", tbd: true, who: ["theo", "dana"],
      line: "Theo needs evidence, not assurances.",
      story: "Dana opens Content Logs to see the prompt and model behind every generation, then follows an asset’s full lineage from prompt to final file. Coverage keeps widening across Creative Cloud and Document Cloud.",
      value: "Audit-ready provenance for every generated asset.",
      moment: "A lineage timeline for one asset, from prompt to final file.",
      feeds: [], imgs: ["d:report", "d:trace"], names: ["Create a content log report", "Trace an asset from prompt to final file"], whos: ["dana", ["dana", "theo"]] }
  ],

  // Persona lenses on the same 8 steps. Shared thread: Acme's "Mellow Grind" coffee campaign.
  // Beat fields: n (step), title, line, text, value, imgs ("ph:" = placeholder, "d:" = diagram), names, links [{to, n, text}]
  // Dana's beats fall back to the step copy above; only links are added.
  personaStories: {
    dana: {
      home: "Admin Console", label: "IT admin view",
      hook: "Dana's job is to say yes to GenAI quickly, without losing control.",
      goal: "Give 5,000 creatives the right AI, on budget, with proof.",
      value: "One console to govern access, spend and provenance.",
      beats: [
        { n: 1, links: [{ to: "maya", n: 1, text: "Maya only sees the models Dana approved." }, { to: "theo", n: 1, text: "Theo signs off on which models are restricted." }] },
        { n: 2, links: [{ to: "maya", n: 2, text: "Maya sees her limit in her AI usage panel." }] },
        { n: 3, links: [{ to: "maya", n: 3, text: "The request comes from Maya, inside Firefly." }] },
        { n: 4, links: [{ to: "marcus", n: 4, text: "Dana's report becomes Marcus's answer." }] },
        { n: 5 },
        { n: 6, links: [{ to: "marcus", n: 6, text: "Marcus sees cost by department." }] },
        { n: 7 },
        { n: 8, links: [{ to: "theo", n: 8, text: "Theo gets the evidence trail." }, { to: "maya", n: 8, text: "The asset being traced is Maya's." }] }
      ]
    },
    maya: {
      home: "Firefly", label: "Designer view",
      hook: "Maya is creating Acme's Mellow Grind coffee campaign. The client review is in two weeks.",
      goal: "Create fast with the best models, without waiting on IT.",
      value: "Creatives never hit a dead end.",
      beats: [
        { n: 1, title: "The right models, ready on day one", line: "Maya opens Firefly and starts creating.",
          text: "The models Dana approved are already in her model picker. Restricted ones never show up, so she never has to guess what she is allowed to use.",
          value: "No guesswork, no waiting to get started.",
          imgs: ["assets/maya-picker2.png"], names: ["Approved models in app"],
          links: [{ to: "dana", n: 1, text: "Dana set this up in Admin Console." }] },
        { n: 2, title: "Know her budget", line: "Mid-campaign, Maya checks how much she has left.",
          text: "Her AI usage panel shows credits, operations and custom models against the limits Dana set. No surprises the night before a deadline.",
          value: "Plan the work around a budget she can see.",
          imgs: ["assets/maya-usage-figma.png?v=3"], names: ["AI usage panel in app"],
          links: [{ to: "dana", n: 2, text: "Dana assigned this quota to Brand Studio." }] },
        { n: 3, title: "Ask, don't wait", line: "The hero shot needs a partner model Maya can't use yet.",
          text: "She selects Request access in the model picker and sends the request without leaving Firefly. Dana approves it, Maya gets an email, and the models appear in her picker.",
          value: "From blocked to creating, in the same workflow.",
          imgs: ["assets/maya-request.png", "assets/maya-pending.jpg", "assets/maya-approved2.png", "assets/maya-unlocked2.png"],
          names: ["Request access", "Request sent", "Approved by email", "Partner models unlocked"],
          links: [{ to: "dana", n: 3, text: "Dana approves the request in Admin Console." }] },
        { n: 8, title: "Nothing extra to do", line: "Maya just creates.",
          text: "Each prompt, model and edit is logged as she works across Firefly, Photoshop and Express, so the final campaign asset carries its own history.",
          value: "Provenance without paperwork.",
          imgs: ["d:trace"], names: ["Asset history, captured automatically"],
          links: [{ to: "theo", n: 8, text: "Theo traces this exact asset." }] }
      ]
    },
    marcus: {
      home: "Dashboards & reports", label: "CIO view",
      hook: "The board asks Marcus what Acme is getting for its GenAI spend.",
      goal: "See usage and cost across the org, by department.",
      value: "An answer for the board, by department.",
      beats: [
        { n: 4, title: "One trusted number", line: "Who is using what, across every Acme org?",
          text: "Dana's usage report gives Marcus credits, operations and custom-model usage across every child org, flowing into the BI tools Acme already uses.",
          value: "One source of truth for GenAI usage.",
          imgs: ["assets/s4-b1.png"], names: ["Usage across all Acme orgs"],
          links: [{ to: "dana", n: 4, text: "Dana pulls the report in Admin Console." }] },
        { n: 5, title: "Ask and get an answer", line: "No more waiting for a spreadsheet.",
          text: "Marcus asks, \u201cWhich teams used the most credits last quarter?\u201d and gets a sourced answer and a chart he can take to the board.",
          value: "From reports to answers in seconds.",
          imgs: ["assets/s5a-c.jpg"], names: ["Usage insights & trends"],
          links: [{ to: "dana", n: 5, text: "Dana asks the same questions in Admin Console." }] },
        { n: 6, title: "Cost by department", line: "Spend, traced to the teams that drive it.",
          text: "Usage and cost by cost center let Marcus allocate spend and plan next year's budget. The Mellow Grind campaign shows up under Brand Studio.",
          value: "Costs he can allocate and plan around.",
          imgs: ["assets/s6b-c.jpg"], names: ["Cost center reporting"],
          links: [{ to: "dana", n: 6, text: "Dana turns on user-level data first." }] }
      ]
    },
    theo: {
      home: "Reports & evidence", label: "Legal view",
      hook: "A client asks Acme to confirm how the Mellow Grind images were made.",
      goal: "Evidence, not assurances.",
      value: "Audit-ready answers, by asset.",
      beats: [
        { n: 1, title: "Risk managed up front", line: "Theo agrees the rules before anyone creates.",
          text: "Sensitive models are marked restricted, and only approved models reach creatives. Legal sets the policy once; Dana enforces it everywhere.",
          value: "Fewer risky models in circulation.",
          imgs: ["assets/s1b.jpg"], names: ["Restricted models in Admin Console"],
          links: [{ to: "dana", n: 1, text: "Dana applies the policy in Admin Console." }] },
        { n: 8, title: "Proof, by asset", line: "The client wants to know how the hero image was made.",
          text: "Theo gets a content log of every prompt and model, then the full lineage of the final campaign asset, from the prompt in Firefly to the export in Express.",
          value: "Audit-ready provenance in minutes, not weeks.",
          imgs: ["d:report", "d:trace"], names: ["Content log report", "Asset lineage"],
          links: [{ to: "maya", n: 8, text: "It's Maya's campaign asset." }, { to: "dana", n: 8, text: "Dana runs the content log." }] }
      ]
    }
  },

  // col: 0 Delivered, 1 FY26 Q4, 2 FY27 H1, 3 FY27 H2. rel: ga | beta. done = delivered.
  roadmap: [
    { pillar: "gov", name: "Fine-grain controls", sub: "Firefly & 3rd-party models", col: 0, step: 1, rel: "ga", done: 1 },
    { pillar: "gov", name: "Quota management", sub: "Self-serve via Admin Console", col: 2, step: 2, rel: "ga" },
    { pillar: "gov", name: "3rd-party model access requests", sub: "", col: 2, step: 3, rel: "ga" },
    { pillar: "gov", name: "Quota management", sub: "Self-serve via Admin APIs", col: 3, step: 7, rel: "ga" },
    { pillar: "vis", name: "Usage reporting (org level)", sub: "Self-serve download", col: 0, step: 4, rel: "beta", done: 1 },
    { pillar: "vis", name: "Usage reporting (org level)", sub: "API and Global Admin Console access", col: 1, step: 4, rel: "beta", done: 1 },
    { pillar: "vis", name: "Usage reporting (org & user level)", sub: "Self-serve download, API and Global Admin Console", col: 2, step: 4, rel: "ga" },
    { pillar: "vis", name: "Usage reporting (org level)", sub: "3rd-party models and Workflow Builder", col: 2, step: 4, rel: "ga" },
    { pillar: "vis", name: "Usage insights & trends", sub: "AI Assistant in Admin Console and Global Admin Console", col: 3, step: 5, rel: "ga" },
    { pillar: "vis", name: "Cost center reporting", sub: "", col: 3, step: 6, rel: "ga" },
    { pillar: "com", name: "Metadata visibility", sub: "Firefly, Express and Firefly in Photoshop", col: 1, step: 8, rel: "ga", done: 1 },
    { pillar: "com", name: "Prompt-asset observability", sub: "Content-generating AI activities", col: 2, step: 8, rel: "ga" },
    { pillar: "com", name: "End-to-end traceability", sub: "Prompt to final output", col: 2, step: 8, rel: "ga" },
    { pillar: "com", name: "Prompt-asset observability", sub: "Non-content-generating AI activities", col: 3, step: 8, rel: "ga" }
  ],
  rmCols: [
    { name: "Delivered" }, { name: "FY26 Q4" }, { name: "FY27 H1" }, { name: "FY27 H2" }
  ],
  cols: [
    { name: "Delivered", sub: "" },
    { name: "H1 FY27", sub: "General release" },
    { name: "H2 FY27", sub: "Future commitment, subject to change" }
  ],

  connect: [
    ["Fine-grain controls", "Approved access requests", "What users can reach in every app"],
    ["Quota management", "Usage reports", "Cost center reporting, quota APIs"],
    ["Access requests", "Model catalog, role-based routing", "Fine-grain controls, possibly a quota"],
    ["Usage reports (GA)", "Nothing: this is the hub", "Quota, Insights & Trends, user-level reports"],
    ["Usage Insights & Trends", "Usage reports GA", "Plain-language answers for admins"],
    ["User-level reports", "Usage reports GA; terms acceptance", "Cost center reporting"],
    ["Metadata, traceability, observability", "Each extends the one before", "Admin Console and Adobe I/O Events"]
  ],

  open: [
    "Usage Insights & Trends, quota APIs, cost center reporting and non-content observability have no defined experience yet.",
    "The 3rd-party model and Workflow Builder portion of usage reports has none either.",
    "Traceability and prompt-asset observability log samples are not yet available.",
    "Does the end user see their own quota or warnings? The roadmap does not say."
  ],

  feedbackEmail: "", // add the address here, e.g. "name@adobe.com"
  disclaimer: "This roadmap reflects current projections and is subject to change. Adobe reserves the right to modify features, capabilities, and timing at its discretion."
};
