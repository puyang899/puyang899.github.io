/* Connected Enterprise content in the genai-journey template schema.
   Anonymized for public use. Image strings: path = screen, d:kind = diagram, ph:note = labeled placeholder. */
window.DATA = {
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
      "tag": "Structure first",
      "color": "#6d7bff",
      "value": "Same Bert, one profile.",
      "body": "Enterprise changes are high risk. Merging profiles across hundreds of thousands of users is not a button you hand to an admin on day one. Phase 1 is guided by Adobe: structured workflows, humans in the loop, and a platform that stays consistent while we learn what customers really need.",
      "outcomes": [
        "End users stop switching profiles",
        "Fewer escalations to support",
        "Customers unblocked, one org at a time"
      ],
      "features": [
        "Guided setup with Adobe",
        "Unified end-user profile",
        "Clear status in the admin hierarchy"
      ],
      "n": 1
    },
    {
      "id": "vis",
      "name": "Admin Self-Serve",
      "tag": "Autonomy second",
      "color": "#2ec4b6",
      "value": "One console, one mental model.",
      "body": "Two admin surfaces meant two mental models, duplicated logic and a hard ceiling on self-serve. Phase 2 unifies them into a single Admin Console that serves every admin role, so enterprises can run Connected Enterprise on their own with confidence and control.",
      "outcomes": [
        "One shell for every admin role",
        "Shared patterns that scale across clouds",
        "Confidence and visibility at scale"
      ],
      "features": [
        "Unified Admin Console",
        "Role-based views",
        "Shared permission model"
      ],
      "n": 2
    },
    {
      "id": "com",
      "name": "AI Agentic",
      "tag": "Intelligence third",
      "color": "#ee4f9a",
      "value": "Say what you want. Approve what happens.",
      "body": "This is what the platform was built for. Admins express intent and an assistant does the work, but only because phases 1 and 2 gave it a structured system to reason over. Trust is the design problem: every consequential action is previewed, explained and approved by a person.",
      "outcomes": [
        "Intent instead of configuration",
        "Risk shown next to benefit",
        "Humans approve every consequential change"
      ],
      "features": [
        "Readiness health score",
        "Preview before consent",
        "Profile consolidation guide"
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
      "img": "assets/bert.png",
      "desc": "A designer at Acme with one profile for Marketing and another for Creative."
    },
    {
      "id": "amy",
      "name": "Amy",
      "role": "System admin",
      "kind": "Admin",
      "img": "assets/amy.jpg",
      "desc": "Manages products, users and access rules for one of Acme's two orgs."
    },
    {
      "id": "ethan",
      "name": "Ethan",
      "role": "Global admin",
      "kind": "Admin",
      "img": "assets/ethan.jpg",
      "desc": "Manages the org hierarchy across all of Acme. The main voice of the AI story."
    }
  ],
  "steps": [
    {
      "n": 1,
      "title": "The profile wall",
      "short": "Profile wall",
      "pillar": "pro",
      "cap": "Profile wall",
      "when": "The problem",
      "status": "now",
      "who": [],
      "line": "Bert gets the brand, then loses his own work.",
      "story": "A colleague shares a brand with Bert. It lives on his Marketing profile. To add his designs from Creative he has to switch profiles, and the moment he does, everything on the first profile disappears. He is stuck.",
      "value": "A workflow blocker that turns into support tickets.",
      "moment": "The brand is there. His assets are not.",
      "imgs": [
        "assets/sophia-invite.jpg",
        "assets/pre-brands.jpg",
        "assets/pre-empty.jpg"
      ],
      "names": [
        "A shared brand arrives on his Marketing profile",
        "Brand open, designs out of reach",
        "After switching: no files"
      ]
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
      "line": "Separate consoles are a feature. Separate experiences are the bug.",
      "story": "Enterprises divide administration by product or by business unit for legal, compliance and org reasons, and admins want those boundaries. But end users work across them. Admins can manage separately, yet cannot enable cross-cloud collaboration, and storage fragments per profile.",
      "value": "Admins want to manage separately. End users should not feel the separation.",
      "moment": "A boundary that protects the company and slows the person.",
      "imgs": [
        "d:boundaries"
      ],
      "names": [
        "Orgs, products, storage and users: where the seams show"
      ]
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
      "story": "Research with pilot customers confirmed two patterns: some divide administration by product, others by business or organizational structure. Both groups wanted Connected Enterprise, for the relief it brings their end users.",
      "value": "A shared problem across very different organizations.",
      "moment": "Every participant was excited about the relief for their end users.",
      "imgs": [
        "ph:Research highlight reel or quote cards. Add: 2 to 3 anonymized participant quote cards, or a short clip of the research synthesis.",
        "d:quote"
      ],
      "names": [
        "Space for research evidence",
        "What customers said"
      ]
    },
    {
      "n": 4,
      "title": "Guided by Adobe first",
      "short": "Guided setup",
      "pillar": "gov",
      "cap": "Guided setup",
      "when": "Phase 1",
      "status": "now",
      "who": [],
      "line": "Start where the risk is highest, with a human in the loop.",
      "story": "Rather than handing admins a self-serve merge, Phase 1 is Adobe-assisted. Admins see clear confirmation in the hierarchy that an org is connected, and automation rules explain exactly what is changing and why, so nothing happens by surprise.",
      "value": "Reduce enterprise risk and standardize workflows before handing over control.",
      "moment": "A visible indicator and a banner that explains the impact.",
      "imgs": [
        "assets/gac-visual.jpg",
        "assets/impacted-features.jpg"
      ],
      "names": [
        "Global admin: Connected Enterprise status in the hierarchy",
        "System admin: a banner explains impacted automation rules"
      ]
    },
    {
      "n": 5,
      "title": "Same Bert, one profile",
      "short": "Bert resolved",
      "pillar": "gov",
      "cap": "Bert resolved",
      "when": "Phase 1",
      "status": "now",
      "who": [],
      "line": "The payoff: Bert simply works.",
      "story": "Bert gets an email explaining the change. Next time he signs in there is no profile picker at all. He opens the same shared brand and sees his own assets next to it, in one place.",
      "value": "End users stop switching profiles. Escalations stop at the source.",
      "moment": "No profile picker. No missing files.",
      "imgs": [
        "assets/bert-email.jpg",
        "assets/signin-no-picker.jpg",
        "assets/express-brands-shared.jpg"
      ],
      "names": [
        "An email explains the change",
        "Sign in: no profile picker",
        "Shared brand and his own, together"
      ]
    },
    {
      "n": 6,
      "title": "One Admin Console",
      "short": "Unified console",
      "pillar": "vis",
      "cap": "Unified console",
      "when": "Phase 2",
      "status": "now",
      "who": [],
      "line": "Redesign the system relationships, not the screens.",
      "story": "Admins used two surfaces: one for org-level management, one for hierarchy-level decisions. Two mental models, duplicated logic, and a ceiling on self-serve. We unified them into a single console where every admin role gets its own view of the same platform, and shared patterns scale to every cloud.",
      "value": "Self-serve that scales, on one permission and ownership model.",
      "moment": "Two stacked consoles become one shell.",
      "imgs": [
        "d:unify",
        "ph:Before / after: the unified Admin Console. Add: Figma screens of the two consoles (before) and the unified console (after). A screen recording of switching admin roles would be ideal."
      ],
      "names": [
        "Two surfaces, one platform underneath",
        "Unified Admin Console"
      ]
    },
    {
      "n": 7,
      "title": "Say what you want",
      "short": "Preview before consent",
      "pillar": "com",
      "cap": "Preview before consent",
      "when": "Phase 3",
      "status": "now",
      "who": [],
      "line": "Express intent. See the future state. Then decide.",
      "story": "In Phase 3 the admin stops executing and starts expressing intent. Three ideas rose to the top of a cross-functional workshop: a readiness health score, a preview of the org's future state before anything is enabled, and a guide that weighs the pros and cons of consolidating profiles.",
      "value": "Better information, faster. People stay in control.",
      "moment": "Ethan asks what merging Bert's profiles would do, and sees it before it happens.",
      "imgs": [
        "d:demo",
        "ph:Screen recording: preview before consent. Add: a prototype screen recording (MP4/WebM) of the assistant flow. Set the video path on this beat in data.js.",
        "d:ideas"
      ],
      "names": [
        "Try it: the preview-before-consent flow",
        "Prototype recording",
        "Three ideas that rose to the top"
      ]
    },
    {
      "n": 8,
      "title": "Designing for trust",
      "short": "Trust",
      "pillar": "com",
      "cap": "Trust",
      "when": "Phase 3",
      "status": "now",
      "who": [],
      "line": "Trust before capability. The inversion of consumer AI.",
      "story": "Enterprise AI lives in high-stakes territory. Five challenges shaped the work, and three contributions answered them: an interaction model that goes intent, preview, consent; trust patterns that show confidence and risk beside benefit; and guardrails where AI proposes and admins approve.",
      "value": "An assistant that gets adopted, not blocked in security review.",
      "moment": "Nothing consequential happens without a person saying yes.",
      "imgs": [
        "d:trust"
      ],
      "names": [
        "The trust loop and the patterns behind it"
      ]
    }
  ],
  "personaStories": {
    "bert": {
      "home": "Creative Cloud apps",
      "label": "End user view",
      "hook": "Bert wants to design, not manage profiles.",
      "goal": "Open the brand, add his work, and keep going.",
      "value": "One profile, all his files and apps.",
      "beats": [
        {
          "n": 1,
          "lens": "He opens the shared brand, switches profile to add his designs, and his files vanish. Same person, two half-views of his work."
        },
        {
          "n": 2,
          "lens": "He never asked for two orgs. He only feels the seam when he tries to collaborate across it."
        },
        {
          "n": 3,
          "lens": "He is not in the study, but every participant described him: the person who cannot find their files."
        },
        {
          "n": 4,
          "lens": "Nothing to do. His company is being connected carefully, off to the side of his work."
        },
        {
          "n": 5,
          "lens": "He gets a clear email, signs in once, and the brand and his work are in the same place. No action needed."
        },
        {
          "n": 6,
          "lens": "He does not see this phase directly. He feels it as everything continuing to work as his company scales."
        },
        {
          "n": 7,
          "lens": "He is the subject of the question. The assistant shows what unifying his profiles would unlock, and what it would not."
        },
        {
          "n": 8,
          "lens": "Someone who can see what changes for him has already approved it, and can undo it."
        }
      ]
    },
    "amy": {
      "home": "Admin Console",
      "label": "System admin view",
      "hook": "Amy keeps Acme Creative running and absorbs every escalation.",
      "goal": "Unblock her people without losing control of products and access.",
      "value": "Clear signals about what changes and why.",
      "beats": [
        {
          "n": 1,
          "lens": "She sees the same story as a queue of requests. People cannot find their work and she cannot fix it from her console."
        },
        {
          "n": 2,
          "lens": "Her boundaries are correct and intentional. What she lacks is a way to let work cross them safely."
        },
        {
          "n": 3,
          "lens": "Admins like her said the same thing in different words: end user escalations are the cost they want gone."
        },
        {
          "n": 4,
          "lens": "She notices her automatic assignment rules are affected, and the banner tells her exactly why and who to contact."
        },
        {
          "n": 5,
          "lens": "Escalations from her org drop. The question she used to field no longer comes up."
        },
        {
          "n": 6,
          "lens": "She gets one console and one vocabulary, with a view scoped to her role."
        },
        {
          "n": 7,
          "lens": "She gets a clear preview of the impact on her users before anyone commits."
        },
        {
          "n": 8,
          "lens": "She sees what the assistant proposes within her own permissions, and why."
        }
      ]
    },
    "ethan": {
      "home": "Global Admin Console",
      "label": "Global admin view",
      "hook": "Ethan oversees the whole hierarchy and carries the platform decisions.",
      "goal": "Connect Acme's orgs safely, and know the impact before it happens.",
      "value": "From guided setup, to self-serve, to an assistant he can trust.",
      "beats": [
        {
          "n": 1,
          "lens": "He sees the pattern at hierarchy level: the structure he set up for governance is the structure that splits his users' work."
        },
        {
          "n": 2,
          "lens": "He needs one model where boundaries stay, and the user experience stops reflecting them."
        },
        {
          "n": 3,
          "lens": "Hierarchy-level admins confirmed both ways of dividing an enterprise, so the model had to support both."
        },
        {
          "n": 4,
          "lens": "Inside the hierarchy he sees Connected Enterprise enabled for his org, with a clear explanation of what changes."
        },
        {
          "n": 5,
          "lens": "The structure he set up now serves users instead of splitting them, which is the proof he needs to take the next step."
        },
        {
          "n": 6,
          "lens": "He manages the hierarchy and the org detail in the same place, with the same patterns, and can run it himself."
        },
        {
          "n": 7,
          "lens": "He asks in plain language and gets benefit, risk and confidence, grounded in the real org."
        },
        {
          "n": 8,
          "lens": "He approves each change with the full picture, and reverses it if he needs to."
        }
      ]
    }
  },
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
        "t": "Intent, preview, consent",
        "d": "AI never acts on a consequential change on its own."
      },
      {
        "t": "Confidence and risk, together",
        "d": "Benefit never appears without the risk that comes with it."
      },
      {
        "t": "AI proposes, admins approve",
        "d": "Consequential actions stay reversible."
      }
    ]
  },
  "ideas": [
    {
      "t": "Readiness health score",
      "d": "A score with a confidence level and concrete steps to improve readiness."
    },
    {
      "t": "Preview before consent",
      "d": "An interactive picture of the org's future state before anything is enabled."
    },
    {
      "t": "Profile consolidation guide",
      "d": "Pros and cons for each user, so the decision is informed."
    }
  ],
  "quote": {
    "text": "It is just going to be so significant for our users. I just cannot wait!",
    "by": "Enterprise admin, concept testing"
  },
  "headline": [
    "From expert-dependent operations",
    "to an AI-ready platform."
  ],
  "eyebrow": "Enterprise platform & AI",
  "lead": "How we redesigned the way Adobe's clouds connect for large enterprises, one phase at a time, so that AI could finally act on a platform it can trust.",
  "role": "Platform design lead. I aligned 80+ product and service teams, defined the platform principles every cloud now follows, and designed the system relationships, not just the screens.",
  "stats": [
    [
      "3",
      "phases, each earning the next"
    ],
    [
      "80+",
      "teams aligned on one platform model"
    ],
    [
      "1",
      "profile for every end user"
    ]
  ],
  "principles": [
    {
      "n": "1",
      "t": "AI requires structured platforms first",
      "d": "You cannot bolt agentic experiences onto fragmentation. You earn them."
    },
    {
      "n": "2",
      "t": "Enterprise trust grows incrementally",
      "d": "Assisted, then autonomous, then intelligent. That order is how you bring a customer along."
    },
    {
      "n": "3",
      "t": "Platform design enables innovation at scale",
      "d": "System relationships, not screens."
    }
  ],
  "closing": "Connected Enterprise took administration from expert-driven operations to an AI-ready platform, and opened the door to Adobe's next intelligent experiences.",
  "connect": [
    {
      "t": "Org hierarchy",
      "d": "One model for how orgs, products and users relate."
    },
    {
      "t": "Unified profile",
      "d": "One identity per person, across clouds."
    },
    {
      "t": "Shared storage",
      "d": "Assets stay with the person, not the profile."
    },
    {
      "t": "Permission model",
      "d": "The same ownership rules for every admin role."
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
  "disclaimer": "Names, organizations and data in the screens are illustrative. Some work is in progress and subject to change."
};
