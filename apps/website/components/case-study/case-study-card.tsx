import Link from "next/link";
import Image from "next/image";
import { Text, cn } from "@packages/ds-ui";
import { MinimalBadge } from "../home-ds/library/misc/minimal-badge";
import { ArrowCircleButton } from "../home-ds/library/misc/arrow-circle-button";

export type CaseStudyCardVariant = "featured" | "standard" | "compact";

export type CaseStudyCardProps = {
  variant: CaseStudyCardVariant;
  image: string;
  alt: string;
  tags: string[];
  title: string;
  description: string;
  href?: string;
  className?: string;
  metric?: string;
  metricLabel?: string;
};

/**
 * The one case-study card definition for the whole homepage — Work's featured
 * + standard cards and Projects' compact cards all render through this single
 * component so radius/type/padding can never drift between them. Traced from
 * the Figma export: cards are BORDERLESS (rounded-8 image + padded content on
 * the page surface), content padding is px-48 py-32, and the featured/standard
 * body uses a 72/36/16 gap rhythm (text→metric / title-block→desc / badges→
 * title). Only image aspect + whether a metric row shows differ per variant.
 */
export function CaseStudyCard({
  variant,
  image,
  alt,
  tags,
  title,
  description,
  href,
  className,
  metric,
  metricLabel
}: CaseStudyCardProps) {
  const isCompact = variant === "compact";

  const body = (
    <div className={cn("group flex flex-col", className)}>
      {/* Same fixed-frame hover pattern as the homepage's work cards (see
          home-ds/library/cards/project-card.tsx): shadow + zoom live on this
          static-sized wrapper, not the card as a whole, so the visible corner
          never moves and the shadow doesn't bleed under the text below. This
          card previously had no hover reaction at all — every other card
          type on the site had already gained one. `shadow-ds-card` (not
          `-hover`) to match: a soft lift, not a pronounced "elevated card". */}
      <div className="relative aspect-video w-full overflow-hidden rounded-ds-card transition-shadow duration-slow group-hover:shadow-ds-card">
        <Image
          src={image}
          alt={alt}
          fill
          sizes="(min-width: 768px) 33vw, 100vw"
          className="object-cover transition-transform duration-slow ease-out-quart group-hover:scale-110"
        />
      </div>

      {isCompact ? (
        <div className="flex flex-col gap-4 px-12 py-8">
          <div className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <MinimalBadge key={tag} tone="bare">
                {tag}
              </MinimalBadge>
            ))}
          </div>
          <Text variant="hp-card-title">{title}</Text>
          <div className="flex items-center gap-4">
            <Text variant="hp-body" className="flex-1">
              {description}
            </Text>
            <ArrowCircleButton />
          </div>
        </div>
      ) : (
        <div className="flex flex-1 flex-col gap-18 px-12 py-8">
          <div className="flex flex-col gap-9">
            <div className="flex flex-col gap-4">
              <div className="flex flex-wrap gap-2">
                {tags.map((tag) => (
                  <MinimalBadge key={tag} tone="bare">
                    {tag}
                  </MinimalBadge>
                ))}
              </div>
              <Text variant="hp-card-title-lg">{title}</Text>
            </div>
            <Text variant="hp-body">{description}</Text>
          </div>

          <div className="flex items-end justify-between">
            {metric && (
              <div className="flex items-center gap-3">
                <Text variant="hp-card-title" className="!text-ds-hp-muted">
                  {metric}
                </Text>
                <Text variant="hp-body" className="max-w-[120px]">
                  {metricLabel}
                </Text>
              </div>
            )}
            <ArrowCircleButton className={metric ? undefined : "ml-auto"} />
          </div>
        </div>
      )}
    </div>
  );

  return href ? (
    <Link href={href} className="block cursor-pointer">
      {body}
    </Link>
  ) : (
    body
  );
}
