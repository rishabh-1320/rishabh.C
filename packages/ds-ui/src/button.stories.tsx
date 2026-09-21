import { useEffect, type ReactNode } from "react";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Button, ButtonLink, type ButtonVariant, type ButtonSize } from "./button";
import {
  ArrowDownIcon,
  ArrowLeftIcon,
  ArrowRightIcon,
  ArrowUpRightIcon,
  ChevronDownIcon,
  CloseIcon,
  CopyIcon,
  DownloadIcon,
  LinkedinIcon,
  MailIcon,
  MenuIcon,
  PlayIcon,
  PlusIcon,
  icons
} from "./icons";

const VARIANTS: ButtonVariant[] = ["primary", "secondary", "ghost", "inverse"];
const SIZES: ButtonSize[] = ["sm", "md", "lg"];

const iconOptions = { none: undefined, ...Object.fromEntries(Object.entries(icons).map(([k, I]) => [k, <I key={k} />])) };

const meta = {
  title: "ds-ui/Button",
  component: Button,
  parameters: { layout: "padded" },
  argTypes: {
    variant: { control: "inline-radio", options: VARIANTS },
    size: { control: "inline-radio", options: SIZES },
    shape: { control: "inline-radio", options: ["pill", "rounded"] },
    leadingIcon: { control: "select", options: Object.keys(iconOptions), mapping: iconOptions },
    trailingIcon: { control: "select", options: Object.keys(iconOptions), mapping: iconOptions },
    icon: { table: { disable: true } }
  },
  args: { children: "Resume", variant: "primary", size: "md", shape: "pill", disabled: false, loading: false }
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

/* ── helpers ────────────────────────────────────────────────────────────── */

/**
 * Hover / pressed / focus can't be screenshotted statically, so this copies
 * every `:hover`, `:active` and `:focus-visible` rule in the page's CSS into
 * a `.pseudo-*` class twin — the same trick storybook-addon-pseudo-states
 * uses — letting the States matrix pin each cell to one state.
 */
const PSEUDO: [RegExp, string][] = [
  [/:hover/g, ".pseudo-hover"],
  [/:active/g, ".pseudo-active"],
  [/:focus-visible/g, ".pseudo-focus-visible"]
];

function twinRules(rules: CSSRuleList): string[] {
  const out: string[] = [];
  for (const rule of Array.from(rules)) {
    if (rule instanceof CSSStyleRule && PSEUDO.some(([re]) => rule.selectorText.match(re))) {
      const sel = PSEUDO.reduce((s, [re, cls]) => s.replace(re, cls), rule.selectorText);
      out.push(`${sel}{${rule.style.cssText}}`);
    } else if (rule instanceof CSSMediaRule) {
      const inner = twinRules(rule.cssRules);
      if (inner.length) out.push(`@media ${rule.conditionText}{${inner.join("")}}`);
    }
  }
  return out;
}

function PseudoStates({ children }: { children: ReactNode }) {
  useEffect(() => {
    const css: string[] = [];
    for (const sheet of Array.from(document.styleSheets)) {
      try {
        css.push(...twinRules(sheet.cssRules));
      } catch {
        /* cross-origin sheet (fonts) — nothing of ours in it */
      }
    }
    const el = document.createElement("style");
    el.dataset.pseudoStates = "";
    el.textContent = css.join("\n");
    document.head.appendChild(el);
    return () => el.remove();
  }, []);
  return <>{children}</>;
}

function Dark({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`ds-inverted rounded-ds-card bg-ds-surface-ink p-6 ${className}`}>{children}</div>;
}

function Label({ children }: { children: ReactNode }) {
  return <span className="font-ds-inter text-ds-caption text-ds-hp-muted">{children}</span>;
}

/* ── stories ────────────────────────────────────────────────────────────── */

/** Every prop on a control — the place to poke at combinations. */
export const Playground: Story = {
  render: (args) =>
    args.variant === "inverse" ? (
      <Dark className="inline-block">
        <Button {...args} />
      </Dark>
    ) : (
      <Button {...args} />
    )
};

/** The four variants. Inverse only lives on dark (ink) surfaces, like the CTA footer. */
export const Variants: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-4">
      <Button variant="primary" leadingIcon={<ArrowUpRightIcon />}>Resume</Button>
      <Button variant="secondary">View case study</Button>
      <Button variant="ghost">About</Button>
      <Dark>
        <Button variant="inverse" size="lg" shape="rounded" leadingIcon={<LinkedinIcon />}>
          LinkedIn
        </Button>
      </Dark>
    </div>
  )
};

/** sm 32px · md 40px (the nav's size) · lg 48px — labelled and icon-only. */
export const Sizes: Story = {
  render: () => (
    <div className="flex flex-col gap-6">
      {VARIANTS.filter((v) => v !== "inverse").map((variant) => (
        <div key={variant} className="flex flex-wrap items-center gap-4">
          {SIZES.map((size) => (
            <Button key={size} variant={variant} size={size} trailingIcon={<ArrowRightIcon />}>
              Button {size}
            </Button>
          ))}
          {SIZES.map((size) => (
            <Button key={`i-${size}`} variant={variant} size={size} icon={<ArrowUpRightIcon />} aria-label="Open" />
          ))}
        </div>
      ))}
    </div>
  )
};

/** Icon placement: leading, trailing, icon-only — and the site's typical pairings. */
export const WithIcons: Story = {
  render: () => (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center gap-4">
        <Label>Leading</Label>
        <Button leadingIcon={<ArrowUpRightIcon />}>Resume</Button>
        <Button variant="secondary" leadingIcon={<DownloadIcon />}>Download PDF</Button>
        <Button variant="secondary" leadingIcon={<MailIcon />}>Email me</Button>
        <Button variant="ghost" leadingIcon={<ArrowLeftIcon />}>All work</Button>
      </div>
      <div className="flex flex-wrap items-center gap-4">
        <Label>Trailing</Label>
        <Button trailingIcon={<ArrowRightIcon />}>Read case study</Button>
        <Button variant="secondary" trailingIcon={<ChevronDownIcon />}>More projects</Button>
        <Button variant="ghost" trailingIcon={<ArrowDownIcon />}>Scroll to work</Button>
      </div>
      <div className="flex flex-wrap items-center gap-4">
        <Label>Icon-only</Label>
        <Button icon={<LinkedinIcon />} aria-label="LinkedIn" />
        <Button variant="secondary" icon={<ArrowUpRightIcon />} aria-label="Open case study" />
        <Button variant="secondary" icon={<CopyIcon />} aria-label="Copy email" />
        <Button variant="secondary" icon={<PlayIcon />} aria-label="Play video" />
        <Button variant="ghost" icon={<MenuIcon />} aria-label="Open menu" />
        <Button variant="ghost" icon={<CloseIcon />} aria-label="Close" />
        <Button variant="ghost" shape="rounded" icon={<PlusIcon />} aria-label="Add" />
      </div>
    </div>
  )
};

const STATES = [
  { name: "Default", props: {} },
  { name: "Hover", props: { className: "pseudo-hover" } },
  { name: "Pressed", props: { className: "pseudo-hover pseudo-active" } },
  { name: "Focus", props: { className: "pseudo-focus-visible" } },
  { name: "Disabled", props: { disabled: true } },
  { name: "Loading", props: { loading: true } }
] as const;

/** Every variant × every state, pinned so they can be compared side by side. */
export const States: Story = {
  render: () => (
    <PseudoStates>
      <div className="grid grid-cols-[auto_repeat(6,minmax(0,1fr))] items-center gap-x-6 gap-y-5 overflow-x-auto">
        <span />
        {STATES.map((s) => (
          <Label key={s.name}>{s.name}</Label>
        ))}
        {VARIANTS.map((variant) => {
          const row = STATES.map((s) => {
            const btn = (
              <Button variant={variant} leadingIcon={<ArrowUpRightIcon />} {...s.props}>
                Resume
              </Button>
            );
            return (
              <div key={s.name} className={variant === "inverse" ? "ds-inverted -m-3 rounded-ds-card bg-ds-surface-ink p-3" : ""}>
                {btn}
              </div>
            );
          });
          return [
            <Label key={variant}>{variant}</Label>,
            ...row
          ];
        })}
      </div>
    </PseudoStates>
  )
};

/** pill (default — the nav) vs rounded (6px control at sm/md, 8px card at lg — the CTA footer). */
export const Shapes: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      {(["pill", "rounded"] as const).map((shape) => (
        <div key={shape} className="flex flex-wrap items-center gap-4">
          {SIZES.map((size) => (
            <Button key={size} shape={shape} size={size} variant="secondary">
              {shape} {size}
            </Button>
          ))}
          <Button shape={shape} variant="secondary" icon={<PlusIcon />} aria-label="Add" />
        </div>
      ))}
    </div>
  )
};

/** Anchors styled as buttons — `as` renders through next/link; `disabled` drops the href. */
export const AsLink: StoryObj<typeof ButtonLink> = {
  render: () => (
    <div className="flex flex-wrap items-center gap-4">
      <ButtonLink href="#" leadingIcon={<ArrowUpRightIcon />} target="_blank" rel="noopener noreferrer">
        Resume
      </ButtonLink>
      <ButtonLink href="#" variant="secondary" trailingIcon={<ArrowRightIcon />}>
        Back home
      </ButtonLink>
      <ButtonLink href="#" variant="secondary" disabled>
        Coming soon
      </ButtonLink>
    </div>
  )
};

/** Full width — e.g. the mobile menu's Resume button. */
export const FullWidth: Story = {
  render: () => (
    <div className="flex max-w-sm gap-2">
      <Button fullWidth leadingIcon={<ArrowUpRightIcon />}>Resume</Button>
      <Button icon={<LinkedinIcon />} aria-label="LinkedIn" />
    </div>
  )
};

/**
 * The buttons dropped into the site's real surfaces — the floating nav and the
 * dark CTA footer — to judge fit before anything is swapped in the site.
 */
export const InContext: Story = {
  parameters: { layout: "fullscreen" },
  render: () => (
    <div className="flex flex-col gap-10 bg-ds-hp-page py-10">
      <div className="mx-auto w-full max-w-ds-hp px-4">
        <nav className="flex items-center justify-between rounded-ds-shell bg-ds-surface-nav px-4 py-2 shadow-ds-nav">
          <span className="font-ds-inter text-[24px] font-light text-ds-nav-muted">
            Portfolio website<span className="text-ds-accent">.</span>
          </span>
          <div className="flex items-center gap-2">
            <ButtonLink href="#" variant="ghost" shape="rounded">Work</ButtonLink>
            <ButtonLink href="#" variant="ghost" shape="rounded">About</ButtonLink>
            <ButtonLink href="#" leadingIcon={<ArrowUpRightIcon />}>Resume</ButtonLink>
            <ButtonLink href="#" icon={<LinkedinIcon />} aria-label="LinkedIn" />
          </div>
        </nav>
      </div>

      <div className="mx-auto flex w-full max-w-ds-hp flex-wrap items-center gap-3 px-4">
        <Button trailingIcon={<ArrowRightIcon />}>Read case study</Button>
        <Button variant="secondary" leadingIcon={<ArrowLeftIcon />}>All work</Button>
      </div>

      <footer className="ds-inverted bg-ds-surface-ink py-16">
        <div className="flex flex-col items-center gap-8 text-center">
          <span className="font-ds-inter text-ds-hp-brand text-ds-on-ink-warm">
            Rishabh<span className="text-ds-accent">.</span>
          </span>
          <div className="flex gap-3">
            <ButtonLink href="#" variant="inverse" size="lg" shape="rounded" leadingIcon={<LinkedinIcon />}>
              LinkedIn
            </ButtonLink>
            <ButtonLink href="#" variant="inverse" size="lg" shape="rounded" leadingIcon={<MailIcon />}>
              Email
            </ButtonLink>
          </div>
        </div>
      </footer>
    </div>
  )
};

/** The whole icon set — 16px grid, 1.5 stroke, currentColor. */
export const Icons: Story = {
  render: () => (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-6">
      {Object.entries(icons).map(([name, Icon]) => (
        <div key={name} className="flex flex-col items-center gap-3 rounded-ds-card border border-ds-hairline bg-ds-surface-paper p-4 text-ds-heading">
          <Icon size={24} />
          <Label>{name.replace(/Icon$/, "")}</Label>
        </div>
      ))}
    </div>
  )
};
