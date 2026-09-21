import Image from "next/image";
import type { HomeContent } from "@/lib/types";
import { Section, Text } from "@packages/ds-ui";
import { galleryImages } from "../images";
import { TitleContainer } from "../library/texts/title-container";
import { ContainerBlock } from "../library/blocks/container-block";
import { ContentBlock } from "../library/blocks/content-block";

export function DsAbout({ about }: { about: HomeContent["about"] }) {
  const [imgA, imgB] = galleryImages;

  return (
    <Section bg="paper" pad="none" id="about">
      <ContainerBlock>
        <ContentBlock padTop="title">
          <TitleContainer typeText="Journey so far" heading={about.heading} accent="Me" supportingText={about.intro} />
        </ContentBlock>
      </ContainerBlock>

      {/* Figma runs the bio copy and the collage as one block, copy first —
          you read who he is, then see the workspace. This is the last block
          on the homepage before the footer — no bottom border/dots here, by
          request: a clean run straight into the footer, no divider line. */}
      <ContainerBlock>
        <ContentBlock padTop="both" padBottom="both" bottomBorder={false} className="flex flex-col gap-18">
          <div className="flex flex-col gap-8">
            {about.bio.map((para, i) => (
              <Text key={i} variant="hp-bio">
                {para}
              </Text>
            ))}
            <Text variant="hp-body">{about.currentlyLine}</Text>
          </div>

          {/* Two images side by side. The previous 3-up collage (one big image +
              offset accent square per outer column, one full-height center
              image) depended on each image having its own distinct aspect
              ratio; once all three were standardized to 16:9 for the site-wide
              image pass, the offset squares and the "full-height" center
              column no longer read as anything — just three flat strips.
              Simplified to two clean 16:9 photos, stacked on mobile. */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="relative aspect-video w-full overflow-hidden rounded-ds-card">
              <Image src={imgA.src} alt={imgA.alt} fill sizes="(min-width: 768px) 50vw, 100vw" className={`object-cover ${imgA.position}`} />
            </div>
            <div className="relative aspect-video w-full overflow-hidden rounded-ds-card">
              <Image src={imgB.src} alt={imgB.alt} fill sizes="(min-width: 768px) 50vw, 100vw" className={`object-cover ${imgB.position}`} />
            </div>
          </div>
        </ContentBlock>
      </ContainerBlock>
    </Section>
  );
}
