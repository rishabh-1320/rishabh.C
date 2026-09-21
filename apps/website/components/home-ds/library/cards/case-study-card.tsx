import Link from "next/link";
import Image from "next/image";
import { cn } from "@packages/ds-ui";
import { CardTitle } from "./card-title";

/**
 * Figma "case-study-card" for the homepage Work section — image left,
 * CardTitle right. Homepage-only: the case-study *pages'* "More Projects"
 * grid uses the separate, unrelated `../ui/case-study-card.tsx` (out of
 * scope this pass — do not merge these two).
 *
 * The whole card is the click target, image included — it used to be only
 * the CardTitle half (see card-title.tsx), leaving the image dead space.
 */
export function CaseStudyCard({
  image,
  alt,
  tags,
  title,
  description,
  metric,
  metricLabel,
  href,
  className
}: {
  image: string;
  alt: string;
  tags: string[];
  title: string;
  description: string;
  metric?: string;
  metricLabel?: string;
  href?: string;
  className?: string;
}) {
  const cardClassName = cn("group flex items-stretch", href && "cursor-pointer", className);
  const body = (
    <>
      {/* The image's own fixed frame — see project-card.tsx for why the shadow
          and the zoom live on this wrapper and not the whole card: the shadow
          stays scoped to the photo instead of bleeding under the text panel,
          and the visible corner never moves since this box's size is static.
          Rounded on all 4 corners (was left-only, matching the old shared-shape
          clip) — an independent photo frame now, so a half-rounded corner read
          as inconsistent rather than seamless. `shadow-ds-card` on hover, not
          the more pronounced `-hover` variant: a soft lift behind the photo.
          665 / 1104 of the content column in Figma — the image takes 60%, not
          half. Explicit `aspect-video`: the actual bug fixed here previously —
          with no ratio of its own, this `relative` wrapper had no definite
          height for `fill` to size against, so it stretched to match whatever
          height the text panel's content needed instead of holding 16:9. */}
      <div className="relative aspect-video w-[60%] overflow-hidden rounded-ds-card transition-shadow duration-slow group-hover:shadow-ds-card">
        <Image
          src={image}
          alt={alt}
          fill
          sizes="(min-width: 768px) 60vw, 100vw"
          className="object-cover transition-transform duration-slow ease-out-quart group-hover:scale-110"
        />
      </div>
      <div className="w-[40%]">
        <CardTitle tags={tags} title={title} description={description} metric={metric} metricLabel={metricLabel} padding="casestudy" />
      </div>
    </>
  );

  return href ? (
    <Link href={href} className={cardClassName}>
      {body}
    </Link>
  ) : (
    <div className={cardClassName}>{body}</div>
  );
}
