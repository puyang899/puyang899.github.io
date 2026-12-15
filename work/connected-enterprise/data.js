/* Connected Enterprise content (story-bank edition), template schema. Anonymized for public use. Image strings: path = screen, d:kind = diagram, ph:note = placeholder. */
window.DATA = {
  "heroNetwork": true,
  "pillars": [
    {
      "id": "pro",
      "name": "The problem",
      "tag": "Why it matters",
      "color": "#ff8a5b",
      "value": "One person, many profiles.",
      "body": "",
      "outcomes": [],
      "features": []
    },
    {
      "id": "gov",
      "name": "Adobe-Assisted",
      "tag": "Prove it safely",
      "color": "#6d7bff",
      "value": "Experts turn it on, so customers get the value without the risk.",
      "body": "Connecting organizations is a high-stakes, partly irreversible change to identity, storage and licensing for every user in a company. So we shipped first with Adobe specialists running the process beside the customer's admin. I designed the staged enablement model, the admin-side indicators and every moment the end user would notice.",
      "outcomes": [
        "End users stop switching profiles",
        "Customers unblocked, one org at a time",
        "A playbook worth encoding"
      ],
      "features": [
        "Staged enablement",
        "Connected Enterprise indicators",
        "Impacted-features banners"
      ],
      "n": 1
    },
    {
      "id": "vis",
      "name": "AI-Assisted Self-Serve",
      "tag": "Encode the expert",
      "color": "#2ec4b6",
      "value": "Admins express intent. The system handles execution, transparently and safely.",
      "body": "Phase 1 worked, and it exposed the bottleneck: every setup needed an Adobe expert. So I asked what would happen if the product were the expert. The platform already supported an assistant, so there was no reason to wait. It shows the future state, names risks next to benefits, states its confidence, and waits for the admin to approve.",
      "outcomes": [
        "Intent instead of configuration",
        "Risk shown next to benefit",
        "People approve every consequential change"
      ],
      "features": [
        "Readiness health score",
        "Preview before consent",
        "Profile consolidation guide"
      ],
      "n": 2
    },
    {
      "id": "com",
      "name": "Unified Self-Serve",
      "tag": "One platform",
      "color": "#ee4f9a",
      "value": "System relationships, not screens.",
      "body": "The assistant runs on today's two surfaces, but admins still live in two mental models, with duplicated logic and a ceiling on self-serve. Phase 3 is the deeper fix, and it is independent of Phase 2 and follows it on the roadmap. It is an information architecture project, not a UI cleanup. It defines how permissions, ownership and policies work across all clouds, then expresses that as one shell with role-based views.",
      "outcomes": [
        "One mental model for every admin",
        "One coherent system for the AI to reason over",
        "Shared patterns that scale across clouds"
      ],
      "features": [
        "Unified Admin Console",
        "Role-based views",
        "Shared permission model"
      ],
      "n": 3
    }
  ],
  "personas": [
    {
      "id": "bert",
      "name": "Bert",
      "role": "Creative",
      "kind": "End user",
      "img": "assets/bert-photo.jpg",
      "desc": "A creative at Acme with profiles in both the Marketing and Creative organizations."
    },
    {
      "id": "amy",
      "name": "Amy",
      "role": "System admin",
      "kind": "Admin",
      "img": "assets/amy.jpg",
      "desc": "Manages products, users and access rules for one of Acme's orgs."
    },
    {
      "id": "ethan",
      "name": "Ethan",
      "role": "Global admin",
      "kind": "Admin",
      "img": "assets/ethan.jpg",
      "desc": "Responsible for the company-wide Adobe hierarchy. The voice of the AI story."
    }
  ],
  "steps": [
    {
      "n": 1,
      "title": "Two orgs, two Berts",
      "short": "Profile wall",
      "pillar": "pro",
      "cap": "Profile wall",
      "when": "The problem",
      "status": "now",
      "who": [],
      "line": "Bert gets the brand, then loses his own work.",
      "story": "Sophia in Marketing invites Bert to the WKND brand. He opens it from his Creative profile and it is not there. He switches profiles to find it, and now his Creative files are gone. A creative with access in two orgs has two profiles, two storage buckets and two app lists.",
      "value": "Workflow friction and storage fragmentation, felt by the person doing the work.",
      "moment": "The brand is there. His assets are not.",
      "imgs": [
        "assets/sophia-invite.jpg",
        "d:twoprofiles"
      ],
      "names": [
        "Sophia shares a brand with Bert",
        "Why it breaks: two identities for one person"
      ],
      "whos": [
        "bert",
        "bert"
      ],
      "pid": "bert",
      "lens": "He never asked for two profiles. He just wanted to open the brand and add his work."
    },
    {
      "n": 2,
      "title": "Admins hold the line",
      "short": "Admin boundaries",
      "pillar": "pro",
      "cap": "Admin boundaries",
      "when": "The problem",
      "status": "now",
      "who": [],
      "line": "Admins want to manage separately. End users shouldn't feel the separation.",
      "story": "Enterprises split Adobe into organizations by business unit, by region, or because an acquisition never got merged. For admins that is a strength: clear boundaries, separate budgets, separate policies. For end users it is friction, and cross-cloud workflows like a content supply chain break at the seams.",
      "value": "Keep the boundaries. Remove the seams.",
      "moment": "A boundary that protects the company and slows the person.",
      "imgs": [
        "d:boundaries"
      ],
      "names": [
        "Orgs, products, storage and users: where the seams show"
      ],
      "whos": [
        null
      ],
      "pid": "amy",
      "lens": "Her boundaries are correct and intentional. What she lacks is a way to let work cross them safely."
    },
    {
      "n": 3,
      "title": "Customers confirm it",
      "short": "Research",
      "pillar": "pro",
      "cap": "Research",
      "when": "The problem",
      "status": "now",
      "who": [],
      "line": "Concept testing with enterprise admins says the same thing.",
      "story": "I partnered with UX research on concept testing with enterprise admins from global companies, using interactive prototypes and advisory workshops. Admins were enthusiastic about unified identity, but they wanted connection without giving up control. What they asked for shaped everything that followed.",
      "value": "A shared problem across very different organizations.",
      "moment": "Excitement about the relief for end users, and a clear list of fears.",
      "imgs": [
        "d:research"
      ],
      "names": [
        "What enterprise admins told us"
      ],
      "whos": [
        null
      ],
      "pid": "amy",
      "lens": "Admins like her said it in different words: end-user escalations are the cost they want gone."
    },
    {
      "n": 4,
      "title": "Staged enablement",
      "short": "Staged enablement",
      "pillar": "gov",
      "cap": "Staged enablement",
      "when": "Phase 1",
      "status": "now",
      "who": [],
      "line": "Early steps are reversible. Later steps are not. The UI makes that line explicit.",
      "story": "Adobe specialists run a staged model beside the customer's admin: a pre-analysis report, then Connected Enterprise on with no users changed yet, then a small test list, then batches, then all eligible users. Admins see clear confirmation in the hierarchy, and a banner tells system admins which features are impacted before anything changes.",
      "value": "Unified identities without betting the company on a blind switch.",
      "moment": "A visible indicator, and a banner that explains the impact.",
      "imgs": [
        "d:stages",
        "assets/gac-visual.jpg",
        "assets/impacted-features.jpg"
      ],
      "names": [
        "The five-step enablement model",
        "Global admin: Connected Enterprise status in the hierarchy",
        "System admin: impacted automation rules, flagged before they change"
      ],
      "whos": [
        null,
        "ethan",
        "amy"
      ],
      "pid": "amy",
      "lens": "She sees that her auto-assignment rules are affected, and why, before they change."
    },
    {
      "n": 5,
      "title": "One profile, one place",
      "short": "Bert resolved",
      "pillar": "gov",
      "cap": "Bert resolved",
      "when": "Phase 1",
      "status": "now",
      "who": [],
      "line": "The payoff: Bert simply works.",
      "story": "Bert gets an email saying no action is needed. Next time he signs in there is no profile picker at all. He opens the same shared brand and sees his own work next to it, in one place.",
      "value": "End users stop switching profiles. Escalations stop at the source.",
      "moment": "No profile picker. No missing files.",
      "imgs": [
        "d:oneprofile",
        "assets/express-brands-shared.jpg"
      ],
      "names": [
        "Before and after, in three moments",
        "Shared brand and his own work, together"
      ],
      "whos": [
        "bert",
        "bert"
      ],
      "pid": "bert",
      "lens": "A clear email, one sign-in, and the brand and his work in the same place."
    },
    {
      "n": 6,
      "title": "Encode the expert",
      "short": "Expert in the product",
      "pillar": "vis",
      "cap": "Expert in the product",
      "when": "Phase 2",
      "status": "now",
      "who": [],
      "line": "Phase 2 puts the Adobe specialist inside the product.",
      "story": "The process was the bottleneck: manual, expert-dependent, and it did not scale. Admins asked it directly: \"Do we have to do this manually?\" I ran design charrettes and a note-and-vote with design, product and engineering. Three ideas rose to the top, and together they form an assistant that never acts blind.",
      "value": "Self-serve without the anxiety. Better information, faster. People stay in control.",
      "moment": "From rough sketches to a product that explains, previews and asks.",
      "imgs": [
        "d:quote6",
        "d:ideas"
      ],
      "names": [
        "What admins asked",
        "Three ideas that rose to the top"
      ],
      "whos": [
        null,
        null
      ],
      "pid": "ethan",
      "lens": "The expert's judgment, available at any hour, in plain language."
    },
    {
      "n": 7,
      "title": "Intent, not configuration",
      "short": "Intent",
      "pillar": "vis",
      "cap": "Intent",
      "when": "Phase 2",
      "status": "now",
      "who": [],
      "line": "Express intent. The system handles execution.",
      "story": "Today an admin has to configure this, assign that and check the other thing. With the assistant, Ethan says what he wants: create an org hierarchy for Acme HQ, organized by region. The assistant drafts it on the canvas, and Ethan edits and submits. The canvas stays the source of truth, and chat is the steering wheel.",
      "value": "AI drafts. The human decides.",
      "moment": "One sentence becomes a draft hierarchy he can edit.",
      "imgs": [
        "d:intentflow",
        "assets/ai-intent.jpg",
        "assets/ai-drafts.jpg"
      ],
      "names": [
        "From intent to a draft hierarchy",
        "Ethan states his intent in plain language",
        "The assistant drafts the hierarchy on the canvas"
      ],
      "whos": [
        null,
        "ethan",
        "ethan"
      ],
      "pid": "ethan",
      "lens": "He describes the outcome. He does not click through ten settings."
    },
    {
      "n": 8,
      "title": "Preview before consent",
      "short": "Flagship AI moment",
      "pillar": "vis",
      "cap": "Flagship AI moment",
      "when": "Phase 2",
      "status": "now",
      "who": [],
      "line": "Show the future. Name the risk. State the confidence. Then wait for a yes.",
      "story": "Ethan asks what his org would look like with Connected Enterprise on, and gets a visual preview with warnings. Then he asks about one user: what is the impact of merging Bert Smith's profiles? The answer always has the same trust-building shape: current and unified profile, the benefit, the risk, and a confidence level. Try it yourself.",
      "value": "\"The agent is reasoning over the system we built.\"",
      "moment": "Benefit, risk and confidence, before anything changes.",
      "imgs": [
        "d:demo",
        "assets/ai-preview.jpg",
        "assets/ai-merge.jpg",
        "ph:Screen recording: preview before consent. Add the prototype recording: Ethan asks, preview is generated, he asks about Bert, sees benefit, risk and confidence, approves."
      ],
      "names": [
        "Try it: the preview-before-consent flow",
        "A preview of the future org, with warning badges",
        "Impact of merging Bert's profiles: benefit, risk, confidence",
        "Prototype recording"
      ],
      "whos": [
        "ethan",
        "ethan",
        "ethan",
        "ethan"
      ],
      "pid": "ethan",
      "lens": "Benefit, risk and confidence, grounded in his real org, and the choice stays his."
    },
    {
      "n": 9,
      "title": "Trust before capability",
      "short": "Trust",
      "pillar": "vis",
      "cap": "Trust",
      "when": "Phase 2",
      "status": "now",
      "who": [],
      "line": "The inversion of consumer AI.",
      "story": "Consumer AI ships capability and earns trust later. Enterprise AI must earn trust first, or it never gets past security review. Five challenges shaped the work, and three contributions answered them. Each one traces back to something admins told us.",
      "value": "\"Transparently and safely\" is the difference between an AI that gets adopted and one that gets blocked.",
      "moment": "Nothing consequential happens without a person saying yes.",
      "imgs": [
        "d:quote9",
        "d:trust"
      ],
      "names": [
        "What admins said",
        "The trust loop and the patterns behind it"
      ],
      "whos": [
        null,
        null
      ],
      "pid": "ethan",
      "lens": "He approves each change with the full picture, and can reverse it."
    },
    {
      "n": 10,
      "title": "One platform, role-based views",
      "short": "Unified console",
      "pillar": "com",
      "cap": "Unified console",
      "when": "Phase 3",
      "status": "direction",
      "who": [],
      "line": "One building, one front door, and the concierge works every floor.",
      "story": "The assistant runs on today's two surfaces, but admins still moved between the Global Admin Console, the Admin Console and product surfaces. Two mental models meant duplicated logic and a hard ceiling on self-serve. I defined how permissions, ownership and policies work across all clouds, then expressed it as one shell where each admin role gets its own view. Phase 3 makes self-serve durable, and the AI moves into it natively: the same trust model, one source of truth.",
      "value": "One mental model for every admin, and one coherent system for the AI.",
      "moment": "Two consoles become one shell, with a view per role.",
      "imgs": [
        "assets/today-ac.jpg",
        "assets/unified-wire.jpg",
        "ph:Hi-fi unified Admin Console. Add: high-fidelity screens of the unified console, or a recording of switching admin roles.",
        "d:roles"
      ],
      "names": [
        "Today: a separate Admin Console",
        "Direction: one unified surface",
        "Unified Admin Console",
        "One shell, a view for each admin role"
      ],
      "whos": [
        "amy",
        "ethan",
        null,
        null
      ],
      "pid": "amy",
      "lens": "One console, one vocabulary, a view scoped to her role."
    }
  ],
  "trust": {
    "challenges": [
      "High-stakes actions",
      "Transparency",
      "Permission awareness",
      "Explainability",
      "Reversibility"
    ],
    "patterns": [
      {
        "t": "Interaction model: intent, preview, consent",
        "d": "AI never acts on a consequential change on its own."
      },
      {
        "t": "Trust patterns: confidence and risk, together",
        "d": "Benefit never appears without the risk that comes with it."
      },
      {
        "t": "Guardrails: AI proposes, admins approve",
        "d": "Consequential actions stay reversible."
      }
    ]
  },
  "ideas": [
    {
      "t": "Readiness health score",
      "d": "A score with a confidence level and steps to improve it. Replaces the expert's \"are you ready?\" call.",
      "img": "assets/sk-health.jpg"
    },
    {
      "t": "Preview before consent",
      "d": "An interactive picture of the org's future state before enabling. Answers the fear of irreversibility.",
      "img": "assets/sk-preview.jpg"
    },
    {
      "t": "Profile consolidation guide",
      "d": "Pros and cons for each consolidation, so a per-user risk becomes an informed decision.",
      "img": "assets/sk-guide.jpg"
    }
  ],
  "research": {
    "quotes": [
      {
        "text": "It is just going to be so significant for our users. I cannot wait!",
        "by": "Enterprise admin, global company"
      },
      {
        "text": "I would never want to manage this at an individual level. That is not scalable.",
        "by": "Enterprise admin, global company"
      }
    ],
    "findings": [
      {
        "t": "Strong enthusiasm",
        "d": "Unified identity across orgs was welcomed."
      },
      {
        "t": "Keep admin boundaries",
        "d": "Connection without giving up control."
      },
      {
        "t": "Reversibility is essential",
        "d": "The fear that shaped preview before consent."
      },
      {
        "t": "Unsupported products",
        "d": "A major risk. Admins asked for the list up front."
      }
    ]
  },
  "quotes": {
    "6": {
      "text": "Do we have to do this manually?",
      "by": "Enterprise admin, global company"
    },
    "9": {
      "text": "This feature should never be enabled without some sort of secondary security requirement.",
      "by": "Enterprise admin, global company"
    }
  },
  "roles": [
    {
      "name": "Ethan",
      "role": "Global admin",
      "img": "assets/ethan.jpg",
      "d": "Hierarchy, policies, Connected Enterprise"
    },
    {
      "name": "Amy",
      "role": "System admin",
      "img": "assets/amy.jpg",
      "d": "Org settings, users, identity"
    },
    {
      "name": "Jenny",
      "role": "Product admin",
      "img": "assets/jenny.jpg",
      "d": "Products and assignments"
    },
    {
      "name": "Tom",
      "role": "Storage admin",
      "img": "assets/tom.jpg",
      "d": "Storage, ownership, content"
    }
  ],
  "stages": [
    [
      "1",
      "Pre-analysis",
      "Who has multiple profiles, what is unsupported, what will change",
      1
    ],
    [
      "2",
      "Connected Enterprise on",
      "Org relationship set. No users changed yet",
      1
    ],
    [
      "3",
      "Test mode",
      "A small test list is unified first",
      1
    ],
    [
      "4",
      "Batches",
      "Roll out in groups",
      0
    ],
    [
      "5",
      "All eligible users",
      "The point of no return",
      0
    ]
  ],
  "whyOrder": {
    "title": "Independent tracks, sequenced by value",
    "text": "The assistant does not need a new console, so AI went first on today's surfaces. Unification followed as the deeper, longer-term fix, and the AI moves into it natively.",
    "points": [
      [
        "Biggest bottleneck",
        "Setup still needed an Adobe expert. The assistant is that expert, made self-serve."
      ],
      [
        "Answers the research",
        "Fear of irreversible change became preview before consent."
      ],
      [
        "Soonest to ship",
        "It runs on the surfaces customers already use."
      ]
    ]
  },
  "headline": [
    "Connecting orgs into",
    "one AI-ready platform."
  ],
  "eyebrow": "Connected Enterprise",
  "lead": "Large companies want their organizations kept apart, but the people doing the work shouldn't feel the walls. I led the design of Connected Enterprise across three phases, taking it from expert-run setup to AI-assisted self-serve to one unified platform.",
  "role": "Staff Product Designer and platform design lead across all three phases. I owned the end-to-end admin and end-user experience, the staged enablement model, and the AI interaction model of intent, preview and consent. I ran design charrettes with product and engineering, partnered with UX research on concept testing, and aligned dozens of product teams whose surfaces are affected.",
  "stats": [
    [
      "3",
      "phases, each earning the next"
    ],
    [
      "Dozens",
      "of product teams aligned on one model"
    ],
    [
      "1",
      "profile for every end user"
    ]
  ],
  "principles": [
    {
      "n": "1",
      "t": "Same principles, bigger surface",
      "d": "The expert's playbook became the AI's behavior, then the platform's foundation."
    },
    {
      "n": "2",
      "t": "Enterprise trust grows incrementally",
      "d": "Assisted, then autonomous, then intelligent. That order brings a customer along."
    },
    {
      "n": "3",
      "t": "Platform design enables innovation at scale",
      "d": "System relationships, not screens."
    }
  ],
  "closing": "Phase 1 proved the value. Phase 2 made it self-serve with AI. Phase 3 makes it last. Connected Enterprise took administration from expert-driven operations to an AI-ready platform, and opened the door to Adobe's next intelligent experiences.",
  "connect": [
    {
      "t": "The playbook becomes the assistant",
      "d": "Every manual step Adobe support did is a step the assistant learns to explain."
    },
    {
      "t": "Fear shapes the design",
      "d": "Admins feared irreversible change, so AI had to preview before consent."
    },
    {
      "t": "AI shipped first, the platform is where it grows up",
      "d": "Independent tracks, sequenced by value. Unification follows, and the assistant becomes native to it."
    },
    {
      "t": "One model makes agents auditable",
      "d": "One permission, ownership and policy model is the path from assisted to autonomous to intelligent."
    }
  ],
  "demo": {
    "admin": "Ethan",
    "adminRole": "Global admin",
    "greeting": "Hi Ethan, what would you like to do today?",
    "steps": [
      {
        "prompt": "Set up Connected Enterprise",
        "answer": {
          "kind": "text",
          "text": "Great. First, let's see where you stand. Ask me anything about your org hierarchy."
        }
      },
      {
        "prompt": "How many users have multiple profiles across the org hierarchy?",
        "answer": {
          "kind": "stats",
          "title": "Users with multiple profiles",
          "tag": "Ready to review",
          "stats": [
            [
              "8",
              "users with multiple profiles"
            ],
            [
              "3",
              "users with unsupported products"
            ]
          ],
          "text": "Would you like to unify profiles for any of them, or understand the impact first?"
        }
      },
      {
        "prompt": "What is the impact of merging Bert Smith's profiles?",
        "answer": {
          "kind": "impact",
          "title": "Impact of merging Bert Smith's profiles",
          "tag": "Ready to review",
          "from": [
            "Acme UK",
            "Acme US"
          ],
          "to": "Acme HQ (Connected)",
          "benefit": "Enables cross-cloud collaboration, such as content supply chain.",
          "risk": "Cannot assign unsupported products (for example, Frame).",
          "confidence": 80
        }
      }
    ],
    "consent": {
      "title": "Review and approve",
      "text": "Merge Bert Smith's two profiles into Acme HQ (Connected)? You can undo this afterwards.",
      "approve": "Approve merge",
      "decline": "Not now"
    },
    "done": {
      "text": "Done. Bert Smith now has one profile, Acme HQ (Connected).",
      "undo": "Undo merge"
    },
    "undone": {
      "text": "Reverted. Bert Smith's two profiles are back as they were."
    }
  },
  "disclaimer": "Names, organizations and data in the screens are illustrative. Some work is in progress and subject to change.",
  "quote": {
    "text": "It is just going to be so significant for our users. I cannot wait!",
    "by": "Enterprise admin, global company"
  },
  "flows": {
    "twoprofiles": {
      "note": "One person, two identities",
      "steps": [
        [
          "Creative profile",
          "His own work",
          "Files, storage and apps live here"
        ],
        [
          "Enterprise profile",
          "The shared brand",
          "Sophia invites him from the company org"
        ],
        [
          "Switch to find it",
          "Context lost",
          "Each switch hides the other half of his work"
        ]
      ]
    },
    "oneprofile": {
      "note": "Staged change, no surprises",
      "steps": [
        [
          "Before",
          "Two profiles",
          "Two storage buckets and two app lists"
        ],
        [
          "Sign in",
          "One identity",
          "No profile picker, nothing to choose"
        ],
        [
          "After",
          "One place",
          "Shared brand and his own work, together"
        ]
      ]
    },
    "intentflow": {
      "note": "Ethan stays in control",
      "steps": [
        [
          "Intent",
          "Say what you need",
          "Plain language, no configuration"
        ],
        [
          "Draft",
          "Assistant proposes",
          "An org hierarchy drawn on the canvas"
        ],
        [
          "Edit",
          "Adjust freely",
          "Move, rename, remove"
        ],
        [
          "Submit",
          "Preview then consent",
          "Nothing changes until he approves"
        ]
      ]
    }
  }
};
