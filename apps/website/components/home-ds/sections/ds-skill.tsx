import type { HomeContent } from "@/lib/types";
import { Section, Text } from "@packages/ds-ui";
import { TitleContainer } from "../library/texts/title-container";
import { EmphasizePhrase, MethodologyGrid } from "../site-components/methodology-grid";
import { AiToolTile } from "../library/ai-tools/ai-tool-tile";
import { Marquee } from "../site-components/marquee";
import { ContainerBlock } from "../library/blocks/container-block";
import { ContentBlock } from "../library/blocks/content-block";

export function DsSkill({
  heading,
  intro,
  principles,
  aiWorkflow
}: {
  heading: string;
  intro: string;
  principles: HomeContent["ideologyPrinciples"];
  aiWorkflow: HomeContent["aiWorkflow"];
}) {
  return (
    <Section bg="paper" pad="none" id="skill">
      <ContainerBlock>
        <ContentBlock padTop="title">
          <TitleContainer typeText="Process & principles" heading={heading} accent="systems" supportingText={intro} />
        </ContentBlock>
      </ContainerBlock>

      <ContainerBlock>
        <ContentBlock padTop="none" padBottom="none" padX={false}>
          <MethodologyGrid principles={principles} />
        </ContentBlock>
      </ContainerBlock>

      {/* Empty rail-bounded spacer, matching the Figma gap before the AI-workflow content. */}
      <ContainerBlock>
        <ContentBlock padTop="none" padBottom="none">
          <div className="h-35" />
        </ContentBlock>
      </ContainerBlock>

      <ContainerBlock>
        {/* Left-aligned title + support, then a marquee row — the per-tool
            descriptions/closing line from the copy deck aren't in this
            design, so intentionally not rendered. Kept left-aligned rather
            than TextContainer's centered layout per the agreed scope for
            this section (unchanged from the prior pass). */}
        <ContentBlock className="flex flex-col gap-18">
          <div className="flex flex-col gap-2">
            <Text variant="hp-headline" className="!text-ds-heading">
              <EmphasizePhrase text={aiWorkflow.heading} phrase="I decide" />
            </Text>
            <Text variant="hp-body">{aiWorkflow.intro}</Text>
          </div>

          {/* A continuous right-to-left drift rather than Figma's static row:
              five tiles in a wide column left most of it empty, and the motion
              is what marks this as a set you scan rather than a fixed list.
              Marquee handles the edge fades, the tooltip pause, and sitting
              still under prefers-reduced-motion. */}
          <Marquee>
            {aiWorkflow.tools.map((tool) =>
              tool.icon ? <AiToolTile key={tool.name} name={tool.name} icon={tool.icon} /> : null
            )}
          </Marquee>
        </ContentBlock>
      </ContainerBlock>
    </Section>
  );
}
