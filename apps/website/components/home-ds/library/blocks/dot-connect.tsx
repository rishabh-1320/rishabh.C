import { cn } from "@packages/ds-ui";

/**
 * Figma "dot-connect": a 2px dot centered in a 24px hit-box, sitting at
 * bottom-left/bottom-right of every ContentBlock (offset -12px past each
 * edge, exactly where its border-x meets its border-b). Reuses the same
 * --ds-color-dot token HRule's ledger-intersection dots use — same visual
 * signature, different position.
 *
 * A background-colored square sits behind the dot, on top of the lines:
 * without it the two hairlines converge right under the dot and the joint
 * reads as a smudge. The square masks the lines in a halo around the dot so
 * it reads as a clean node sitting on the grid, not a line poking through it
 * — the dot itself still paints on top of the square. 20px, not a tighter
 * 8px: at 8px the gap barely cleared the 2px dot and still read as crowded.
 *
 * `z-10`: this sits at the seam between two stacked ContentBlocks — the
 * vertical rail continuing below the dot belongs to the *next* block, a
 * separate sibling element, not a descendant this mask can shadow by DOM
 * order alone. Neither block creates its own stacking context, so without an
 * explicit z-index the next block (later in the DOM) paints over this one's
 * mask+dot regardless of which renders "on top" visually — the mask ends up
 * doing nothing and the line reads as passing straight through.
 */
export function DotConnect({ side, dark = false }: { side: "left" | "right"; dark?: boolean }) {
  return (
    <span
      className={cn(
        "pointer-events-none absolute bottom-[-12px] z-10 size-6",
        side === "left" ? "left-[-12px]" : "right-[-12px]"
      )}
    >
      <span
        aria-hidden
        className={cn(
          "absolute left-1/2 top-1/2 size-5 -translate-x-1/2 -translate-y-1/2",
          dark ? "bg-ds-surface-ink" : "bg-ds-hp-page"
        )}
      />
      <span
        className={cn(
          "absolute left-1/2 top-1/2 size-0.5 -translate-x-1/2 -translate-y-1/2 rounded-full",
          dark ? "bg-ds-dot-on-ink" : "bg-ds-dot"
        )}
      />
    </span>
  );
}
