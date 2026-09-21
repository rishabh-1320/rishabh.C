import type { SVGProps } from "react";

/**
 * The site's icon set — one stroke language for every glyph: 16px grid,
 * 1.5 stroke, round caps + joins, `currentColor`. That is the language the
 * existing arrow-up-right (nav Resume, case-study cards) already speaks, so
 * every new glyph is drawn to match it rather than pulled from a library with
 * a different weight.
 *
 * Icons are decorative by default (`aria-hidden`); the control that holds one
 * owns the accessible name. Inside a Button, the button sizes the icon, so
 * `size` only matters when an icon is used on its own.
 */
type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & { size?: number };

function createIcon(name: string, body: JSX.Element, viewBox = "0 0 16 16", strokeWidth = 1.5) {
  function Icon({ size = 16, ...props }: IconProps) {
    return (
      <svg
        width={size}
        height={size}
        viewBox={viewBox}
        fill="none"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        focusable="false"
        {...props}
      >
        {body}
      </svg>
    );
  }
  Icon.displayName = name;
  return Icon;
}

export const ArrowUpRightIcon = createIcon("ArrowUpRightIcon", <path d="M5 11L11 5M11 5H6M11 5V10" />);
export const ArrowRightIcon = createIcon("ArrowRightIcon", <path d="M3.5 8H12.5M12.5 8L8.5 4M12.5 8L8.5 12" />);
export const ArrowLeftIcon = createIcon("ArrowLeftIcon", <path d="M12.5 8H3.5M3.5 8L7.5 4M3.5 8L7.5 12" />);
export const ArrowDownIcon = createIcon("ArrowDownIcon", <path d="M8 3.5V12.5M8 12.5L4 8.5M8 12.5L12 8.5" />);
export const ChevronDownIcon = createIcon("ChevronDownIcon", <path d="M4.5 6.5L8 10L11.5 6.5" />);
export const ChevronRightIcon = createIcon("ChevronRightIcon", <path d="M6.5 4.5L10 8L6.5 11.5" />);
export const ExternalLinkIcon = createIcon(
  "ExternalLinkIcon",
  <path d="M9.5 3H13V6.5M13 3L8 8M11.5 9.5V12C11.5 12.55 11.05 13 10.5 13H4C3.45 13 3 12.55 3 12V5.5C3 4.95 3.45 4.5 4 4.5H6.5" />
);
export const DownloadIcon = createIcon("DownloadIcon", <path d="M8 3V10M8 10L5 7M8 10L11 7M3.5 13H12.5" />);
export const MailIcon = createIcon(
  "MailIcon",
  <>
    <rect x="2.5" y="3.5" width="11" height="9" rx="1" />
    <path d="M3 4.5L8 8.5L13 4.5" />
  </>
);
export const CopyIcon = createIcon(
  "CopyIcon",
  <>
    <rect x="2.5" y="5.5" width="8" height="8" rx="1" />
    <path d="M5.5 5.5V3.5C5.5 2.95 5.95 2.5 6.5 2.5H12.5C13.05 2.5 13.5 2.95 13.5 3.5V9.5C13.5 10.05 13.05 10.5 12.5 10.5H10.5" />
  </>
);
export const CheckIcon = createIcon("CheckIcon", <path d="M3.5 8.5L6.5 11.5L12.5 4.5" />);
export const PlusIcon = createIcon("PlusIcon", <path d="M8 3.5V12.5M3.5 8H12.5" />);
export const CloseIcon = createIcon("CloseIcon", <path d="M4.5 4.5L11.5 11.5M11.5 4.5L4.5 11.5" />);
export const MenuIcon = createIcon("MenuIcon", <path d="M2.5 4.5H13.5M2.5 8H13.5M2.5 11.5H13.5" />);
export const PlayIcon = createIcon("PlayIcon", <path d="M5 3.5L12 8L5 12.5V3.5Z" />);
// Same glyph (and 20-grid / 1.6 stroke) the nav + footer LinkedIn buttons draw today.
export const LinkedinIcon = createIcon(
  "LinkedinIcon",
  <path d="M4 7.5H4.01M4 9V17M10 17V12.5C10 11 11 10 12.5 10C14 10 15 11 15 12.5V17M10 9V17" />,
  "0 0 20 20",
  1.6
);

/** Loading indicator: a faint full ring + a spinning quarter arc. */
export const SpinnerIcon = createIcon(
  "SpinnerIcon",
  <>
    <circle cx="8" cy="8" r="5.5" opacity="0.25" />
    <path d="M13.5 8A5.5 5.5 0 0 0 8 2.5" />
  </>
);

/** Every glyph in the set, keyed by name — for the Storybook icon grid. */
export const icons = {
  ArrowUpRightIcon,
  ArrowRightIcon,
  ArrowLeftIcon,
  ArrowDownIcon,
  ChevronDownIcon,
  ChevronRightIcon,
  ExternalLinkIcon,
  DownloadIcon,
  MailIcon,
  CopyIcon,
  CheckIcon,
  PlusIcon,
  CloseIcon,
  MenuIcon,
  PlayIcon,
  LinkedinIcon,
  SpinnerIcon
};
