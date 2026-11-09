/* Connected Enterprise: content for Option A (story-bank edition).
   Anonymized for public use: no revenue, customer names, pilot counts, ticket IDs, team codes or dates. See Presentation/story-bank/do-not-publish.md.
   Phase ids are internal color keys: p1 blue = Phase 1, p3 pink = Phase 2 (AI), p2 teal = Phase 3 (unified). Display order comes from `n`.
   Image entries: { src, cap } real asset; { ph, note, cap } placeholder; { video, ph, note } recording slot; { diagram } SVG; { demo:true } interactive demo. */
window.CE = {
  title: "Connected Enterprise",
  eyebrow: "Enterprise platform & AI",
  headline: ["From expert-dependent operations", "to an AI-ready platform."],
  lead: "Large companies want their organizations kept apart, but the people doing the work shouldn't feel the walls. I led the design of Connected Enterprise across three phases, taking it from expert-run setup to AI-assisted self-serve to one unified platform.",
  role: "Staff designer and platform design lead across all three phases. I owned the end-to-end admin and end-user experience, the staged enablement model, and the AI interaction model of intent, preview and consent. I ran design charrettes with product and engineering, partnered with UX research on concept testing, and aligned dozens of product teams whose surfaces are affected.",
  stats: [["3", "phases, each earning the next"], ["Dozens", "of product teams aligned on one model"], ["1", "profile for every end user"]],
  disclaimer: "Names, organizations and data in the screens are illustrative. Some work is in progress and subject to change.",

  phases: [
    { id: "p1", n: 1, name: "Adobe-Assisted", tag: "Prove it safely", value: "Experts turn it on, so customers get the value without the risk.",
      body: "Connecting organizations is a high-stakes, partly irreversible change to identity, storage and licensing for every user in a company. So we shipped first with Adobe specialists running the process beside the customer's admin. I designed the staged enablement model, the admin-side indicators and every moment the end user would notice.",
      outcomes: ["End users stop switching profiles", "Customers unblocked, one org at a time", "A playbook worth encoding"],
      features: ["Staged enablement", "Connected Enterprise indicators", "Impacted-features banners"] },
    { id: "p3", n: 2, name: "AI-Assisted Self-Serve", tag: "Encode the expert", value: "Admins express intent. The system handles execution, transparently and safely.",
      body: "Phase 1 worked, and it exposed the bottleneck: every setup needed an Adobe expert. So I asked what would happen if the product were the expert. The platform already supported an assistant, so there was no reason to wait. It shows the future state, names risks next to benefits, states its confidence, and waits for the admin to approve.",
      outcomes: ["Intent instead of configuration", "Risk shown next to benefit", "People approve every consequential change"],
      features: ["Readiness health score", "Preview before consent", "Profile consolidation guide"] },
    { id: "p2", n: 3, name: "Unified Self-Serve", tag: "One platform", value: "System relationships, not screens.",
      body: "The assistant runs on today's two surfaces, but admins still live in two mental models, with duplicated logic and a ceiling on self-serve. Phase 3 is the deeper fix, and it is independent of Phase 2 and follows it on the roadmap. It is an information architecture project, not a UI cleanup. It defines how permissions, ownership and policies work across all clouds, then expresses that as one shell with role-based views.",
      outcomes: ["One mental model for every admin", "One coherent system for the AI to reason over", "Shared patterns that scale across clouds"],
      features: ["Unified Admin Console", "Role-based views", "Shared permission model"] }
  ],

  personas: [
    { id: "bert", name: "Bert", role: "Creative", kind: "End user", img: "assets/bert.png",
      hook: "Bert doesn't care about consoles. He just wants his stuff.",
      goal: "Open his apps and find his files and brands without thinking about which org he is in.",
      value: "One profile. One place. No switching.",
      desc: "A creative at Acme with profiles in both the Marketing and Creative organizations." },
    { id: "amy", name: "Amy", role: "System admin", kind: "Admin", img: "assets/amy.jpg",
      hook: "No surprises on Monday.",
      goal: "Unblock her people without losing control of products and access.",
      value: "Clear signals about what changes, and why.",
      desc: "Manages products, users and access rules for one of Acme's orgs." },
    { id: "ethan", name: "Ethan", role: "Global admin", kind: "Admin", img: "assets/ethan.jpg",
      hook: "He is accountable for a change that touches every user, and he gets one shot.",
      goal: "Connect the orgs without breaking anyone's work, and explain it to security and legal.",
      value: "Confidence to say yes.",
      desc: "Responsible for the company-wide Adobe hierarchy. The voice of the AI story." }
  ],

  beats: [
    { n: 1, group: "problem", title: "Two orgs, two Berts", short: "Profile wall",
      line: "Bert gets the brand, then loses his own work.",
      story: "Sophia in Marketing invites Bert to the WKND brand. He opens it from his Creative profile and it is not there. He switches profiles to find it, and now his Creative files are gone. A creative with access in two orgs has two profiles, two storage buckets and two app lists.",
      value: "Workflow friction and storage fragmentation, felt by the person doing the work.",
      moment: "The brand is there. His assets are not.",
      imgs: [{ src: "assets/sophia-invite.jpg", cap: "Sophia shares a brand with Bert" }, { src: "assets/pre-brands.jpg", cap: "From his Creative profile, the brand is missing" }, { src: "assets/pre-empty.jpg", cap: "After switching profiles: no files" }],
      persona: {
        bert: "He never asked for two profiles. He just wanted to open the brand and add his work.",
        amy: "She sees it as a queue of requests: people cannot find their work and she cannot fix it from her console.",
        ethan: "The structure he set up for governance is the same structure that splits his users' work." } },

    { n: 2, group: "problem", title: "Admins hold the line", short: "Admin boundaries",
      line: "Admins want to manage separately. End users shouldn't feel the separation.",
      story: "Enterprises split Adobe into organizations by business unit, by region, or because an acquisition never got merged. For admins that is a strength: clear boundaries, separate budgets, separate policies. For end users it is friction, and cross-cloud workflows like a content supply chain break at the seams.",
      value: "Keep the boundaries. Remove the seams.",
      moment: "A boundary that protects the company and slows the person.",
      imgs: [{ diagram: "boundaries", cap: "Orgs, products, storage and users: where the seams show" }],
      persona: {
        bert: "He only feels the seam when he tries to collaborate across it.",
        amy: "Her boundaries are correct and intentional. What she lacks is a way to let work cross them safely.",
        ethan: "He needs one model where boundaries stay and the user experience stops reflecting them." } },

    { n: 3, group: "problem", title: "Customers confirm it", short: "Research",
      line: "Concept testing with enterprise admins says the same thing.",
      story: "I partnered with UX research on concept testing with enterprise admins from global companies, using interactive prototypes and advisory workshops. Admins were enthusiastic about unified identity, but they wanted connection without giving up control. What they asked for shaped everything that followed.",
      value: "A shared problem across very different organizations.",
      moment: "Excitement about the relief for end users, and a clear list of fears.",
      quotes: [
        { text: "It is just going to be so significant for our users. I cannot wait!", by: "Enterprise admin, global company" },
        { text: "I would never want to manage this at an individual level. That is not scalable.", by: "Enterprise admin, global company" }],
      findings: [
        { t: "Strong enthusiasm", d: "Unified identity across orgs was welcomed." },
        { t: "Keep admin boundaries", d: "Connection without giving up control." },
        { t: "Reversibility is essential", d: "The fear that shaped preview before consent." },
        { t: "Unsupported products", d: "A major risk. Admins asked for the list up front." }],
      imgs: [],
      persona: {
        bert: "He is not in the study, but every participant described him: the person who cannot find their files.",
        amy: "Admins like her said it in different words: end-user escalations are the cost they want gone.",
        ethan: "Hierarchy-level admins confirmed both ways of dividing an enterprise, so the model had to support both." } },

    { n: 4, group: "p1", title: "Staged enablement", short: "Staged enablement",
      line: "Early steps are reversible. Later steps are not. The UI makes that line explicit.",
      story: "Adobe specialists run a staged model beside the customer's admin: a pre-analysis report, then Connected Enterprise on with no users changed yet, then a small test list, then batches, then all eligible users. Admins see clear confirmation in the hierarchy, and a banner tells system admins which features are impacted before anything changes.",
      value: "Unified identities without betting the company on a blind switch.",
      moment: "A visible indicator, and a banner that explains the impact.",
      imgs: [{ diagram: "stages", cap: "The five-step enablement model" }, { src: "assets/gac-visual.jpg", cap: "Global admin: Connected Enterprise status in the hierarchy" }, { src: "assets/impacted-features.jpg", cap: "System admin: impacted automation rules, flagged before they change" }],
      persona: {
        bert: "Nothing to do yet. His company is being connected carefully, off to the side of his work.",
        amy: "She sees that her auto-assignment rules are affected, and why, before they change.",
        ethan: "He sees Connected Enterprise enabled for his org, with experts guiding the sequence." } },

    { n: 5, group: "p1", title: "One profile, one place", short: "Bert resolved",
      line: "The payoff: Bert simply works.",
      story: "Bert gets an email saying no action is needed. Next time he signs in there is no profile picker at all. He opens the same shared brand and sees his own work next to it, in one place.",
      value: "End users stop switching profiles. Escalations stop at the source.",
      moment: "No profile picker. No missing files.",
      imgs: [{ src: "assets/bert-email.jpg", cap: "An email explains the change" }, { src: "assets/signin-no-picker.jpg", cap: "Sign in: no profile picker" }, { src: "assets/express-brands-shared.jpg", cap: "Shared brand and his own work, together" }],
      persona: {
        bert: "A clear email, one sign-in, and the brand and his work in the same place.",
        amy: "The question she used to field no longer comes up.",
        ethan: "The structure now serves users instead of splitting them. That is the proof he needs to go further." } },

    { n: 6, group: "p3", title: "Encode the expert", short: "Expert in the product",
      line: "Phase 2 puts the Adobe specialist inside the product.",
      story: "The process was the bottleneck: manual, expert-dependent, and it did not scale. Admins asked it directly: \"Do we have to do this manually?\" I ran design charrettes and a note-and-vote with design, product and engineering. Three ideas rose to the top, and together they form an assistant that never acts blind.",
      value: "Self-serve without the anxiety. Better information, faster. People stay in control.",
      moment: "From rough sketches to a product that explains, previews and asks.",
      quote: { text: "Do we have to do this manually?", by: "Enterprise admin, global company" },
      ideas: [
        { t: "Readiness health score", d: "A score with a confidence level and steps to improve it. Replaces the expert's \"are you ready?\" call.", img: "assets/sk-health.jpg" },
        { t: "Preview before consent", d: "An interactive picture of the org's future state before enabling. Answers the fear of irreversibility.", img: "assets/sk-preview.jpg" },
        { t: "Profile consolidation guide", d: "Pros and cons for each consolidation, so a per-user risk becomes an informed decision.", img: "assets/sk-guide.jpg" }],
      imgs: [],
      persona: {
        bert: "He will never see this phase, but every question about his profile gets answered before it affects him.",
        amy: "The checks she ran by hand become checks the product runs and explains.",
        ethan: "The expert's judgment, available at any hour, in plain language." } },

    { n: 7, group: "p3", title: "Intent, not configuration", short: "Intent",
      line: "Express intent. The system handles execution.",
      story: "Today an admin has to configure this, assign that and check the other thing. With the assistant, Ethan says what he wants: create an org hierarchy for Acme HQ, organized by region. The assistant drafts it on the canvas, and Ethan edits and submits. The canvas stays the source of truth, and chat is the steering wheel.",
      value: "AI drafts. The human decides.",
      moment: "One sentence becomes a draft hierarchy he can edit.",
      imgs: [{ src: "assets/ai-intent.jpg", cap: "Ethan states his intent in plain language" }, { src: "assets/ai-drafts.jpg", cap: "The assistant drafts the hierarchy on the canvas" }, { video: "", ph: "Screen recording: intent to org hierarchy", note: "Add a prototype recording (MP4/WebM): intent, AI draft, edit, submit. Set the path on this beat in data.js.", cap: "Prototype recording" }],
      persona: {
        bert: "His company's structure is organized around how people really work, not how the console was built.",
        amy: "She can ask the same way and see the draft for her own scope.",
        ethan: "He describes the outcome. He does not click through ten settings." } },

    { n: 8, group: "p3", title: "Preview before consent", short: "Flagship AI moment",
      line: "Show the future. Name the risk. State the confidence. Then wait for a yes.",
      story: "Ethan asks what his org would look like with Connected Enterprise on, and gets a visual preview with warnings. Then he asks about one user: what is the impact of merging Bert Smith's profiles? The answer always has the same trust-building shape: current and unified profile, the benefit, the risk, and a confidence level. Try it yourself.",
      value: "\"The agent is reasoning over the system we built.\"",
      moment: "Benefit, risk and confidence, before anything changes.",
      imgs: [{ demo: true, cap: "Try it: the preview-before-consent flow" }, { src: "assets/ai-preview.jpg", cap: "A preview of the future org, with warning badges" }, { src: "assets/ai-merge.jpg", cap: "Impact of merging Bert's profiles: benefit, risk, confidence" }, { video: "", ph: "Screen recording: preview before consent", note: "Add the prototype recording: Ethan asks, preview is generated, he asks about Bert, sees benefit, risk and confidence, approves.", cap: "Prototype recording" }],
      persona: {
        bert: "He is the subject of the question. The assistant weighs what unifying his profiles unlocks and what it would not.",
        amy: "She gets a clear preview of the impact on her users before anyone commits.",
        ethan: "Benefit, risk and confidence, grounded in his real org, and the choice stays his." } },

    { n: 9, group: "p3", title: "Trust before capability", short: "Trust",
      line: "The inversion of consumer AI.",
      story: "Consumer AI ships capability and earns trust later. Enterprise AI must earn trust first, or it never gets past security review. Five challenges shaped the work, and three contributions answered them. Each one traces back to something admins told us.",
      value: "\"Transparently and safely\" is the difference between an AI that gets adopted and one that gets blocked.",
      moment: "Nothing consequential happens without a person saying yes.",
      quote: { text: "This feature should never be enabled without some sort of secondary security requirement.", by: "Enterprise admin, global company" },
      challenges: ["High-stakes actions", "Transparency", "Permission awareness", "Explainability", "Reversibility"],
      patterns: [
        { t: "Interaction model: intent, preview, consent", d: "AI never acts on a consequential change on its own." },
        { t: "Trust patterns: confidence and risk, together", d: "Benefit never appears without the risk that comes with it." },
        { t: "Guardrails: AI proposes, admins approve", d: "Consequential actions stay reversible." }],
      table: [
        ["\"Reversibility is essential\"", "Staged steps, test mode, an explicit point of no return"],
        ["Pre-analysis valued, but \"needs real data\"", "Preview built on the customer's own org data"],
        ["Unsupported products are a major risk", "Risk shown next to the benefit, per user"],
        ["\"Never enabled without a secondary security requirement\"", "A consent step. The assistant never auto-executes"],
        ["Selecting users one by one does not scale", "Group-based selection with exempt groups"]],
      imgs: [{ diagram: "trust", cap: "The trust loop" }],
      persona: {
        bert: "Someone who can see what changes for him has already approved it, and can undo it.",
        amy: "The assistant only shows what she is allowed to see and do, and says why.",
        ethan: "He approves each change with the full picture, and can reverse it." } },

    { n: 10, group: "p2", title: "One platform, role-based views", short: "Unified console",
      line: "One building, one front door, and the concierge works every floor.",
      story: "The assistant runs on today's two surfaces, but admins still moved between the Global Admin Console, the Admin Console and product surfaces. Two mental models meant duplicated logic and a hard ceiling on self-serve. I defined how permissions, ownership and policies work across all clouds, then expressed it as one shell where each admin role gets its own view. Phase 3 makes self-serve durable, and the AI moves into it natively: the same trust model, one source of truth.",
      value: "One mental model for every admin, and one coherent system for the AI.",
      moment: "Two consoles become one shell, with a view per role.",
      status: "Direction. The unified console is in progress, and the before and after below is a concept.",
      imgs: [{ src: "assets/today-ac.jpg", cap: "Today: a separate Admin Console" }, { src: "assets/unified-wire.jpg", cap: "Direction: one unified surface" }, { ph: "Hi-fi unified Admin Console", note: "Add: high-fidelity screens of the unified console, or a recording of switching admin roles.", cap: "Unified Admin Console" }],
      roles: [
        { name: "Ethan", role: "Global admin", img: "assets/ethan.jpg", d: "Hierarchy, policies, Connected Enterprise" },
        { name: "Amy", role: "System admin", img: "assets/amy.jpg", d: "Org settings, users, identity" },
        { name: "Jenny", role: "Product admin", img: "assets/jenny.jpg", d: "Products and assignments" },
        { name: "Tom", role: "Storage admin", img: "assets/tom.jpg", d: "Storage, ownership, content" }],
      persona: {
        bert: "He feels it as everything continuing to work as the company grows.",
        amy: "One console, one vocabulary, a view scoped to her role.",
        ethan: "Hierarchy and org detail in the same place, with the same patterns." } }
  ],

  demo: {
    admin: "Ethan", adminRole: "Global admin", greeting: "Hi Ethan, what would you like to do today?",
    steps: [
      { prompt: "Set up Connected Enterprise", answer: { kind: "text", text: "Great. First, let's see where you stand. Ask me anything about your org hierarchy." } },
      { prompt: "How many users have multiple profiles across the org hierarchy?", answer: { kind: "stats", title: "Users with multiple profiles", tag: "Ready to review",
          stats: [["8", "users with multiple profiles"], ["3", "users with unsupported products"]],
          text: "Would you like to unify profiles for any of them, or understand the impact first?" } },
      { prompt: "What is the impact of merging Bert Smith's profiles?", answer: { kind: "impact", title: "Impact of merging Bert Smith's profiles", tag: "Ready to review",
          from: ["Acme UK", "Acme US"], to: "Acme HQ (Connected)",
          benefit: "Enables cross-cloud collaboration, such as content supply chain.", risk: "Cannot assign unsupported products (for example, Frame).", confidence: 80 } }
    ],
    consent: { title: "Review and approve", text: "Merge Bert Smith's two profiles into Acme HQ (Connected)? You can undo this afterwards.", approve: "Approve merge", decline: "Not now" },
    done: { text: "Done. Bert Smith now has one profile, Acme HQ (Connected).", undo: "Undo merge" },
    undone: { text: "Reverted. Bert Smith's two profiles are back as they were." }
  },

  principles: [
    { n: "1", t: "Same principles, bigger surface", d: "The expert's playbook became the AI's behavior, then the platform's foundation." },
    { n: "2", t: "Enterprise trust grows incrementally", d: "Assisted, then autonomous, then intelligent. That order brings a customer along." },
    { n: "3", t: "Platform design enables innovation at scale", d: "System relationships, not screens." }
  ],
  whyOrder: { title: "Independent tracks, sequenced by value", text: "The assistant does not need a new console, so AI went first on today's surfaces. Unification followed as the deeper, longer-term fix, and the AI moves into it natively.",
    points: [["Biggest bottleneck", "Setup still needed an Adobe expert. The assistant is that expert, made self-serve."], ["Answers the research", "Fear of irreversible change became preview before consent."], ["Soonest to ship", "It runs on the surfaces customers already use."]] },
  closing: "Phase 1 proved the value. Phase 2 made it self-serve with AI. Phase 3 makes it last. Connected Enterprise took administration from expert-driven operations to an AI-ready platform, and opened the door to Adobe's next intelligent experiences.",
  connect: [
    { t: "The playbook becomes the assistant", d: "Every manual step Adobe support did is a step the assistant learns to explain." },
    { t: "Fear shapes the design", d: "Admins feared irreversible change, so AI had to preview before consent." },
    { t: "AI shipped first, the platform is where it grows up", d: "Independent tracks, sequenced by value. Unification follows, and the assistant becomes native to it." },
    { t: "One model makes agents auditable", d: "One permission, ownership and policy model is the path from assisted to autonomous to intelligent." }
  ],
  outcomes: {
    shipped: ["Shipped the capability with early enterprise customers", "The design model became the foundation for the AI assistant and console unification", "Scales to companies with hundreds of thousands of users"],
    metrics: [
      { ph: "Support escalations", note: "Add as a goal or a confirmed result" },
      { ph: "Time to enable", note: "Expert-led versus self-serve" },
      { ph: "Admin confidence and task success", note: "From concept testing" },
      { ph: "End-user profile switching", note: "Share of eligible users no longer switching" }]
  }
};
