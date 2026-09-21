"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRightIcon,
  Button,
  ButtonLink,
  CloseIcon,
  LinkedinIcon,
  MenuIcon,
  Text,
  cn
} from "@packages/ds-ui";
import { SectionRow } from "./section-row";
import { Block } from "./block";

/** How far past the very top the page must scroll before the nav frosts in. */
const SCROLL_THRESHOLD = 24;

const HOME_LINKS = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" }
];

type NavLink = { label: string; href: string };

/**
 * The site's own nav shell — a floating rounded-16 pill. Transparent at the
 * very top (page load, no scroll yet) so it reads as part of the page, then
 * frosts in — soft translucent background, backdrop blur, a very soft
 * diffuse shadow — once the page has scrolled past SCROLL_THRESHOLD, so it
 * stays legible over whatever content is now behind it. The two states
 * cross-fade via a transition rather than snapping. Self-contained so any
 * page drops it in.
 *
 * `links` defaults to the homepage's in-page anchors; pages away from home
 * (case studies) pass absolute anchors (e.g. `/#work`) so the same nav works
 * from any route.
 */
export function NavBar({
  resumeUrl,
  linkedinUrl,
  links = HOME_LINKS
}: {
  resumeUrl: string;
  linkedinUrl: string;
  links?: NavLink[];
}) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > SCROLL_THRESHOLD);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full py-4">
      <SectionRow>
      {/* padX="none": the pill must span the full 1200-wide column edge-to-edge
          (its own px-4 handles the Figma px-[16px]) — Block's default gutter
          padding would otherwise inset it an extra 24px past the rails. */}
      <Block width="wide" border="none" pad="none" padX="none">
        <nav
          className={cn(
            "flex items-center justify-between rounded-ds-shell px-4 py-2 transition-[background-color,box-shadow] duration-[var(--ds-dur-default)]",
            scrolled && "bg-ds-surface-nav shadow-ds-nav backdrop-blur-md"
          )}
        >
          <Link
            href="/"
            className="font-ds-inter text-[24px] font-light text-ds-nav-muted transition-colors duration-[var(--ds-dur-fast)] hover:text-ds-heading"
          >
            Portfolio website
            <span className="text-ds-accent">.</span>
          </Link>

          <div className="hidden items-center gap-2 md:flex">
            {links.map((l) => (
              <ButtonLink key={l.label} href={l.href} variant="ghost" shape="rounded">
                {l.label}
              </ButtonLink>
            ))}
            <ButtonLink
              href={resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              leadingIcon={<ArrowUpRightIcon />}
            >
              Resume
            </ButtonLink>
            <ButtonLink
              href={linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              icon={<LinkedinIcon />}
              aria-label="LinkedIn"
            />
          </div>

          <Button
            variant="ghost"
            icon={open ? <CloseIcon /> : <MenuIcon />}
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="md:hidden"
          />
        </nav>

        {open && (
          <div className="mt-2 rounded-ds-card border border-ds-hairline bg-ds-surface-paper p-4 md:hidden">
            <div className="flex flex-col">
              {links.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="group border-t border-ds-hairline py-3 first:border-t-0"
                >
                  <Text variant="hp-body" as="span" className="transition-colors duration-[var(--ds-dur-fast)] group-hover:!text-ds-accent">
                    {l.label}
                  </Text>
                </a>
              ))}
              <div className="mt-3 flex items-center gap-2">
                <ButtonLink
                  href={resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                  size="lg"
                  leadingIcon={<ArrowUpRightIcon />}
                  className="flex-1"
                >
                  Resume
                </ButtonLink>
                <ButtonLink
                  href={linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                  size="lg"
                  icon={<LinkedinIcon />}
                  aria-label="LinkedIn"
                />
              </div>
            </div>
          </div>
        )}
      </Block>
      </SectionRow>
    </header>
  );
}
