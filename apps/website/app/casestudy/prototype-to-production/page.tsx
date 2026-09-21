import type { Metadata } from "next";
import Image from "next/image";
import { Section } from "@packages/ds-ui";
import { ScrollProgressBar } from "@/components/scroll-progress-bar";
import { CtaFooter } from "@/components/home-ds/site-components/cta-footer";
import { MoreProjects } from "@/components/case-study/more-projects";
import { CaseHero } from "@/components/case-study/template/case-hero";
import { CaseMetrics } from "@/components/case-study/template/case-metrics";
import { CaseChapter } from "@/components/case-study/template/case-chapter";
import { CasePullQuote } from "@/components/case-study/template/case-pull-quote";
import { ThreeColumnBlock } from "@/components/home-ds/library/case-study-blocks/three-column-block";
import { VisualBlock } from "@/components/home-ds/library/case-study-blocks/visual-block";
import { EndOfArticleMarker } from "@/components/home-ds/library/case-study-blocks/end-of-article-marker";
import { prototypeToProductionCaseStudy as caseStudy } from "@/lib/prototype-to-production-case-study";
import { homeContent } from "@/lib/site-content";

export const metadata: Metadata = {
  title: caseStudy.metadataTitle,
  description: caseStudy.metadataDescription
};

const chapterById = (id: string) => {
  const chapter = caseStudy.chapters.find((c) => c.id === id);
  if (!chapter) throw new Error(`Missing chapter: ${id}`);
  return chapter;
};

/**
 * One exhibit. `src` is a filename inside `public/casestudy/prototype-to-production/`;
 * omitting it renders VisualBlock's own "Image / Video" empty state, so a slot
 * with no artwork yet still holds its place instead of quietly disappearing.
 *
 * Almost none of these pass a `caption`: every plate carries its own headline
 * and caption baked into the artwork (plate 02 prints "Four roles, two
 * platforms, one system.", plate 10 prints "It asked instead of guessing."),
 * so a caption underneath would print the same sentence twice. The description
 * lives in `alt` instead, which is where it is useful — the plates carry their
 * argument as text inside an image, and alt is all a screen reader gets.
 */
function Visual({
  src,
  alt,
  caption,
  position = "object-center"
}: {
  src?: string;
  alt?: string;
  caption?: string;
  position?: string;
}) {
  return (
    <ThreeColumnBlock columns={false}>
      <VisualBlock caption={caption}>
        {src && (
          <Image
            src={`/casestudy/prototype-to-production/${src}`}
            alt={alt ?? ""}
            fill
            sizes="100vw"
            className={`object-cover ${position}`}
          />
        )}
      </VisualBlock>
    </ThreeColumnBlock>
  );
}

/**
 * Cricmax / Quixera — prototype to production, no Figma screens.
 *
 * Eleven image slots, in the source's order and positions. Ten are filled from
 * the supplied plates, which are 1920x1080 — exactly the VisualBlock well's
 * 16:9, so they sit uncropped. Slot 3 (the Lovable prototype beside the same
 * screen in production) has no artwork yet and is commented out rather than
 * left as an empty frame — see the note at its position in the page.
 */
export default function PrototypeToProductionCaseStudyPage() {
  return (
    <>
      <ScrollProgressBar />

      <Section bg="paper" pad="none" id="hero">
        <CaseHero
          tags={[...caseStudy.hero.tags]}
          title={caseStudy.hero.title}
          accent={caseStudy.hero.accent}
          subtitle={caseStudy.hero.subtitle}
        />

        {caseStudy.stats && <CaseMetrics stats={caseStudy.stats} />}
      </Section>

      {/* Image 1 — Hero. Admin dashboard, desktop, full width. No caption:
          the title does the work. Anchored top so the greeting bar survives
          the crop (this one is 1.74:1, not the plates' exact 16:9). */}
      <Visual
        src="01-hero-admin-dashboard.png"
        alt="The Quixera admin dashboard: memberships, outstanding payments, new inquiries, today's sessions and 22 action items across the top, with today's schedule, program capacity, a revenue trend and an inquiries pipeline below."
        position="object-top"
      />

      <CaseChapter {...chapterById("premise")} />

      <CaseChapter {...chapterById("scope")} />
      {/* Image 2 — Scope wall: 8 screens, 4×2. */}
      <Visual
        src="02-scope-wall-8-screens-four-roles.png"
        alt="Eight screens in a four-by-two grid under the heading &ldquo;Four roles, two platforms, one system&rdquo;: admin dashboard, athletes table, program planner, booking calendar, event planner, facilities and spaces, and two mobile coach screens — notes and schedule."
      />

      <CaseChapter {...chapterById("inheritance")} />
      {/* Image 3 — the Lovable prototype beside the same screen in production,
          identical crop and scale. Hidden until the artwork exists: an empty
          frame says less than no frame. To restore it, drop the file in
          public/casestudy/prototype-to-production/ and uncomment:
          <Visual src="03-before-after-lovable-vs-production.png" alt="…" /> */}

      <CaseChapter {...chapterById("method")} />
      {/* Image 4 — shadcn default vs ours. */}
      <Visual
        src="04-shadcn-default-vs-quixera-table.png"
        alt="The athletes table twice. Left, shadcn defaults: one neutral chip for every state, so &ldquo;Active&rdquo; and &ldquo;Pending Consent&rdquo; carry the same weight. Right, the Quixera version: a status pill with a tone and a dot set in the data layer, and a row that can also carry a flag such as an attendance warning."
      />
      {/* Image 5 — System to screen. */}
      <Visual
        src="05-figma-variables-to-live-screen.png"
        alt="Left, the Figma variables export — 843 variables in 4 collections, with sidebar, background, primary, danger and text tokens in light and dark modes. Right, the live admin dashboard built in code from those same tokens, with a line drawn from the sidebar colour variable to the sidebar it paints."
      />

      <CaseChapter {...chapterById("deciding")} />
      {/* Image 6 — The override, in three frames. This plate is what the source
          marked as the missing instance: guardian session detail, 15 Sep 2026. */}
      <Visual
        src="06-override-first-output-rule-shipped.png"
        alt="Three frames from the guardian session detail screen. What it built first: a list card titled &ldquo;Child&rdquo; holding a single row. The correction: the rulebook says a list row is never for a single record shown on its own, so use a card with an entity header instead. What shipped: the child as a card with avatar, age, program and a &ldquo;View profile&rdquo; action."
      />
      {/* Image 7 — Booking conflict. */}
      <Visual
        src="07-booking-conflict-unavailable-slot.png"
        alt="The admin booking calendar in &ldquo;mark unavailable&rdquo; mode: lane 5 carries a greyed &ldquo;Unavailable — Maintenance&rdquo; block and a toast reading &ldquo;Slot marked unavailable: Lane 5 — Bowling Machine.&rdquo; A space holds one booking at a time, so unavailability is a state of the space, not a note on a booking."
      />
      {/* Image 8 — Notes preview, mobile. */}
      <Visual
        src="08-coach-notes-preview-staff-only-excluded.png"
        alt="The coach's mobile &ldquo;Preview &amp; send&rdquo; screen: the session observation and skill tags a guardian will receive, above a strip reading &ldquo;1 staff-only field excluded — your internal notes are not included in what guardians receive,&rdquo; then send to 8 guardians."
      />

      <CaseChapter {...chapterById("wrong-turn")} />

      <CaseChapter {...chapterById("real-problem")} />
      {/* Image 9 — Drift vs rebuilt. */}
      <Visual
        src="09-drift-vs-rebuilt-status-pill.png"
        alt="The guardian home&rsquo;s upcoming session row twice. Drifted: an &ldquo;In Session&rdquo; chip coloured per screen, with hand-nudged spacing and one-off headings. Rebuilt from the system: the same row using one status component, one tone token and one spacing scale."
      />
      {/* Image 10 — The guardrail. */}
      <Visual
        src="10-guardrail-escalation-asked-instead-of-guessing.png"
        alt="Left, rule 7 of the build skill: when nothing fits, escalate — do not invent. Right, the escalation it wrote instead of guessing at a venue map, recording the options it considered, why a map link would point nowhere when venues are stored as net names, and the interim choice of plain fields until design decides."
      />

      <CaseChapter {...chapterById("outcome")} />
      {/* Image 11 — Live product, desktop and mobile. */}
      <Visual
        src="11-desktop-and-mobile-coach-one-account.png"
        alt="The coach&rsquo;s home on desktop and mobile from one account: the session in progress, today&rsquo;s counts for sessions, athletes, attendance and notes, quick actions, and an action-needed list covering unmarked attendance, pending notes and absences awaiting a makeup slot."
      />

      <CaseChapter {...chapterById("open")} />

      {caseStudy.closingQuote && (
        <ThreeColumnBlock columns>
          <CasePullQuote label={caseStudy.closingQuote.label} quote={caseStudy.closingQuote.quote} />
        </ThreeColumnBlock>
      )}

      <ThreeColumnBlock columns={false}>
        <EndOfArticleMarker />
      </ThreeColumnBlock>

      <MoreProjects current="prototype-to-production" />

      <CtaFooter
        closingLine={homeContent.footer.closingLine}
        email={homeContent.footer.email}
        linkedinUrl={homeContent.footer.linkedinUrl}
        resumeUrl={homeContent.resumeUrl}
        footerNote={homeContent.footerNote}
        location={homeContent.footer.location}
      />
    </>
  );
}
