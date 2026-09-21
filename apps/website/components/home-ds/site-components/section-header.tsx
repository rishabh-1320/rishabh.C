import { Text, cn } from "@packages/ds-ui";
import { AccentText } from "./accent-text";

/**
 * The eyebrow + title(+accent word) + optional intro line that opens every
 * homepage section (Work, Skill, About). Pure content — no border/padding of
 * its own. It's always placed as the item inside a `Block`, which owns the
 * hairlines and the vertical rhythm; that's what keeps every section's header
 * aligned to the same column edges.
 *
 * Stacked vertically rather than split into a title column + a 392px intro
 * column: a short heading (e.g. "About Me") left most of that title column
 * empty while a full-sentence intro was squeezed into the narrow one —
 * proportion mismatch that a full-width stack doesn't have.
 *
 * `intro` shares `hp-label`'s size with the eyebrow but isn't a label — it's
 * a sentence, so it overrides the variant's `uppercase`/tight-tracking
 * instead of inheriting them (previously it didn't, and rendered as a full
 * sentence in all caps).
 */
export function SectionHeader({
  eyebrow,
  title,
  accent,
  intro,
  className
}: {
  eyebrow: string;
  title: string;
  accent: string;
  intro?: string;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col items-start gap-3", className)}>
      {/* `hp-eyebrow-loose` — the same eyebrow role the Hero and the closing
          CTA use ("Product Designer"). One signpost treatment sitewide
          instead of a second, separately-tuned one living here. */}
      <Text variant="hp-eyebrow-loose">{eyebrow}</Text>
      <Text variant="hp-section-title">
        <AccentText text={title} accent={accent} />
      </Text>
      {intro && (
        <Text variant="hp-label" className="max-w-[560px] !normal-case !tracking-normal">
          {intro}
        </Text>
      )}
    </div>
  );
}
