import type { CaseStudyData } from "./case-study-types";

/**
 * Cricmax (Quixera) — an AI-readable design system. Transcribed from
 * `Source dump/cs-cricmax-ai-design-system.md`; no content invented beyond the
 * structural copy the template needs (eyebrows, the Process chapter's title).
 *
 * The hero subtitle is the source's two opening paragraphs — its own notes call
 * the header block "the whole piece in four lines". The source's PRODUCTION
 * section (visual priorities, pre-publish checks, held-back material) is
 * instructions to the author, not content, and does not appear here.
 *
 * Chapters with a visual in the middle of their prose (`vocabulary`, `ratchet`,
 * `wrong-choice`) keep all their paragraphs here in reading order; the page
 * splits them around the visuals by index.
 *
 * `stats` is omitted: the one hard number (7,423 → 6,143 violations) is the
 * subject of VISUAL 5 and reads better there than as a headline metric.
 */
export const cricmaxCaseStudy: CaseStudyData = {
  metadataTitle: "Cricmax AI Design System — Quixera | Rishabh Choudhary",
  metadataDescription:
    "Getting a code generator to build screens that actually use a design system — by handing it the design decisions, quarantining the precedent it learns from, and enforcing a ratchet that only lets drift go down.",

  hero: {
    tags: ["AI", "Design System", "2026"],
    title: "Getting AI to build screens that actually use a design system",
    accent: "actually use a design system",
    subtitle:
      "Ask a code generator for a new screen and it builds one — with its own table, its own card, its own spacing. Do that fifty times and the product stops looking like one product. The fix was to hand it the design decisions instead: which component to use when, what belongs on a page, what to do when nothing fits."
  },

  chapters: [
    {
      id: "problem",
      heading: { eyebrow: "Problem", title: "What actually happens when you let it build" },
      paragraphs: [
        "Code generation works. Ask for a payments page and you get a payments page, in minutes, and it runs.",
        "It just won't be your product.",
        "It will contain a table the model invented, because it doesn't know you already have one. The next screen gets a slightly different table, because it doesn't remember the first. By screen fifty you have a product where every page is nearly the same and none of them match — the texture people recognise instantly and can't quite name.",
        "I had a documented design system. A shared page header, a full set of design tokens — named values, so a screen asks for the muted text colour instead of a hex code. It was written down, published, and complete.",
        "Zero of forty-two admin pages used the header. The codebase held 2,280 references to tokens I'd replaced, and none to the ones that replaced them.",
        "I'd built a design vocabulary and shipped it to nobody."
      ],
      sideCards: [
        { label: "Product", text: "Quixera — sports academy operations" },
        { label: "Scope", text: "4 roles · 99 pages" },
        { label: "Role", text: "Design and frontend, solo" },
        { label: "Status", text: "Running locally. Still in testing — not yet stress-tested across varied scenarios or a multi-brand UI." }
      ]
    },
    {
      id: "why",
      heading: { eyebrow: "Insight", title: "Why the rules lost" },
      paragraphs: [
        "My first instinct was that the documentation wasn't clear enough. Write it better, put it where the model will see it.",
        "That instinct is wrong, and understanding why is the whole project.",
        "A generator doesn't read your rules and then write code. It reads your codebase and writes more of it. My rules file was 262 lines. The pages it competed against were 35,000. Every one of those lines was a worked example teaching the opposite, and the examples sat closer to the work.",
        "Worse, it compounds. Every screen it generates becomes the example for the next one, so the drift accelerates on its own.",
        "The stated problem was inconsistent UI. The real problem was that I'd written instructions for a reader that learns from precedent.",
        "Which reframes what design work is here. The decisions didn't disappear when generation got cheap — they moved. They used to be made once per screen, by me, in a file. Now they have to be made once per system, before any screen exists, in a form a machine executes."
      ]
    },
    {
      id: "choose",
      heading: { eyebrow: "Part one", title: "Teaching it to choose" },
      paragraphs: [
        "The hard question isn't how to block a hand-typed colour. It's how the generator knows a card built for a list is the wrong container for a single record.",
        "That's a judgment call. It had to exist somewhere it could read.",
        "Four things compile into one file the generator reads at the start of every build."
      ],
      checklist: {
        title: "What it loads before it writes",
        items: [
          "What each component is for — and what it's never for. Permissions alone aren't enough. Absent a prohibition, a model reaches for the closest plausible thing.",
          "Rules for choosing between valid options. Fifty of them, in the form if you need X, use Y. These already existed — written in our component documentation, in prose, for people. The generator couldn't read a word of it. Most of this project was moving judgment I'd already made into a form a machine could execute.",
          "What each page type contains. A detail page opens with the record's identity and its primary actions. A list page leads with filters. Stated once, applied everywhere.",
          "Examples to copy from. Because it copies before it reasons."
        ]
      }
    },
    {
      id: "quarantine",
      heading: { eyebrow: "Part one", title: "Quarantine" },
      paragraphs: [
        "Then the part that follows from the reframe.",
        "I marked the legacy pages as not-to-copy. Not deleted — they still run, they still serve people — but flagged in the repo as not the examples. Then I built the ones it should learn from instead.",
        "This felt strange to do. I was writing a rule whose only purpose was to tell a machine which of my own files to ignore. But better documentation competes with precedent. Changing the precedent doesn't compete with anything."
      ]
    },
    {
      id: "builds",
      heading: { eyebrow: "Part one", title: "What it builds" },
      paragraphs: []
    },
    {
      id: "vocabulary",
      heading: { eyebrow: "Part one", title: "It knows where its vocabulary ends" },
      paragraphs: [
        "I asked for a session detail page and slipped in a line about showing the venue on a map.",
        "No map component exists. And venues are stored as names like \"Net 1 & 2\" — a map link would point nowhere, because the data was never addresses.",
        // — VISUAL 4 renders here —
        "Models invent by default. Given an underspecified instruction they produce something plausible, and plausible is the worst failure available, because nothing looks wrong.",
        "Getting it to stop meant making escalation cheaper than invention: a template to fill, a place to put it, and a rule that an unresolved marker blocks that page from ever becoming an example.",
        "That's the moment the system stopped being documentation. It recognised the edge of its own vocabulary and declined to guess."
      ]
    },
    {
      id: "ratchet",
      heading: { eyebrow: "Part two", title: "The ratchet" },
      paragraphs: [
        "Screen one is easy. Screen fifty is where it goes.",
        "Checks refuse the things that produce drift: hand-typed colours, retired tokens, styling written into a page instead of a component, a table built by hand when one exists. They run as the file is written, and again before anything is committed.",
        "The design decision isn't the checks. It's what happens when they fail.",
        "A pass/fail gate against 7,423 existing violations fails forever. And a gate that always fails gets switched off within a week — not by a bad actor, by a reasonable person under deadline who's learned the gate is noise. The failure mode of strict enforcement isn't non-compliance. It's abandonment.",
        "So counts are frozen per file. New files must be clean. Existing files may only improve — you can lower a file's count, never raise it. Counts are checked against the last committed state, so nobody can quietly raise their own allowance. Including me.",
        "That's the decision I'd defend hardest. It's the only one here about human behaviour rather than code, and it's why the checks are still switched on.",
        // — VISUAL 5 renders here —
        "The same logic points back up the pipeline. The contrast check stopped a build over my own sidebar focus ring — a value I'd designed in Figma and signed off.",
        // — VISUAL 6 renders here —
        "Design authority doesn't include the right to ship a failing pair. Tokens get verified at their source, not only where they land."
      ]
    },
    {
      id: "wrong-choice",
      heading: { eyebrow: "Part two", title: "The wrong choice that isn't a mistake" },
      paragraphs: [
        "Checks read syntax. They have nothing to say about a component being the wrong container for what's inside it.",
        "So a second pass reviews composition against the rules — not whether the code is malformed, but whether the decision was right. On one page it found four problems that every check had passed, including a card built for lists holding a single record.",
        "I fixed them. The review then found my fix had broken something else.",
        // — VISUAL 7 renders here —
        "The correct fix reached into screens outside the set I was working on. My rule was to stop and ask before touching anything outside it — so the change was reverted, and the decision came to me.",
        "A process rule written to protect the codebase caught a product bug."
      ]
    },
    {
      id: "limits",
      heading: { eyebrow: "Limits", title: "Where this stops working" },
      paragraphs: [
        "Enforcement solves drift. It doesn't solve genericness, and they're different failures.",
        "The rules can stop a generator inventing a twelfth table. They can't make the first table good. Consistency is mechanical; quality isn't. That part sits upstream, in the design system itself, and nothing downstream substitutes for having made good decisions there first.",
        "Which also sets the boundary on what this is. It's not a system that designs. It's a system that carries design decisions faithfully at a speed and volume I couldn't review by hand."
      ]
    },
    {
      id: "revisit",
      heading: { eyebrow: "Reflection", title: "When this stops being right" },
      paragraphs: [
        "This holds while a generator learns from the codebase rather than from a specification.",
        "If models start following instruction over precedent, the quarantine and the examples become unnecessary, and most of this collapses back into a well-written rules file. I don't think that's close. But it's the condition that would make this work obsolete, and it's worth naming rather than pretending the problem is permanent."
      ]
    },
    {
      id: "process",
      heading: { eyebrow: "Process", title: "How it was built" },
      paragraphs: [
        "Built with Claude Code. The model proposed architecture and wrote most of the implementation. The decisions were mine — the authority split between the three sources, the scope, and the rules it operates under, including the stop-and-ask boundary that caught the break above."
      ]
    }
  ]
};
