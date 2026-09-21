import type { WorkCard } from "@/lib/types";
import { Section } from "@packages/ds-ui";
import { workImages, fallbackImage } from "../images";
import { TitleContainer } from "../library/texts/title-container";
import { CaseStudyCard } from "../library/cards/case-study-card";
import { ContainerBlock } from "../library/blocks/container-block";
import { ContentBlock } from "../library/blocks/content-block";

/**
 * Section-work: every active case study as a full-width `case-study-card`
 * (image 665 left / text 439 right), stacked, all the same orientation.
 * Replaces the old featured-card + two-across `project-card` grid so every
 * case study gets the same weight.
 */
export function DsWork({ heading, intro, works }: { heading: string; intro: string; works: WorkCard[] }) {
  const active = works.filter((w) => w.active);

  return (
    <Section bg="paper" pad="none" id="work">
      <ContainerBlock>
        <ContentBlock padTop="title">
          <TitleContainer typeText="Selected work" heading={heading} accent="case studies" supportingText={intro} />
        </ContentBlock>
      </ContainerBlock>

      {active.map((work) => (
        <ContainerBlock key={work.id}>
          <ContentBlock>
            <CaseStudyCard
              image={workImages[work.id] ?? fallbackImage}
              alt={work.title}
              tags={work.tags}
              title={work.title}
              description={work.description}
              metric={work.metric}
              metricLabel={work.metricLabel}
              href={work.href}
            />
          </ContentBlock>
        </ContainerBlock>
      ))}
    </Section>
  );
}
