import { Text, cn } from "@packages/ds-ui";
import { MinimalBadge } from "../misc/minimal-badge";
import { ArrowCircleButton } from "../misc/arrow-circle-button";

export type CardTitlePadding = "casestudy" | "project";

// casestudy: p-48, project: p-16 — the only structural difference between
// Figma's Type=Casestudy and Type=Project card-title variants; everything
// else (badges, title, description, metric row, CTA) is identical.
const PADDING: Record<CardTitlePadding, string> = {
  casestudy: "p-12",
  project: "p-4"
};

/**
 * Pure content — no link of its own. The card that renders this (ProjectCard
 * / CaseStudyCard) wraps its *whole* card, image included, in the `<Link>`;
 * previously only this half was clickable, so the image was dead space. This
 * expects a `group` ancestor and only adds the `group-hover:` reactions —
 * the ancestor owns the link, the cursor, and the click target.
 */
export function CardTitle({
  tags,
  title,
  description,
  metric,
  metricLabel,
  padding = "casestudy",
  className
}: {
  tags: string[];
  title: string;
  description: string;
  metric?: string;
  metricLabel?: string;
  padding?: CardTitlePadding;
  className?: string;
}) {
  return (
    // Figma pins the metric/CTA row to the bottom edge of the card and lets
    // the gap above it absorb whatever height is left. A fixed gap instead
    // left a visible void on cards that carry no metric (the arrow button
    // floating alone under empty space), and overflowed the shorter
    // project-card box.
    <div className={cn("flex h-full flex-col justify-between gap-12", PADDING[padding], className)}>
      <div className="flex flex-col gap-6">
        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <MinimalBadge key={tag} tone="bare">
              {tag}
            </MinimalBadge>
          ))}
        </div>
        <div className="flex flex-col gap-4">
          <Text variant="hp-card-title" className="transition-colors duration-fast group-hover:text-ds-accent">
            {title}
          </Text>
          <Text variant="hp-body">{description}</Text>
        </div>
      </div>

      <div className="flex items-center justify-between">
        {metric && (
          <div className="flex items-center gap-3">
            <Text variant="hp-card-title" className="!text-ds-hp-muted">
              {metric}
            </Text>
            <Text variant="hp-label" className="max-w-[120px] normal-case">
              {metricLabel}
            </Text>
          </div>
        )}
        <ArrowCircleButton
          className={cn(
            "transition-all duration-fast group-hover:border-ds-accent group-hover:bg-ds-accent group-hover:text-ds-on-accent group-hover:translate-x-0.5",
            !metric && "ml-auto"
          )}
        />
      </div>
    </div>
  );
}
