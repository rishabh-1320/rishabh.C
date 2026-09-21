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
import { omnyCaseStudy } from "@/lib/omny-case-study";
import { homeContent } from "@/lib/site-content";

export const metadata: Metadata = {
  title: omnyCaseStudy.metadataTitle,
  description: omnyCaseStudy.metadataDescription,
};

const chapterById = (id: string) => {
  const chapter = omnyCaseStudy.chapters.find((c) => c.id === id);
  if (!chapter) throw new Error(`Missing chapter: ${id}`);
  return chapter;
};

/** A 16:9 image filling a `VisualBlock` well (the well supplies the ratio). */
function OmnyVisual({ src, alt, priority = false }: { src: string; alt: string; priority?: boolean }) {
  return <Image src={src} alt={alt} fill priority={priority} sizes="100vw" className="object-cover" />;
}

/**
 * Omny multi-workspace navigation.
 *
 * Visuals live in `public/casestudy/omny/`, named by slot: `omn-hero-1` is
 * VISUAL 1 and `omn-vis-2`…`omn-vis-5` follow in page order (the card
 * thumbnail, `omn-thumb-1`, is wired in `workImages`).
 */
export default function OmnyCaseStudyPage() {
  return (
    <>
      <ScrollProgressBar />

      <Section bg="paper" pad="none" id="hero">
        <CaseHero
          tags={[...omnyCaseStudy.hero.tags]}
          title={omnyCaseStudy.hero.title}
          accent={omnyCaseStudy.hero.accent}
          subtitle={omnyCaseStudy.hero.subtitle}
          visual={
            <OmnyVisual
              src="/casestudy/omny/omn-hero-1.png"
              alt="The All Accounts dashboard running a costly query on login, with the workspace switcher open — the first thing users did was switch workspace."
              priority
            />
          }
          caption="Every login opened All Accounts and ran a costly query. The first thing people did was switch workspace."
        />

        {omnyCaseStudy.stats && <CaseMetrics stats={omnyCaseStudy.stats} />}
      </Section>

      <CaseChapter {...chapterById("problem")} />

      <CaseChapter {...chapterById("concepts")} />

      <ThreeColumnBlock columns={false}>
        <VisualBlock caption="Two-mode sidebar: entry depends on a screen that can fail. Portfolio as a tab: switching lands back in All Accounts. Disabled sections, logo as home: nothing breaks.">
          <OmnyVisual
            src="/casestudy/omny/omn-vis-2.png"
            alt="Three navigation concepts side by side: Option 1, a sidebar that swaps between brand portfolio and workspace modes; Option 2, the portfolio with an account switcher; Option 3, the existing navigation with a workspace dropdown and the logo as home."
          />
        </VisualBlock>
      </ThreeColumnBlock>

      <CaseChapter {...chapterById("list-item")} />

      <ThreeColumnBlock columns={false}>
        <VisualBlock caption="Dropdown iterations: All Accounts moves to the bottom of the list, with search as the way in.">
          <OmnyVisual
            src="/casestudy/omny/omn-vis-3.png"
            alt="Several iterations of the workspace dropdown, each with a search field, the workspace list, and All Accounts at the bottom."
          />
        </VisualBlock>
      </ThreeColumnBlock>

      <CaseChapter {...chapterById("button")} />

      <ThreeColumnBlock columns={false}>
        <VisualBlock caption="The approved spec: navbar, header and dropdown states. Hovering the logo goes back to the brand portfolio.">
          <OmnyVisual
            src="/casestudy/omny/omn-vis-4.png"
            alt="Final specification: navbar states for brand portfolio and workspace selected, header states including a logo hover tooltip reading 'Go to brand portfolio', and dropdown states with and without a workspace selected."
          />
        </VisualBlock>
      </ThreeColumnBlock>

      <CaseChapter {...chapterById("where-it-stands")} />

      <ThreeColumnBlock columns={false}>
        <VisualBlock caption="The approved designs. The switcher's actions now read Add Workspace and Manage Workspaces, not Add Account.">
          <OmnyVisual
            src="/casestudy/omny/omn-vis-5.png"
            alt="Final designs: the navbar in brand-portfolio and workspace states, the workspace dropdown with search, Add Workspace and Manage Workspaces, and the performance dashboard."
          />
        </VisualBlock>
      </ThreeColumnBlock>

      <CaseChapter {...chapterById("revisit")} />

      <CaseChapter {...chapterById("process")} />

      <ThreeColumnBlock columns={false}>
        <EndOfArticleMarker />
      </ThreeColumnBlock>

      <MoreProjects current="omny" />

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
