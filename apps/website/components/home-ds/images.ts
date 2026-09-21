/**
 * ds imagery — one distinct, topical, internet-sourced image per slot
 * (verified to resolve). No image is reused across slots. Centralized here so
 * swapping any picture is a one-line change. Keyed by the content ids from
 * lib/site-content.ts so sections look images up instead of hardcoding them.
 */

const base = (id: string, w = 1200) =>
  `https://images.unsplash.com/photo-${id}?w=${w}&q=80&auto=format&fit=crop`;

/** Work case-study cards, keyed by WorkCard.id */
export const workImages: Record<string, string> = {
  "work-chestnut": base("1560264280-88b68371db39"), // insurance / producer platform
  "work-hrms": base("1666875753105-c63a6f3bdc86"), // analytics dashboard
  "work-onboarding": base("1560265036-021b3652b490"), // onboarding / welcome team
  "work-design-system": base("1581079948988-537795b40f5f"), // color swatches / system
  "work-omny": "/casestudy/omny/omn-thumb-1.png", // local, not Unsplash: the real Omny thumbnail
  // Composed from the case study's own hero screenshot rather than stock: the
  // admin dashboard bleeding off a light green wash, with the piece's hook set
  // in Inter. Source: scratchpad make_thumbnail.py, output committed here.
  "work-prototype-production": "/casestudy/prototype-to-production/00-card-thumbnail.png"
};

/** AI exploration cards, keyed by AIExplorationCard.id */
export const explorationImages: Record<string, string> = {
  "ai-audit-tool": base("1591696205602-2f950c417cb9"), // data / audit
  "ai-shopping": base("1674027392887-751d6396b710"), // mobile shopping
  "whitelabel-starter": base("1576153192396-180ecef2a715"), // ui kit / components
  "spec-diff": base("1515879218367-8466d910aaa4") // code editor
};

/**
 * About gallery — Rishabh's own photos, local rather than Unsplash. `position`
 * is the crop anchor inside the 16:9 frame: the portrait is tall, so a centred
 * crop shows mostly grass and sky — 57% down keeps the face in frame.
 */
export const galleryImages = [
  { src: "/about/rishabh-hills.jpg", alt: "Rishabh standing in tall grass on a hillside", position: "object-[50%_57%]" },
  { src: "/about/amber-fort.jpg", alt: "Amber Fort lit up at dusk above Maota Lake, Jaipur", position: "object-center" }
];

/** About's career-timeline portrait — distinct from the gallery above */
export const timelineImage = { src: base("1517245386807-bb43f82c33c4", 900), alt: "Career timeline" };

/** Fallback for any slot without an explicit image */
export const fallbackImage = base("1551288049-bebda4e38f71");
