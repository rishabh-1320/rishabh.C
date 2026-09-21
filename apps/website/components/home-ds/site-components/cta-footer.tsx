import { ButtonLink, LinkedinIcon, Text } from "@packages/ds-ui";
import { SectionRow } from "./section-row";
import { Block } from "./block";
import { SiteFooter } from "./site-footer";

/**
 * Splits the tagline into quiet-connector / bright-emphasis spans (matching the
 * hero + the Figma CTA). Only used when `emphasize` phrases are passed; case
 * studies pass none and get the plain white line via the caller below.
 */
function EmphasizedTagline({ text, emphasize }: { text: string; emphasize: string[] }) {
  let rest = text;
  const parts: { text: string; strong: boolean }[] = [];
  for (const phrase of emphasize) {
    const idx = rest.toLowerCase().indexOf(phrase.toLowerCase());
    if (idx === -1) continue;
    if (idx > 0) parts.push({ text: rest.slice(0, idx), strong: false });
    parts.push({ text: rest.slice(idx, idx + phrase.length), strong: true });
    rest = rest.slice(idx + phrase.length);
  }
  if (rest) parts.push({ text: rest, strong: false });
  return (
    <>
      {parts.map((p, i) => (
        <span key={i} className={p.strong ? "text-ds-on-ink-warm" : "text-ds-nav-muted"}>
          {p.text}
        </span>
      ))}
    </>
  );
}

/**
 * The closing CTA (dark, brand mark + tagline, matching the Hero's eyebrow/
 * name/headline treatment) + the site footer bar — always paired at the tail
 * of the page, one component so the dark-surface chrome can't drift between
 * the two halves. Figma's CTA ships with no contact buttons at all; a single
 * LinkedIn button is kept here by explicit request so the page still offers
 * one way to reach out.
 */
export function CtaFooter({
  closingLine,
  email,
  linkedinUrl,
  resumeUrl,
  footerNote,
  location,
  emphasize
}: {
  closingLine: string;
  email: string;
  linkedinUrl: string;
  resumeUrl: string;
  footerNote: string;
  location: string;
  emphasize?: string[];
}) {
  return (
    <footer className="bg-ds-surface-ink ds-inverted">
      <div className="border-b border-ds-hairline-dark py-[86px]">
        <SectionRow>
        <Block width="wide" border="none" pad="none">
          <div className="flex flex-col items-center gap-10 text-center">
            <div className="flex flex-col items-center gap-3">
              <Text variant="hp-eyebrow-loose">Product Designer</Text>
              <Text variant="hp-brand" className="text-ds-on-ink-warm">
                Rishabh<span className="text-ds-accent">.</span>
              </Text>
              <Text variant="hp-headline" as="p" className="mt-3 max-w-[800px] text-white">
                {emphasize && emphasize.length > 0 ? (
                  <EmphasizedTagline text={closingLine} emphasize={emphasize} />
                ) : (
                  closingLine
                )}
              </Text>
            </div>

            <ButtonLink
              href={linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="inverse"
              size="lg"
              shape="rounded"
              leadingIcon={<LinkedinIcon />}
            >
              LinkedIn
            </ButtonLink>
          </div>
        </Block>
        </SectionRow>
      </div>

      <SiteFooter
        email={email}
        linkedinUrl={linkedinUrl}
        resumeUrl={resumeUrl}
        footerNote={footerNote}
        location={location}
      />
    </footer>
  );
}
