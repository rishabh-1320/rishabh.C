import type { CaseStudyData } from "./case-study-types";

/**
 * Cricmax / Quixera — prototype to production, with no screen ever drawn in
 * Figma. Transcribed from `Source dump/case-study-prototype-to-production.md`;
 * no content invented beyond the structural copy the template needs (chapter
 * eyebrows, the stats' labels).
 *
 * Two deliberate departures from the source, both by the author's decision:
 *  - The source writes the client as confidential. The client is named here
 *    (Quixera / Cricmax), because the site already names them on the
 *    `/casestudy/cricmax` page and on the homepage work card — withholding the
 *    name in this one piece would have been nominal only.
 *  - The source's image specs, "Before publishing" checklist and structuring
 *    notes are instructions to the author, not content, so they don't appear
 *    here. The image captions do: they live in the page, next to their slots.
 *
 * UNVERIFIED, carried over from the source's own markers — confirm before this
 * is treated as settled fact:
 *  - `[CONFIRM]` the credit split (lead designer Shoghi; the component rebuild
 *    and guardrails being the author's).
 *  - `[VERIFY]` the 22 August 2026 go-live date and "under five months".
 *  - `[PENDING]` a real override instance for the "deciding" chapter. The
 *    source has none, so that chapter stays on the general claim plus the three
 *    decisions that did ship — it is NOT padded with an invented example.
 *
 * Companion piece: `/casestudy/cricmax` covers the AI design system on the same
 * product. That one is the solo design-system-and-frontend work; this one is
 * the product design, done with a lead designer. The two scopes are stated
 * explicitly in both so they don't read as competing claims about one role.
 */
export const prototypeToProductionCaseStudy: CaseStudyData = {
  metadataTitle: "Prototype to production, no Figma screens — Cricmax | Rishabh Choudhary",
  metadataDescription:
    "A multi-role platform for youth cricket academies, designed entirely in code with Claude and reviewed on a live link. Figma held the design system and nothing else. Live in under five months.",

  hero: {
    tags: ["Design in code", "AI", "2026"],
    title: "Designing a product from prototype to production without a single Figma screen",
    accent: "without a single Figma screen",
    subtitle:
      "A multi-role platform for youth cricket academies: admins, coaches, guardians and athletes, with scheduling, bookings, programs and billing. Every screen was designed directly in code with Claude, reviewed live, and built into production by the dev team. Figma held the design system and nothing else. Live in under five months."
  },

  stats: [
    { value: "0", label: "Screens drawn in Figma" },
    { value: "4", label: "Roles, across desktop and mobile" },
    { value: "75", label: "Patterns documented in zeroheight" },
    { value: "<5", label: "Months from prototype to live" }
  ],

  chapters: [
    {
      id: "premise",
      heading: {
        eyebrow: "Context",
        title: "Nobody drew a screen. That was the plan, and for a while it was the problem."
      },
      paragraphs: [
        "This was agency work for Quixera, the client behind the Cricmax academy platform. I designed it with my lead designer, Shoghi. An external dev team built production.",
        "Shoghi and I built the prototype together. The component rebuild and the guardrails were mine."
      ],
      sideCards: [
        { label: "Product", text: "Operations platform for youth cricket academies." },
        {
          label: "My part",
          text: "Designed the product in code with my lead designer. Owned the component rebuild and the guardrails that keep AI output on-system."
        },
        {
          label: "Problem",
          text: "Turn a barebones prototype into a production product, with no screen-mockup phase."
        },
        {
          label: "Outcome",
          text: "Devs built production from our live prototype. Live on 22 August 2026."
        }
      ]
    },
    {
      id: "scope",
      heading: { eyebrow: "Scope", title: "One cricket session is a logistics problem" },
      paragraphs: [
        "A session needs a court, a coach, eight athletes, their guardians and an invoice to line up before anyone bowls a ball. Courts are shared. Coaches run several programs. Parents pay, and parents read the coach's notes.",
        "So the product has four roles. Coaches, guardians and athletes each get a desktop and a mobile build. Admins run it on desktop. It covers dashboards, tables, forms, onboarding, multiple facilities and spaces, a booking calendar, program planning, event planning and billing."
      ]
    },
    {
      id: "inheritance",
      heading: { eyebrow: "Starting point", title: "It started as the client's Lovable prototype. Barebones." },
      paragraphs: [
        "We kept iterating in Lovable until it stopped keeping up. The same instruction had to be explained again and again, and it rarely offered more than one answer. We moved to Claude Code. The devs pushed for it too."
      ]
    },
    {
      id: "method",
      heading: { eyebrow: "Method", title: "Figma held the system. Code held the screens." },
      paragraphs: [
        "We started from shadcn and reshaped it into our own components, colours and patterns. 75 patterns are documented in zeroheight. Figma was where the system lived and how it reached the devs.",
        "Every screen was designed directly in code with Claude, then reviewed on a live Vercel link. No mockup, no handoff file. The client reviewed the link. The devs built from it."
      ]
    },
    {
      id: "deciding",
      heading: { eyebrow: "Judgment", title: "Designing in code still means deciding" },
      paragraphs: [
        "Claude builds screens fast. It doesn't know what matters first. It gets booking logic wrong. It flattens hover states. It orders a flow by the data, not by what the person needs next. That's where I step in, sometimes with a reason, sometimes just with the rule."
      ],
      checklist: {
        title: "Some decisions that shipped",
        items: [
          "Court bookings. Overlaps are blocked. Hover explains why, a click opens the conflict.",
          "Billing. The payment provider owns invoices. Paid, overdue and refunded are derived, never stored.",
          "Coach notes. Nothing reaches a parent without a preview. Staff-only fields are stripped and counted first."
        ]
      }
    },
    {
      id: "wrong-turn",
      heading: { eyebrow: "The wrong turn", title: "Handing devs components" },
      paragraphs: [
        "Our first plan was a component handoff. A design library, plus a markdown spec sheet per feature that devs fed to their AI agent. We'd verify components, not screens. If the components matched, the screens would too.",
        "The devs agreed. Then the live link won. Everyone was already looking at it, and building screens straight from it was faster. The component model was sidelined."
      ]
    },
    {
      id: "real-problem",
      heading: { eyebrow: "The real problem", title: "The prototype had become the spec" },
      paragraphs: [
        "It looked like the devs weren't using our components. The real problem was what they were using instead. The prototype was built as a brainstorming space. It was never meant to be accurate, and it had drifted from the system.",
        "So I stopped trying to change how the devs built and fixed what they built from. I forked the prototype, rebuilt its components from the Figma source and swapped them in. Then I added guardrails: tokens generated from Figma, lint rules that block off-system values, and a build skill that stops and asks instead of inventing a component.",
        "I gave up the handoff model I'd designed. Speed won. The cost was drift, and fixing drift became part of the job."
      ]
    },
    {
      id: "outcome",
      heading: { eyebrow: "Outcome", title: "What changed" },
      paragraphs: [
        "The deliverable stopped being a Figma file. The client reviewed a link. The devs built production from it. Athlete enrollment, coach session completion, user enrollment and billing shipped in code. The product went live on 22 August 2026, under five months after the work began."
      ]
    },
    {
      id: "open",
      heading: { eyebrow: "Still open", title: "What hasn't been settled" },
      paragraphs: [
        "43 legacy token names are still in use, ratcheting down to zero. The guardrails haven't yet been tested head to head against building without them."
      ]
    }
  ],

  closingQuote: {
    label: "Disclosure",
    quote: "Structured with Claude, edited by me. The work and the split of credit are as stated above."
  }
};
