"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Text, cn } from "@packages/ds-ui";
import type { HeroSlide } from "@/lib/types";

/** How long each dashboard holds before the carousel advances. */
const INTERVAL_MS = 5000;

/**
 * How long the cross-fade between two dashboards takes. Its own value rather
 * than the shared `--ds-dur-slow` token: at this size a drift-and-fade needs
 * far longer than a button's hover, and the token is site-wide.
 */
const TRANSITION_MS = 1000;

/** A touch has to travel this far across the frame before it counts as a swipe. */
const SWIPE_PX = 48;

/**
 * The hero's dashboard carousel.
 *
 * Slides cross-fade *and* drift sideways — the drift is what tells the eye
 * these are a sequence rather than one picture changing its mind. Underneath,
 * one long, light rule per slide spans the frame; the active one fills
 * left-to-right over INTERVAL_MS, so the page visibly counts down to the next
 * dashboard instead of springing it on the visitor. The hold and the
 * cross-fade are separate: a slide rests for INTERVAL_MS, then takes
 * TRANSITION_MS to hand over.
 *
 * Cross-fade rather than a sliding track: every slide is stacked in the same
 * box, so the hero's height never changes and there is no horizontal track to
 * overflow the page at narrow widths (the failure mode this codebase has hit
 * twice before — see case-shell.tsx).
 *
 * Deliberately NOT paused on hover: the frame spans most of the hero, so a
 * resting cursor parked the carousel on slide one indefinitely — which is
 * exactly how a second dashboard goes unnoticed. It still pauses for keyboard
 * focus (the controls shouldn't move under you), for a hidden tab, and
 * entirely under `prefers-reduced-motion`.
 */
export function HeroCarousel({ slides }: { slides: HeroSlide[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const touchX = useRef<number | null>(null);

  const count = slides.length;
  const go = useCallback((next: number) => setIndex(((next % count) + count) % count), [count]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const autoplay = count > 1 && !paused && !reduced;

  useEffect(() => {
    if (!autoplay) return;
    const id = window.setInterval(() => {
      // A background tab still fires intervals; advancing there would burn
      // through every slide unseen and land on an arbitrary one.
      if (!document.hidden) setIndex((i) => (i + 1) % count);
    }, INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [autoplay, count, index]);

  if (count === 0) return null;

  return (
    <div
      role="group"
      aria-roledescription="carousel"
      aria-label="Dashboards designed by Rishabh"
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(index + 1);
        if (e.key === "ArrowLeft") go(index - 1);
      }}
    >
      <div
        className="relative aspect-[4/5] overflow-hidden rounded-ds-chrome shadow-ds-card-hover sm:aspect-video"
        onTouchStart={(e) => {
          touchX.current = e.touches[0].clientX;
        }}
        onTouchEnd={(e) => {
          if (touchX.current === null) return;
          const dx = e.changedTouches[0].clientX - touchX.current;
          if (Math.abs(dx) > SWIPE_PX) go(index + (dx < 0 ? 1 : -1));
          touchX.current = null;
        }}
      >
        {slides.map((slide, i) => (
          <div
            key={slide.caption}
            aria-hidden={i !== index}
            style={{ transitionDuration: `${TRANSITION_MS}ms` }}
            // Inert rather than unmounted: the images stay decoded, so a
            // cross-fade never flashes an empty frame on the first cycle. The
            // offset is signed by position, so stepping back drifts back.
            className={cn(
              "absolute inset-0 transition-[opacity,transform] ease-[var(--ds-ease-out-expo)] motion-reduce:transition-none",
              i === index
                ? "translate-x-0 opacity-100"
                : cn("pointer-events-none opacity-0", i > index ? "translate-x-8" : "-translate-x-8")
            )}
          >
            {slide.src ? (
              <Image
                src={slide.src}
                alt={slide.alt}
                fill
                priority={i === 0}
                sizes="(min-width: 1200px) 1200px, 100vw"
                className="object-cover object-left-top sm:object-top"
              />
            ) : (
              <PlaceholderSlide caption={slide.caption} />
            )}
          </div>
        ))}
      </div>

      {count > 1 && (
        <>
          {/* One long, light rule per slide, spanning the frame. Each rule's
              button carries vertical padding so a 2px line is still an easy
              target without the line itself getting heavier. */}
          <div className="mt-5 flex items-stretch gap-3">
            {slides.map((slide, i) => (
              <button
                key={slide.caption}
                type="button"
                onClick={() => go(i)}
                aria-label={slide.caption}
                aria-current={i === index}
                className="group flex-1 cursor-pointer py-2 focus-visible:outline-none"
              >
                <span
                  className={cn(
                    "block h-0.5 w-full overflow-hidden rounded-ds-pill bg-ds-hairline transition-colors duration-[var(--ds-dur-fast)]",
                    "group-hover:bg-ds-tag-muted group-focus-visible:ring-2 group-focus-visible:ring-ds-accent group-focus-visible:ring-offset-4 group-focus-visible:ring-offset-ds-hp-page"
                  )}
                >
                  <span
                    // Keyed on the active index so the fill restarts from zero
                    // every time this slide takes over.
                    key={`${index}-${i}`}
                    className={cn(
                      "block h-full origin-left rounded-ds-pill bg-ds-accent",
                      i === index ? "w-full" : "w-0",
                      // Runs whenever autoplay is possible at all, so pausing
                      // freezes the fill where it stands instead of snapping
                      // it to full.
                      i === index && count > 1 && !reduced && "motion-safe:animate-hero-progress"
                    )}
                    style={
                      i === index && count > 1 && !reduced
                        ? { animationDuration: `${INTERVAL_MS}ms`, animationPlayState: paused ? "paused" : "running" }
                        : undefined
                    }
                  />
                </span>
              </button>
            ))}
          </div>

          <div className="mt-3 flex items-center justify-between gap-4">
            <Text variant="hp-caption" as="p" className="!text-ds-hp-muted">
              {slides[index].caption}
            </Text>
            <Text variant="hp-caption" as="p" className="tabular-nums !text-ds-hp-muted">
              {String(index + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
            </Text>
          </div>
        </>
      )}

      {/* Announces the slide to screen readers when the visitor changes it.
          Auto-advance writes here too, but politely — never interrupting. */}
      <p aria-live="polite" className="sr-only">
        {`Slide ${index + 1} of ${count}: ${slides[index].caption}`}
      </p>
    </div>
  );
}

/** Stand-in for a dashboard whose image hasn't been added to `public/` yet. */
function PlaceholderSlide({ caption }: { caption: string }) {
  return (
    <div className="flex size-full flex-col items-center justify-center gap-2 border border-dashed border-ds-hairline bg-ds-surface-mist">
      <Text variant="hp-card-title-sm" as="p" className="!text-ds-hp-muted">
        {caption}
      </Text>
      <Text variant="hp-caption" as="p" className="!text-ds-hp-muted">
        Add this dashboard image to lib/site-content.ts
      </Text>
    </div>
  );
}
