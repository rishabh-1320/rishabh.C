import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ElementType, ReactNode } from "react";
import { cn } from "./cn";
import { SpinnerIcon } from "./icons";

/**
 * The site's one button, traced from the buttons the 2026 homepage already
 * draws by hand:
 *
 *   primary   — the nav's orange Resume / LinkedIn pill (40px, 14px Inter 400)
 *   secondary — white on a hairline border, the quiet partner to primary
 *   ghost     — the nav's text links (muted text, sunken wash on hover)
 *   inverse   — the dark CTA footer's veiled LinkedIn button
 *
 * Deliberately calm: hover only shifts colour (no lift, no shadow), and the
 * press is a 2% scale-down. Every value comes from `--ds-*` tokens.
 *
 * `cn` is a plain join (no class merging), so no two maps below may set the
 * same property — each concern (colour / size / shape) owns its own classes.
 */

export type ButtonVariant = "primary" | "secondary" | "ghost" | "inverse";
export type ButtonSize = "sm" | "md" | "lg";
export type ButtonShape = "pill" | "rounded";

const BASE =
  "relative inline-flex shrink-0 select-none items-center justify-center whitespace-nowrap border " +
  "font-ds-inter font-normal tracking-[-0.015em] cursor-pointer " +
  "transition-[background-color,border-color,color,transform] duration-[var(--ds-dur-fast)] ease-[var(--ds-ease-out-quart)] " +
  "outline-none focus-visible:ring-2 focus-visible:ring-ds-accent focus-visible:ring-offset-2 " +
  "motion-safe:active:scale-[0.98] " +
  "disabled:pointer-events-none disabled:opacity-40 aria-disabled:pointer-events-none aria-disabled:opacity-40";

const VARIANT: Record<ButtonVariant, string> = {
  primary:
    "border-transparent bg-ds-accent text-ds-on-accent hover:bg-ds-accent-hover active:bg-ds-accent-hover " +
    "focus-visible:ring-offset-ds-hp-page",
  secondary:
    "border-ds-hairline bg-ds-surface-paper text-ds-heading hover:border-ds-border-strong hover:bg-ds-surface-sunken " +
    "active:bg-ds-surface-sunken focus-visible:ring-offset-ds-hp-page",
  ghost:
    "border-transparent bg-transparent text-ds-nav-muted hover:bg-ds-surface-sunken hover:text-ds-heading " +
    "active:bg-ds-surface-sunken focus-visible:ring-offset-ds-hp-page",
  inverse:
    "border-ds-surface-veil bg-ds-surface-veil text-ds-on-ink hover:border-ds-accent hover:bg-ds-accent " +
    "active:bg-ds-accent-hover focus-visible:ring-offset-ds-surface-ink"
};

// Heights sit on the 8px grid; md is exactly the nav's 40px button.
const SIZE: Record<ButtonSize, string> = {
  sm: "h-8 gap-1.5 px-3 text-ds-caption [&_svg]:size-3.5",
  md: "h-10 gap-2 px-4 text-ds-hp-label [&_svg]:size-4",
  lg: "h-12 gap-2.5 px-6 text-ds-hp-body [&_svg]:size-5"
};

// Icon-only buttons are square (a circle when pill) at the same heights.
const ICON_SIZE: Record<ButtonSize, string> = {
  sm: "size-8 [&_svg]:size-3.5",
  md: "size-10 [&_svg]:size-4",
  lg: "size-12 [&_svg]:size-5"
};

// "rounded" follows the site's existing radii: the nav links' 6px control
// radius at sm/md, the CTA footer button's 8px card radius at lg.
const SHAPE: Record<ButtonShape, Record<ButtonSize, string>> = {
  pill: { sm: "rounded-ds-pill", md: "rounded-ds-pill", lg: "rounded-ds-pill" },
  rounded: { sm: "rounded-ds-control", md: "rounded-ds-control", lg: "rounded-ds-card" }
};

type StyleProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  shape?: ButtonShape;
  fullWidth?: boolean;
  className?: string;
};

/** A labelled button, optionally with an icon either side — or an icon-only one, which must be named. */
type ContentProps =
  | { children: ReactNode; leadingIcon?: ReactNode; trailingIcon?: ReactNode; icon?: never }
  | { icon: ReactNode; "aria-label": string; children?: never; leadingIcon?: never; trailingIcon?: never };

/** The class string for a given look — for the rare element that can't be a Button or ButtonLink. */
export function buttonClasses({
  variant = "primary",
  size = "md",
  shape = "pill",
  fullWidth = false,
  iconOnly = false,
  className
}: StyleProps & { iconOnly?: boolean } = {}) {
  return cn(
    BASE,
    VARIANT[variant],
    iconOnly ? ICON_SIZE[size] : SIZE[size],
    SHAPE[shape][size],
    fullWidth && "w-full",
    className
  );
}

function Content({
  icon,
  leadingIcon,
  trailingIcon,
  children,
  loading = false
}: {
  icon?: ReactNode;
  leadingIcon?: ReactNode;
  trailingIcon?: ReactNode;
  children?: ReactNode;
  loading?: boolean;
}) {
  return (
    <>
      {/* `contents` keeps the button's own flex gap between icon and label;
          while loading it goes invisible (not removed) so the width holds. */}
      <span className={cn("contents", loading && "invisible")}>
        {icon ?? (
          <>
            {leadingIcon}
            {children}
            {trailingIcon}
          </>
        )}
      </span>
      {loading && (
        <span className="absolute inset-0 flex items-center justify-center">
          <SpinnerIcon className="animate-spin motion-reduce:animate-none" />
        </span>
      )}
    </>
  );
}

export type ButtonProps = StyleProps &
  ContentProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children"> & {
    /** Shows a spinner in place of the content, keeps the width, and ignores clicks. */
    loading?: boolean;
  };

export function Button({
  variant,
  size,
  shape,
  fullWidth,
  className,
  loading = false,
  icon,
  leadingIcon,
  trailingIcon,
  children,
  type = "button",
  onClick,
  ...props
}: ButtonProps) {
  return (
    <button
      type={loading ? "button" : type}
      aria-busy={loading || undefined}
      onClick={loading ? undefined : onClick}
      className={cn(
        buttonClasses({ variant, size, shape, fullWidth, iconOnly: icon != null, className }),
        loading && "pointer-events-none"
      )}
      {...props}
    >
      <Content icon={icon} leadingIcon={leadingIcon} trailingIcon={trailingIcon} loading={loading}>
        {children}
      </Content>
    </button>
  );
}

export type ButtonLinkProps = StyleProps &
  ContentProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "children"> & {
    /** Render through another link component (e.g. next/link) instead of a bare `<a>`. */
    as?: ElementType;
    /** Links have no native disabled state — this drops the href and marks it aria-disabled. */
    disabled?: boolean;
  };

export function ButtonLink({
  variant,
  size,
  shape,
  fullWidth,
  className,
  icon,
  leadingIcon,
  trailingIcon,
  children,
  as: Component = "a",
  disabled = false,
  href,
  ...props
}: ButtonLinkProps) {
  return (
    <Component
      href={disabled ? undefined : href}
      aria-disabled={disabled || undefined}
      tabIndex={disabled ? -1 : undefined}
      className={buttonClasses({ variant, size, shape, fullWidth, iconOnly: icon != null, className })}
      {...props}
    >
      <Content icon={icon} leadingIcon={leadingIcon} trailingIcon={trailingIcon}>
        {children}
      </Content>
    </Component>
  );
}
