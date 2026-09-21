import Link from "next/link";
import { Text, cn } from "@packages/ds-ui";
import { SectionRow } from "./section-row";
import { Block } from "./block";
import { CASE_STUDIES } from "@/components/case-study/more-projects";
import { homeContent } from "@/lib/site-content";

/**
 * The site footer — the bar beneath the closing CTA.
 *
 * It used to be one line: wordmark, copyright, location. Now it does the job a
 * footer on a portfolio actually has — a second way into the work for anyone
 * who reached the bottom of a page, and the contact details in the one place
 * people look for them.
 *
 * Data comes from two places on purpose: the contact details are passed down
 * from `CtaFooter` (which already receives them), while the navigation lists
 * are read straight from the content file, the same way `MoreProjects` owns its
 * own list. The case studies are literally that list, imported rather than
 * restated, so a new case study can't appear in one place and be missing here.
 *
 * Rendered inside the footer's `ds-inverted` dark surface, so every colour here
 * is an on-ink token.
 */

/** One column of links. */
function FooterNav({ heading, children }: { heading: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-4">
      <Text variant="hp-eyebrow-loose" as="h2" className="uppercase !text-ds-nav-muted">
        {heading}
      </Text>
      <ul className="flex flex-col gap-3">{children}</ul>
    </div>
  );
}

const LINK_CLASS =
  "font-ds-inter text-[15px] font-normal leading-[1.4] tracking-[-0.01em] text-ds-on-ink-faint " +
  "transition-colors duration-[var(--ds-dur-fast)] hover:text-ds-on-ink-warm " +
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ds-accent focus-visible:ring-offset-4 " +
  "focus-visible:ring-offset-ds-surface-ink rounded-ds-control";

function FooterLink({
  href,
  external,
  children
}: {
  href: string;
  external?: boolean;
  children: React.ReactNode;
}) {
  return (
    <li>
      {external ? (
        <a href={href} target="_blank" rel="noopener noreferrer" className={LINK_CLASS}>
          {children}
        </a>
      ) : (
        <Link href={href} className={LINK_CLASS}>
          {children}
        </Link>
      )}
    </li>
  );
}

export function SiteFooter({
  email,
  linkedinUrl,
  resumeUrl,
  footerNote,
  location
}: {
  email: string;
  linkedinUrl: string;
  resumeUrl: string;
  footerNote: string;
  location: string;
}) {
  // "Open to work · Bangalore, IST (UTC +5:30)" — the status line the content
  // file has always carried. The location is shown beside it already, so only
  // the availability half is used here.
  const availability = homeContent.statusBarText.split("·")[0].trim();

  return (
    <div className="py-16">
      <SectionRow>
        <Block width="wide" border="none" pad="none">
          <div className="flex flex-col gap-12 md:flex-row md:justify-between">
            {/* Identity: wordmark, whether I'm available, and where I am. */}
            <div className="flex max-w-[280px] flex-col gap-4">
              <Link href="/" className="font-ds-inter text-[20px] font-light">
                <span className="text-ds-on-ink-warm">Portfolio website</span>
                <span className="text-ds-accent">.</span>
              </Link>

              <p className="flex items-center gap-2">
                {/* Not aria-hidden decoration alone: the dot is the status, so
                    the text beside it has to say it too — which it does. */}
                <span aria-hidden="true" className="size-2 shrink-0 rounded-ds-pill bg-ds-positive" />
                <span className="font-ds-inter text-[15px] font-normal leading-[1.4] text-ds-on-ink-warm">
                  {availability}
                </span>
              </p>

              <Text variant="hp-caption" as="p" className="!text-ds-on-ink-faint">
                {location}
              </Text>
            </div>

            <nav aria-label="Footer" className="flex flex-col gap-10 sm:flex-row sm:gap-16">
              <FooterNav heading="Navigate">
                <FooterLink href="/">Home</FooterLink>
                <FooterLink href="/#work">Work</FooterLink>
                <FooterLink href="/#about">About</FooterLink>
              </FooterNav>

              <FooterNav heading="Case studies">
                {CASE_STUDIES.map((c) => (
                  <FooterLink key={c.id} href={c.href}>
                    {c.title}
                  </FooterLink>
                ))}
              </FooterNav>

              <FooterNav heading="Contact">
                <FooterLink href={`mailto:${email}`} external>
                  Email
                </FooterLink>
                <FooterLink href={linkedinUrl} external>
                  LinkedIn
                </FooterLink>
                <FooterLink href={resumeUrl} external>
                  Résumé
                </FooterLink>
              </FooterNav>
            </nav>
          </div>

          <div
            className={cn(
              "mt-14 flex flex-col gap-3 border-t border-ds-hairline-on-ink pt-8",
              "sm:flex-row sm:items-center sm:justify-between"
            )}
          >
            <Text variant="hp-caption" as="p" className="!text-ds-on-ink-faint">
              {footerNote}
            </Text>
            {/* The colophon is evidence, not decoration: this site is the same
                design-in-code claim the case studies make. */}
            <Text variant="hp-caption" as="p" className="!text-ds-on-ink-faint">
              Designed in code with Next.js, Tailwind and this site&rsquo;s own design system.
            </Text>
          </div>
        </Block>
      </SectionRow>
    </div>
  );
}
