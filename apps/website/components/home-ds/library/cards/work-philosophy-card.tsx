import type { ReactNode } from "react";
import { Text, cn } from "@packages/ds-ui";

/**
 * Figma "Work-philosophy-card" — icon (in an 8px-padded, rounded-8 box, the
 * one detail the previous PrincipleCard implementation was missing), title,
 * description. Self-contained border-r + padding, so it's placed directly
 * inside a zero-padding ContentBlock. `showRightBorder` is false for the last
 * card in the row — its border-r used to land just past the block's own right
 * edge, reading as extra width tacked onto that one row instead of a flush edge.
 *
 * The gradient wash is its own absolutely-positioned layer, not a background
 * on the card itself: `background-image` can't be transitioned smoothly (most
 * browsers just snap between two gradient values), so the card stays flat at
 * rest and this layer fades in on hover via `opacity`, which *does* animate.
 * Cool gray (`nav-muted`), radial — a circular tint centered on the card,
 * fully transparent by 70% of the way to the corner so the edges never carry
 * any of it, only the center does.
 *
 * The tint stop uses `color-mix()` in an arbitrary value instead of
 * Tailwind's `/opacity` modifier (e.g. `nav-muted/10`): that modifier only
 * works on colors defined via Tailwind's special space-separated-channel
 * format, and `--ds-color-nav-muted` is a plain hex string like every ds
 * color. The modifier form silently generated no rule at all — the gradient
 * had no color stop, so it was invisible even at full opacity.
 */
export function WorkPhilosophyCard({
  icon,
  title,
  description,
  showRightBorder = true,
  accent = false,
  className
}: {
  icon?: ReactNode;
  title: ReactNode;
  description: string;
  showRightBorder?: boolean;
  /** Call this card out in the brand accent — icon tint and hover wash. */
  accent?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "group relative flex h-full flex-col items-start gap-[86px] overflow-hidden px-6 pb-18 pt-12",
        showRightBorder && "border-r border-ds-hairline",
        className
      )}
    >
      <div
        aria-hidden
        className={cn(
          "pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-slow ease-out-quart group-hover:opacity-100",
          accent
            ? "bg-[radial-gradient(circle,_color-mix(in_srgb,var(--ds-color-accent)_16%,transparent)_0%,_transparent_70%)]"
            : "bg-[radial-gradient(circle,_color-mix(in_srgb,var(--ds-color-nav-muted)_16%,transparent)_0%,_transparent_70%)]"
        )}
      />
      <div
        className={cn(
          "relative flex items-center justify-center rounded-ds-card p-2",
          accent ? "bg-ds-accent-soft text-ds-accent" : "text-ds-hp-muted"
        )}
      >
        {icon}
      </div>
      <div className="relative flex flex-col gap-4">
        <Text variant="hp-card-title-sm">{title}</Text>
        <Text variant="hp-label" className="normal-case">{description}</Text>
      </div>
    </div>
  );
}
