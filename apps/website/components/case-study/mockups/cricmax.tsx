import type { ReactNode } from "react";

/**
 * Cricmax visual placeholders. Each fills a `VisualBlock` well and carries only
 * the text the source's VISUAL briefs specify for that image (the rules-file
 * excerpt, the pipeline diagram, the prompt, the chart, the stated tests) — no
 * invented screens, terminal output or file contents. Replace each with the
 * real image as it's produced; the brief for each is in
 * `Source dump/cs-cricmax-ai-design-system.md`.
 */

/** Fills the well; labelled so it's never mistaken for the finished visual. */
function Placeholder({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="absolute inset-0 flex flex-col gap-3 overflow-auto bg-ds-surface-sunken p-4 md:gap-4 md:p-8">
      <span className="font-ds-sans text-[10px] font-semibold uppercase tracking-wide text-ds-ink-muted">
        Visual placeholder · {label}
      </span>
      <div className="flex min-h-0 flex-1 flex-col justify-center">{children}</div>
    </div>
  );
}

/** Verbatim monospace text — whitespace matters, it's laid out as in the source. */
function Mono({ children }: { children: string }) {
  return (
    <pre className="overflow-x-auto whitespace-pre font-mono text-[9px] leading-snug text-ds-ink-soft sm:text-[11px] md:text-[13px]">
      {children}
    </pre>
  );
}

/** One labelled panel in a multi-panel placeholder. */
function Panel({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="flex min-w-0 flex-1 flex-col gap-2 rounded-ds-md border border-ds-border bg-ds-surface-raised p-3 md:p-4">
      <span className="font-ds-sans text-[11px] font-semibold text-ds-ink md:text-ds-caption">{title}</span>
      {children}
    </div>
  );
}

function Note({ children }: { children: ReactNode }) {
  return <span className="font-ds-sans text-[11px] text-ds-ink-muted md:text-ds-caption">{children}</span>;
}

/* VISUAL 1 — What it reads before it writes */
export function RulesFileVisual() {
  return (
    <Placeholder label="What it reads before it writes">
      <Mono>{`LIST CARD
  for       several records, scannable, one line each
  never     a single record — use Detail Shell
  never     more than two actions per row

IF YOU NEED                          USE
  one record, full detail            Detail Shell
  tabular data, sortable             DataTable
  a status that changes over time    Status Pill + tone token`}</Mono>
    </Placeholder>
  );
}

/* VISUAL 2 — How it works */
export function PipelineVisual() {
  return (
    <Placeholder label="How it works">
      <div className="flex flex-col gap-3">
        <Mono>{`FIGMA ───────┐
values,      │
token meaning│
             │
ZEROHEIGHT ──┼──▶  THE RULES  ──▶  GENERATOR  ──▶ ▣ ──▶ ▣ ──▶ ▣ ──▶ ship
what each    │    components         loads only    on     pre-   choice
component    │    decisions          what this     write  commit review
is never for │    page rules         page needs
             │    examples                 │
CODE ────────┘                             └──▶ nothing fits? ──▶ STOPS
props, types`}</Mono>
        <Note>Code may request a token, only Figma may author one.</Note>
      </div>
    </Placeholder>
  );
}

/* VISUAL 3 — One prompt, one screen */
export function PromptVisual() {
  return (
    <Placeholder label="One prompt, one screen">
      <div className="flex h-full flex-col gap-3 sm:flex-row">
        <Panel title="The request">
          <span className="font-mono text-[11px] text-ds-ink md:text-ds-caption">
            &ldquo;build the payments history page for a parent&rdquo;
          </span>
        </Panel>
        <Panel title="The screen it returned">
          <Note>Unedited, with the components it chose labelled.</Note>
        </Panel>
      </div>
    </Placeholder>
  );
}

/* VISUAL 4 — The escalation */
export function EscalationVisual() {
  return (
    <Placeholder label="The escalation">
      <div className="flex h-full flex-col gap-3 sm:flex-row">
        <Panel title="The request">
          <Note>The impossible clause marked: show the venue on a map.</Note>
        </Panel>
        <Panel title="The decision record">
          <Note>What it considered, and why each option failed.</Note>
        </Panel>
        <Panel title="The interim">
          <Note>Shipped from an existing component, tracked marker in the code.</Note>
        </Panel>
      </div>
    </Placeholder>
  );
}

/* VISUAL 5 — Down only */
export function RatchetVisual() {
  return (
    <Placeholder label="Down only">
      <div className="flex flex-col gap-3">
        <Note>Can this file&apos;s count go up?</Note>
        <Mono>{`total          7,423  ────────────────────▶  6,143
parent pages       0  ▏

per file       ████████░░  can only move left`}</Mono>
      </div>
    </Placeholder>
  );
}

/* VISUAL 6 — The build it blocked was mine */
export function BlockedBuildVisual() {
  return (
    <Placeholder label="The build it blocked was mine">
      <div className="flex h-full flex-col gap-3 sm:flex-row">
        <Panel title="Terminal output, unedited" />
        <Panel title="The failing pair, at size">
          <span className="font-mono text-[11px] text-ds-ink md:text-ds-caption">2.06:1 against a 3:1 requirement</span>
        </Panel>
      </div>
    </Placeholder>
  );
}

/* VISUAL 7 — One status, two colours */
export function StatusPillsVisual() {
  return (
    <Placeholder label="One status, two colours">
      <div className="flex h-full flex-col gap-3">
        <Note>Same session. Same status. Same day.</Note>
        <div className="flex flex-1 flex-col gap-3 sm:flex-row">
          <Panel title="Parent home" />
          <Panel title="Parent schedule" />
        </div>
      </div>
    </Placeholder>
  );
}
