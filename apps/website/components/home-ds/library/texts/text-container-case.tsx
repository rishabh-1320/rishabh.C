import type { ElementType, ReactNode } from "react";
import { cn } from "@packages/ds-ui";

/**
 * Figma "text-container-case" — the generic type-scale primitive for
 * case-study reading content. A closed set of named roles, not an extensible
 * token scale like the homepage's hp-* roles, so the sizes are hardcoded here
 * rather than added to packages/ds-ui/src/tokens.ts.
 *
 * Two generations of roles live here side by side (the original ten,
 * Title…Quote, from the earlier case-study frames; Eyebrow…Figure Caption
 * from the newer ones) — kept as separate names rather than merged, since the
 * same Figma style names (H3/Body/Caption) carry different *sizes* in each
 * generation and merging them would silently restyle the live Chestnut page.
 *
 * Color is a different axis from that split, though, and was inconsistent
 * for no real reason: the original ten used a bespoke `heading` token
 * (#181818), and even the newer roles didn't all use their own documented
 * pair — `Eyebrow` was left on `heading` instead of `case-heading`, despite
 * being one of the "newer" roles. All twelve roles now render through the
 * same two tones — `case-heading` #212121 (was #181818/#212121 depending on
 * role) and `case-body` #595959 (was #595959/#27272A) — so a chapter title,
 * the hero title, and a figure caption all agree on what "primary text" and
 * "supporting text" actually look like, whichever generation they came from.
 */
export type TextContainerCaseType =
  | "Title"
  | "H1"
  | "H2"
  | "H3"
  | "H4"
  | "Subtitle"
  | "Body"
  | "Body Small"
  | "Caption"
  | "Quote"
  // Roles added from the newer case-study frames (nodes 573:8042, 573:8083,
  // 572:7926). Names are deliberately distinct from the ten above — the same
  // Figma style names (H3/Body/Caption) carry *different* values there, so
  // reusing the names would silently restyle the Chestnut page.
  | "Eyebrow"
  | "Section Title"
  | "Prose"
  | "Quote Big"
  | "Figure Caption"
  // Display sizes from the assembled template (node 573:8093).
  | "Display Hero"
  | "Section H1";

/**
 * Every Figma text node in these frames carries `word-break: break-word`. It
 * matters: without it a single long word at 90px paints straight past its box
 * regardless of column width, which is exactly what pushed a 390px viewport to
 * 587px of horizontal scroll. `overflow-wrap` is the standards-track spelling of
 * what Figma's export calls `word-break: break-word`.
 */
const BASE = "[overflow-wrap:break-word]";

/**
 * Sizes are mobile-first. The `lg` value in each responsive role is the
 * unchanged Figma desktop spec — Figma draws this template at 1440/1655 only, so
 * the smaller steps are derived, with tracking held at the same em ratio as the
 * desktop value so the letterfit survives the scale-down.
 *
 * `Display Hero`'s desktop size was 90px and `Section H2` topped out at an
 * orphan 46px belonging to no other role's scale — both cut down below. The
 * hero title now tops out at 64px, matching the tier every other "biggest
 * text on the page" role (`Title`, `Section H1`) already uses, so the case
 * study's own type scale has one large-display size instead of three.
 * `Section H2` is retired entirely — its one caller (the sub-introduction
 * block) now reuses `H2`, which was already the same 36px semibold a step
 * below the hero, just under a different name.
 */
const VARIANT: Record<TextContainerCaseType, string> = {
  Title: "font-ds-inter text-[64px] font-bold leading-[67.2px] tracking-[-1.6px] text-ds-case-heading",
  H1: "font-ds-inter text-[48px] font-bold leading-[52.8px] tracking-[-1px] text-ds-case-heading",
  H2: "font-ds-inter text-[36px] font-semibold leading-[41.4px] tracking-[-0.5px] text-ds-case-heading",
  H3: "font-ds-inter text-[28px] font-semibold leading-[33.6px] tracking-[-0.3px] text-ds-case-heading",
  H4: "font-ds-inter text-[24px] font-medium leading-[30px] tracking-[-0.1px] text-ds-case-heading",
  Subtitle: "font-ds-inter text-[20px] font-medium leading-[26px] text-ds-case-heading",
  Body: "font-ds-inter text-[18px] font-normal leading-[1.4] text-ds-case-heading",
  "Body Small": "font-ds-inter text-[16px] font-normal leading-[1.4] text-ds-case-heading",
  Caption: "font-ds-inter text-[14px] font-normal leading-[1.4] tracking-[0.1px] text-ds-case-heading",
  Quote: "font-ds-inter text-[20px] font-medium italic leading-[31px] text-ds-case-heading",
  // Figma "Mono/Nav" — 16/20, +0.48px, uppercase. Used for the side-text eyebrow
  // and the quote block's attribution name. Sub-20px, so 1.4 rather than Figma's 20px.
  Eyebrow: "font-ds-inter text-[16px] font-normal leading-[1.4] tracking-[0.48px] uppercase text-ds-case-heading",
  // `SideText`'s heading (8 of its instances use this) was sharing a role with
  // the case-study hero's subtitle, at a size (32px desktop) tuned for neither:
  // too big for a marginal sidebar heading next to full-width prose, too plain
  // to read as a real subtitle under a 64px title. Split: this role now serves
  // its majority caller (the sidebar) at 18px Medium — small enough to stay
  // subordinate to the 18px main content column next to it in weight, not
  // size. The hero's one subtitle instance gets its own explicit override in
  // case-hero.tsx instead of shaping this whole role around a single caller.
  "Section Title": "font-ds-inter text-[18px] font-medium leading-[1.4] tracking-[-0.18px] text-ds-case-heading",
  // Figma "Body/Default" — 18px. Figma specifies 24px leading; the sub-20px
  // house rule of 1.4 takes precedence.
  Prose: "font-ds-inter text-[18px] font-normal leading-[1.4] text-ds-case-body",
  // Figma "inter/quote big" — 36 Medium Italic. Figma lineHeight 100 is 100%, i.e. leading-none.
  "Quote Big":
    "font-ds-inter text-[24px] font-medium italic leading-[28px] md:text-[28px] md:leading-[32px] lg:text-[36px] lg:leading-none text-ds-case-heading",
  // Figma "Label/Caption" — 14 Italic. Previously its own third near-black
  // (`case-caption` #27272A, imperceptibly different from `case-heading`
  // #212121); repointed to `case-body` so a caption actually reads as
  // *subordinate* text, not another heading tone.
  "Figure Caption": "font-ds-inter text-[14px] font-normal italic leading-[1.4] text-ds-case-body",
  // Figma "Display/Hero" — the case-study page title. 64px cap, not 90px — see
  // the file-level note above.
  "Display Hero":
    "font-ds-inter text-[40px] font-normal leading-[44px] tracking-[-0.8px] md:text-[64px] md:leading-[68px] md:tracking-[-1.28px] text-ds-case-heading",
  // Figma "Heading/H1" — closing "Next projects" heading. Distinct from the 48px bold `H1` above.
  "Section H1":
    "font-ds-inter text-[36px] font-normal leading-[40px] tracking-[-0.72px] md:text-[48px] md:leading-[52px] md:tracking-[-0.96px] lg:text-[64px] lg:leading-[68px] lg:tracking-[-1.28px] text-ds-case-heading"
};

const DEFAULT_TAG: Record<TextContainerCaseType, ElementType> = {
  Title: "h1",
  // "h2", not "h1": this role renders every CaseChapter title (10 of them on
  // Chestnut alone) plus a couple of section dividers. With the page's real
  // h1 already covered by "Display Hero" on CaseHero, this role rendering as
  // h1 too meant a single case study page shipped 8-11 <h1> elements — a
  // screen reader's page outline and a search crawler's sense of "what this
  // page is about" both depend on there being exactly one. The role name
  // ("H1") is a Figma style label, not a mandate for the HTML tag — "Section
  // H1" below already renders as h2 for the same reason.
  H1: "h2",
  H2: "h2",
  H3: "h3",
  H4: "h4",
  Subtitle: "p",
  Body: "p",
  "Body Small": "p",
  Caption: "p",
  Quote: "p",
  Eyebrow: "p",
  "Section Title": "h3",
  Prose: "p",
  "Quote Big": "p",
  "Figure Caption": "figcaption",
  "Display Hero": "h1",
  "Section H1": "h2"
};

export function TextContainerCase({
  type = "Body",
  as,
  children,
  className
}: {
  type?: TextContainerCaseType;
  as?: ElementType;
  children: ReactNode;
  className?: string;
}) {
  const Tag = as ?? DEFAULT_TAG[type];
  return <Tag className={cn(BASE, VARIANT[type], className)}>{children}</Tag>;
}
