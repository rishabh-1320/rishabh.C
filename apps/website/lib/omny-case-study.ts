import type { CaseStudyData } from "./case-study-types";

/**
 * Omny (Primelis Market) — multi-workspace navigation. Transcribed from
 * `Content dump/omny-case-study-multiworkspace-nav.md`; no content invented
 * beyond the structural copy the template needs and the source doesn't have:
 * the hero subtitle (condensed from the intro), the eyebrows, the first
 * chapter's title (from "the company paid for a query on every login that
 * nobody had asked for") and the Process chapter's title.
 *
 * `stats` is omitted deliberately: the work was approved and specified for
 * development on 29 June 2026 but has not been built, so no adoption or
 * cost figures exist. The source's session and hour counts are process facts,
 * not outcomes — they live in the first chapter's side cards, not the metrics
 * band.
 *
 * Not carried over from the source: its `VISUAL n` image briefs (captions for
 * those slots are in the page), and the `[TODO]` evidence link. The logo
 * tradeoff the source marked "for your confirmation" was confirmed and is the
 * last paragraph of the `button` chapter.
 */
export const omnyCaseStudy: CaseStudyData = {
  metadataTitle: "Omny Multi-Workspace Navigation — Primelis | Rishabh Choudhary",
  metadataDescription:
    "How I changed where Omny's multi-workspace users land without removing the expensive screen they kept landing on — three concepts built against a data pipeline that can fail, three attempts at one list item, and a requested button replaced by the logo.",

  hero: {
    tags: ["UX", "B2B SaaS", "2026"],
    title: "Designing against a habit, without removing what triggered it",
    accent: "without removing what triggered it",
    subtitle:
      "Omny's users landed on its most expensive screen every time they logged in, and almost nobody wanted it. The brief: change where people land, and stop them drifting back, without taking away the thing they were drifting back to."
  },

  chapters: [
    {
      id: "problem",
      heading: { eyebrow: "Problem", title: "A query on every login nobody asked for" },
      paragraphs: [
        "Omny is the software Primelis uses to run Amazon advertising for its clients. Each client brand lives in its own workspace. The people inside — account managers running a handful of brands each, sales setting up new ones — spend the day moving between them.",
        "When they logged in, the product dropped them into a view called All Accounts: every brand on the platform at once, around 150 of them. It's the most expensive screen in the product, because building it means querying everything. Almost nobody wanted it. The first thing people did was leave — pick one brand, narrow the scope by hand, start working.",
        "So the company paid for a query on every login that nobody had asked for.",
        "The fix sounds obvious: land people on the screen showing the brands they actually manage, and stop sending them to All Accounts. The second half is where it got difficult. All Accounts couldn't be removed. Two things depend on it — it's where internal access is configured, deciding which staff can see which brands, and some clients deliberately split their brands across separate workspaces for access control, which makes All Accounts the only place their performance can be seen in one view.",
        "So the brief was narrower than it first looked. Change where people land, and stop them drifting back, without taking away the thing they were drifting back to."
      ],
      sideCards: [
        { label: "Client", text: "Primelis (product: Omny, publicly Primelis Market), via Tcules" },
        { label: "Role", text: "UX Designer — client-facing, owned this task stream end to end" },
        { label: "Timeline", text: "7 sessions, ~28 hours, 15–29 June 2026" },
        { label: "Status", text: "Approved and specified for development. Not yet built." }
      ]
    },
    {
      id: "concepts",
      heading: { eyebrow: "Decision 1", title: "Three ways to change where people land" },
      paragraphs: [
        "The new landing screen is built from the analytics warehouse. That's a heavy system and it can fail. It mattered more than it sounds: if getting into a workspace depended on that screen loading, a bad morning for the data pipeline meant nobody could reach their own accounts at all.",
        "I built three options against that.",
        "The first swapped the whole sidebar between two modes, the way Slack and Notion move between workspaces. It was the most interesting to use, and it made workspace entry depend entirely on the screen that can fail.",
        "The second treated the portfolio as a tab. Switching out of it dropped the user into All Accounts by default — the exact behaviour the project existed to stop.",
        "The third left the navigation roughly where it was: sections stay visible but disabled until you pick a workspace, and the product logo becomes the way back. I built from this one.",
        "It's the least novel of the three, and I gave up the feel of the first to get it. What I got instead was no single point of failure, and a specification that changed less of a product people already knew how to use."
      ]
    },
    {
      id: "list-item",
      heading: { eyebrow: "Decision 2", title: "Three attempts at one list item" },
      paragraphs: [
        "All Accounts had to stay in the list and stay reachable for the few people who genuinely need it. It also had to stop being the thing everyone clicked by reflex. Every version got measured against one question: does this stop the accidental click?",
        "First I made it look different — a square against the circular brand avatars, a globe icon, a coloured background. The colour read as a call to action. It invited the click I was trying to prevent.",
        "Then I muted it to grey. Quieter, and still sitting in the list where the eye lands.",
        "The third version stopped treating it as a styling problem. Sorting it to the bottom and making search the main route in does what two rounds of visual restraint couldn't: it takes the item out of the path without taking it out of the product. An engineer on the client's side suggested the placement-and-search approach. I agreed with it and built it — it's where the first two rounds were already heading.",
        "The cost is real. The people who use All Accounts most — ops leads managing access, sales setting up a new client — now have further to walk. I took that trade deliberately. The screen's problem was never the people who need it. It was everyone else arriving there by accident.",
        "I was confident about the click behaviour. I'm less confident the reliability concern is fully closed: we answered it by consolidating navigation onto a single source rather than building the separate fallback path originally scoped, and that consolidation hasn't been tested against a real outage."
      ]
    },
    {
      id: "button",
      heading: { eyebrow: "Decision 3", title: "The button I didn't build" },
      paragraphs: [
        "Primelis's CTO asked for a button above the workspace switcher to return to the portfolio screen — the way most products put a home button in the corner. In the same conversation, he pointed out that the left bar was already too tall to carry more.",
        "Those two things are in conflict, and the second is the harder constraint. So rather than build the button and flag the risk separately, I built the alternative: the product logo, already sitting at the top of the bar, becomes the way home. It's a convention people know from everything else they use, and it adds nothing to a bar that couldn't afford it.",
        "I showed it beside what was asked for, with what each one cost in space. The product manager took the logo version and couldn't remember why a separate button had been the instinct.",
        "That's how I handle most disagreements with a client: build the better version, show the reasoning, let them compare. If they still want theirs, I build theirs — they usually know something about the business that I don't.",
        "The tradeoff is a future one. The logo can't later carry a label, a badge or a count without undoing the reason I chose it."
      ]
    },
    {
      id: "where-it-stands",
      heading: { eyebrow: "Outcome", title: "Where it stands" },
      paragraphs: [
        "The navigation was approved and handed to engineering as a development-ready specification on 29 June 2026. It hasn't been built. There are no adoption or cost figures, because there's nothing live to measure.",
        "One part shipped early, and not the part I expected. The naming work — reserving \"account\" for Amazon connections, and using \"workspace\" for everything else — went into the settings area ahead of the rest. Primelis's team now creates workspaces, not accounts. All Accounts kept its name, but stopped being a loose description of the platform and became the name of one specific place."
      ]
    },
    {
      id: "revisit",
      heading: { eyebrow: "Reflection", title: "When this would be wrong" },
      paragraphs: [
        "This holds while All Accounts stays somewhere people go on purpose. If it turns out they're still ending up there regularly, through search instead of the list, then moving it didn't work — and the answer isn't another round of styling. It's asking whether those two dependencies belong inside a destination at all.",
        "One thing I'd fix before anyone builds it: \"All Accounts\" still names two different things on the same screen — a filter on the brand table, and a destination in the switcher. It came up during the project and never got resolved. It's a rename now and a support conversation later."
      ]
    },
    {
      id: "process",
      heading: { eyebrow: "Process", title: "How I built these screens" },
      paragraphs: [
        "I ran most exploration passes in Figma AI rather than building each state by hand — fast enough to put in front of the client the same day, not close enough to hand a developer. The frames that went to engineering were rebuilt properly. The thinking wasn't AI-assisted; the problem was legible enough that I didn't need help finding it."
      ]
    }
  ]
};
