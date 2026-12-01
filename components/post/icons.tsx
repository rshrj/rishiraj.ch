/**
 * Monochrome line icons for long-form posts.
 *
 * Swiss treatment: one 1.5px stroke weight on a 24px grid, square caps and
 * mitred joins, drawn in `currentColor` so they take the text colour (and
 * follow light/dark mode). Icons are always decorative and sit next to a text
 * label, so they are hidden from screen readers.
 */

const PATHS = {
  // ideas & asides
  bulb: (
    <>
      <path d="M9 18h6M10 21h4" />
      <path d="M12 3a6 6 0 0 0-3.6 10.8c.7.6 1.1 1.3 1.1 2.2h5c0-.9.4-1.6 1.1-2.2A6 6 0 0 0 12 3z" />
    </>
  ),
  info: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v6M12 7v1" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z" />
      <path d="M9 12l2 2 4-4" />
    </>
  ),
  // things
  box: (
    <>
      <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z" />
      <path d="M4 7.5l8 4.5 8-4.5M12 12v9" />
    </>
  ),
  code: <path d="M8 7l-5 5 5 5M16 7l5 5-5 5" />,
  compress: <path d="M4 9h5V4M20 9h-5V4M4 15h5v5M20 15h-5v5" />,
  file: <path d="M6 3h8l4 4v14H6zM14 3v4h4" />,
  table: (
    <>
      <rect x="3" y="5" width="18" height="14" />
      <path d="M3 10h18M9 10v9" />
    </>
  ),
  record: (
    <>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="3" fill="currentColor" />
    </>
  ),
  tag: (
    <>
      <path d="M3 3h8l10 10-8 8L3 11z" />
      <circle cx="7.5" cy="7.5" r="1.5" />
    </>
  ),
  cluster: (
    <>
      <circle cx="6" cy="6" r="2.5" />
      <circle cx="18" cy="6" r="2.5" />
      <circle cx="12" cy="18" r="2.5" />
      <path d="M8.5 6h7M7.2 8.2l3.6 7.6M16.8 8.2l-3.6 7.6" />
    </>
  ),
  archive: (
    <>
      <rect x="3" y="4" width="18" height="4" />
      <path d="M5 8v12h14V8M10 12h4" />
    </>
  ),
  // ideas worth keeping
  intercept: <path d="M3 12h7l4-6h7M10 12l4 6h7" />,
  hash: <path d="M10 3L8 21M16 3l-2 18M4 9h17M3 15h17" />,
  plug: <path d="M9 3v5M15 3v5M6 8h12v3a6 6 0 0 1-12 0zM12 17v4" />,
  // results
  down: <path d="M12 4v16M5 13l7 7 7-7" />,
  check: <path d="M4 12l5 5L20 6" />,
} as const;

export type IconName = keyof typeof PATHS;

export function Icon({
  name,
  className = "",
  size = "1em",
}: {
  name: IconName;
  className?: string;
  size?: number | string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
      className={`inline-block shrink-0 ${className}`}
    >
      {PATHS[name]}
    </svg>
  );
}
