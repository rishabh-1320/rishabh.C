import Link from "next/link";
import Image from "next/image";
import { cn } from "@packages/ds-ui";
import { CardTitle } from "./card-title";

/**
 * Figma "project-card" — image on top, CardTitle below (padding="project" —
 * the 16px variant). Used by the Work section's 2-up "case study blocks"
 * grid, where each card carries the same metric + CTA row as the featured
 * case-study-card above it.
 *
 * The whole card is the click target now, image included — it used to be
 * only the CardTitle half (see card-title.tsx), leaving the image dead space.
 */
export function ProjectCard({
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
  const cardClassName = cn("group flex flex-col", href && "cursor-pointer", className);
  const body = (
    <>
      {/* The image's own fixed frame: this box's size/corner never changes on
          hover — the shadow and the zoom both live inside it. Previously the
          shadow sat on the whole card (image + text panel) and the `<img>`
          itself was the thing scaling, so the "lift" bled under the text too
          and a mis-sized shadow could peek past the rounded corner at the
          scaled edge. Shadow on a static wrapper + zoom clipped inside it
          keeps the visible corner completely still.
          Rounded on all 4 corners, not just the top: it's now an independent
          photo frame rather than sharing one shape with the card below it, so
          a half-rounded corner read as an inconsistency, not a seam.
          `shadow-ds-card` (not the more pronounced `-hover` variant) on hover
          — a soft ambient lift behind the photo, not an "elevated card" shadow. */}
      <div className="relative aspect-video w-full overflow-hidden rounded-ds-card transition-shadow duration-slow group-hover:shadow-ds-card">
        <Image
          src={image}
          alt={alt}
          fill
          sizes="(min-width: 768px) 50vw, 100vw"
          className="object-cover transition-transform duration-slow ease-out-quart group-hover:scale-110"
        />
      </div>
      <div className="flex-1">
        <CardTitle
          tags={tags}
          title={title}
          description={description}
          metric={metric}
          metricLabel={metricLabel}
          padding="project"
        />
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
