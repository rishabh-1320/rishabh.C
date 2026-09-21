import type { Metadata } from "next";
import Image from "next/image";
import { Section } from "@packages/ds-ui";
import { ScrollProgressBar } from "@/components/scroll-progress-bar";
import { CtaFooter } from "@/components/home-ds/site-components/cta-footer";
import { MoreProjects } from "@/components/case-study/more-projects";
import { CaseHero } from "@/components/case-study/template/case-hero";
import { CaseMetrics } from "@/components/case-study/template/case-metrics";
import { CaseChapter } from "@/components/case-study/template/case-chapter";
import { ThreeColumnBlock } from "@/components/home-ds/library/case-study-blocks/three-column-block";
import { VisualBlock } from "@/components/home-ds/library/case-study-blocks/visual-block";
import { EndOfArticleMarker } from "@/components/home-ds/library/case-study-blocks/end-of-article-marker";
import { TextContainerCase } from "@/components/home-ds/library/texts/text-container-case";
import { cricmaxCaseStudy } from "@/lib/cricmax-case-study";
import { homeContent } from "@/lib/site-content";

export const metadata: Metadata = {
  title: cricmaxCaseStudy.metadataTitle,
  description: cricmaxCaseStudy.metadataDescription,
};

const chapterById = (id: string) => {
  const chapter = cricmaxCaseStudy.chapters.find((c) => c.id === id);
  if (!chapter) throw new Error(`Missing chapter: ${id}`);
  return chapter;
};

/** A chapter's heading and its paragraphs up to `until` (exclusive). */
const chapterHead = (id: string, until: number) => {
  const chapter = chapterById(id);
  return { ...chapter, paragraphs: chapter.paragraphs.slice(0, until) };
};

/**
 * The rest of a chapter's prose after a mid-chapter visual — same reading
 * column as `CaseChapter`, no heading of its own.
 */
function ChapterProse({ id, from, to }: { id: string; from: number; to?: number }) {
  return (
    <ThreeColumnBlock columns>
      <div className="flex flex-col items-start gap-6">
        {chapterById(id)
          .paragraphs.slice(from, to)
          .map((p, i) => (
            <TextContainerCase key={i} type="Body">
              {p}
            </TextContainerCase>
          ))}
      </div>
    </ThreeColumnBlock>
  );
}

/** A 16:9 exhibit filling a `VisualBlock` well (the well supplies the ratio). */
function Visual({ src, alt, caption }: { src: string; alt: string; caption: string }) {
  return (
    <ThreeColumnBlock columns={false}>
      <VisualBlock caption={caption}>
        <Image src={`/casestudy/cricmax/${src}`} alt={alt} fill sizes="100vw" className="object-cover" />
      </VisualBlock>
    </ThreeColumnBlock>
  );
}

/**
 * Cricmax — an AI-readable design system.
 *
 * Visuals live in `public/casestudy/cricmax/`, named by slot: `visual-1-…`
 * through `visual-7-…` follow in page order. VISUAL 3 and 7 are the two the
 * source calls essential. Visuals sit exactly where the source places them, including
 * mid-chapter — those chapters are split by paragraph index with `chapterHead`
 * + `ChapterProse`.
 */
export default function CricmaxCaseStudyPage() {
  return (
    <>
      <ScrollProgressBar />

      <Section bg="paper" pad="none" id="hero">
        <CaseHero
          tags={[...cricmaxCaseStudy.hero.tags]}
          title={cricmaxCaseStudy.hero.title}
          accent={cricmaxCaseStudy.hero.accent}
          subtitle={cricmaxCaseStudy.hero.subtitle}
        />

        {cricmaxCaseStudy.stats && <CaseMetrics stats={cricmaxCaseStudy.stats} />}
      </Section>

      <CaseChapter {...chapterById("problem")} />
      <CaseChapter {...chapterById("why")} />

      <CaseChapter {...chapterById("choose")} />
      <Visual
        src="visual-1-what-it-reads.png"
        alt="The rulebook: the list-row component's never list, and the decisions file mapping each need to the component to use."
        caption="Fifty decisions. Each one I'd have made anyway, made once."
      />

      <CaseChapter {...chapterById("quarantine")} />
      <Visual
        src="visual-2-how-it-works.png"
        alt="Pipeline: Figma, Zeroheight and code compile into one rulebook the generator loads, then three checks — as it writes, before commit, and a choice review — before a screen ships."
        caption="Judgment upstream. Enforcement downstream."
      />

      <CaseChapter {...chapterById("builds")} />
      <Visual
        src="visual-3-one-prompt-one-screen.png"
        alt="A one-sentence request that names no components, beside the guardian session detail screen it built from eight chosen components."
        caption="No components specified in the request."
      />

      <CaseChapter {...chapterHead("vocabulary", 2)} />
      <Visual
        src="visual-4-the-escalation.png"
        alt="Asked for a venue map, the generator wrote an escalation file explaining why every option failed and shipped the venue as a text field meanwhile."
        caption="Fourteen days to resolve. Only I can clear it."
      />
      <ChapterProse id="vocabulary" from={2} />

      <CaseChapter {...chapterHead("ratchet", 6)} />
      <Visual
        src="visual-5-down-only.png"
        alt="Baseline diff removing 299 frozen violations from one page; a file at its limit is refused at commit if it gets worse."
        caption="Frozen per file. Down only."
      />
      <ChapterProse id="ratchet" from={6} to={7} />
      <Visual
        src="visual-6-blocked-build.png"
        alt="Terminal output blocking the build: the sidebar focus ring from Figma fails contrast at 2.06 to 1 against a required 3 to 1."
        caption="My design. My check. My build, stopped."
      />
      <ChapterProse id="ratchet" from={7} />

      <CaseChapter {...chapterHead("wrong-choice", 3)} />
      <Visual
        src="visual-7-two-colours.png"
        alt="The same upcoming session shown with a blue status pill on Home and a grey one on Schedule, though every check passed."
        caption="Nothing was malformed. Every check passed."
      />
      <ChapterProse id="wrong-choice" from={3} />

      <CaseChapter {...chapterById("limits")} />
      <CaseChapter {...chapterById("revisit")} />
      <CaseChapter {...chapterById("process")} />

      <ThreeColumnBlock columns={false}>
        <EndOfArticleMarker />
      </ThreeColumnBlock>

      <MoreProjects current="cricmax" />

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
