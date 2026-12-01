/**
 * Small, theme-aware diagram primitives for long-form posts (MDX).
 *
 * Everything is plain HTML/SVG rendered on the server, coloured through the
 * `--c1`…`--c4` / `--c-neutral` tokens in globals.css (validated categorical
 * palette, with dark-mode steps), so diagrams follow light/dark mode like the
 * rest of the page. Text always uses the text tokens; colour only marks
 * identity, and every coloured mark also carries a visible label.
 *
 * Swiss treatment: flat colour fields, square corners, no outlines; elements
 * are separated by 2px gaps of background, and labels sit flush left in small
 * tracked capitals.
 */

import type { ReactNode } from "react";
import { Icon, type IconName } from "./icons";

export { Icon };

export type Tone = "c1" | "c2" | "c3" | "c4" | "neutral" | "rest";

const fill = (tone: Tone, strength = 30) =>
  tone === "rest"
    ? "var(--surface)"
    : `color-mix(in srgb, var(--${tone === "neutral" ? "c-neutral" : tone}) ${strength}%, transparent)`;


/* ------------------------------------------------------------------ */

/** Captioned figure. Wide content scrolls sideways on small screens. */
export function Figure({
  caption,
  children,
  wide = false,
}: {
  caption?: ReactNode;
  children: ReactNode;
  /** Let the figure use more width than the text column on large screens. */
  wide?: boolean;
}) {
  return (
    <figure className={`post-figure ${wide ? "post-figure-wide" : ""}`}>
      <div className="post-figure-body">{children}</div>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

/**
 * Highlighted aside. `key` = the main idea; `note` = a caveat or detail.
 * The icon hangs in the margin column, left of the text.
 */
export function Callout({
  tone = "key",
  title,
  icon,
  children,
}: {
  tone?: "key" | "note";
  title?: string;
  icon?: IconName;
  children: ReactNode;
}) {
  return (
    <aside className={`callout callout-${tone}`}>
      <Icon
        name={icon ?? (tone === "key" ? "bulb" : "info")}
        className={`callout-icon ${tone === "key" ? "text-accent" : "text-muted"}`}
      />
      <div className="callout-body">
        {title && <p className="callout-title">{title}</p>}
        {children}
      </div>
    </aside>
  );
}

/** Numbered principles, two per row, each with an icon and a short title. */
export function Ideas({
  items,
}: {
  items: { icon: IconName; title: ReactNode; text: ReactNode }[];
}) {
  return (
    <ol className="ideas">
      {items.map((it, i) => (
        <li key={i}>
          <div className="flex items-center justify-between">
            <span className="label tabular-nums">{String(i + 1).padStart(2, "0")}</span>
            <Icon name={it.icon} size={22} />
          </div>
          <div className="mt-3 font-semibold">{it.title}</div>
          <div className="mt-1 text-muted">{it.text}</div>
        </li>
      ))}
    </ol>
  );
}

/** Headline results: a big figure with a symbol, and what it measures. */
export function Stats({
  items,
}: {
  items: { icon: IconName; value: ReactNode; label: ReactNode }[];
}) {
  return (
    <div className="stats">
      {items.map((it, i) => (
        <div key={i}>
          <div className="flex items-center gap-2">
            <Icon name={it.icon} size={26} className="text-accent" />
            <span className="font-display text-[2.25rem] font-semibold leading-none tracking-tight tabular-nums">
              {it.value}
            </span>
          </div>
          <div className="mt-2 text-[0.8rem] leading-snug text-muted">{it.label}</div>
        </div>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */

export interface Segment {
  /** Relative width (or byte length when `ticks` is on). */
  w: number;
  text?: ReactNode;
  tone?: Tone;
  /** Hover text. */
  title?: string;
}

/**
 * A horizontal strip of labelled segments: a file, a message, an object in a
 * buffer. With `ticks`, segment widths are byte lengths and the offsets are
 * printed above the boundaries.
 */
export function Strip({
  label,
  segments,
  ticks = false,
  outline = false,
  note,
  mono = false,
}: {
  label?: ReactNode;
  segments: Segment[];
  ticks?: boolean;
  outline?: boolean;
  note?: ReactNode;
  mono?: boolean;
}) {
  const total = segments.reduce((s, x) => s + x.w, 0);
  const offsets = segments.reduce<number[]>(
    (acc, s) => [...acc, acc[acc.length - 1] + s.w],
    [0],
  );

  return (
    <div className="diagram-row">
      <div className="diagram-label">{label}</div>
      <div className="min-w-0 flex-1">
        {ticks && (
          <div className="relative mb-1 h-4 text-[0.65rem] text-muted tabular-nums">
            {offsets
              // keep both ends; drop an inner offset that would collide with a neighbour
              .filter(
                (o, i) =>
                  i === 0 ||
                  i === offsets.length - 1 ||
                  ((o - offsets[i - 1]) / total > 0.045 &&
                    (offsets[i + 1] - o) / total > 0.045),
              )
              .map((o) => (
                <span
                  key={o}
                  // end labels align inward so they never overflow the figure
                  className={`absolute ${o === 0 ? "" : o === total ? "-translate-x-full" : "-translate-x-1/2"}`}
                  style={{ left: `${(o / total) * 100}%` }}
                >
                  {o}
                </span>
              ))}
          </div>
        )}
        <div
          className={`flex gap-[2px] ${outline ? "border-t-2 border-foreground pt-[2px]" : ""}`}
        >
          {segments.map((s, i) => (
            <div
              key={i}
              title={s.title}
              className={`flex min-h-9 items-center px-2 py-1.5 text-left text-[0.7rem] leading-tight ${mono ? "font-mono" : ""}`}
              style={{
                flexGrow: s.w,
                flexBasis: 0,
                background: fill(s.tone ?? "neutral"),
              }}
            >
              {s.text}
            </div>
          ))}
        </div>
        {note && <div className="mt-2 text-[0.75rem] leading-snug text-muted">{note}</div>}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */

const GROUP_TONES: Tone[] = ["c1", "c2", "c3", "c4"];

/**
 * Bytes of a few numbers, one cell per byte, coloured by the number they
 * belong to. `transposed` regroups them by byte position (all first bytes,
 * then all second bytes, …) — the transpose trick.
 */
export function ByteRow({
  label,
  groups,
  transposed = false,
  captions,
}: {
  label?: ReactNode;
  /** One array of byte strings per number, e.g. [["E8","03","00","00"], …]. */
  groups: string[][];
  transposed?: boolean;
  /** Optional caption under each group (or each byte position if transposed). */
  captions?: string[];
}) {
  const width = groups[0]?.length ?? 0;
  const blocks: { cells: { b: string; tone: Tone }[] }[] = transposed
    ? Array.from({ length: width }, (_, j) => ({
        cells: groups.map((g, i) => ({ b: g[j], tone: GROUP_TONES[i % 4] })),
      }))
    : groups.map((g, i) => ({
        cells: g.map((b) => ({ b, tone: GROUP_TONES[i % 4] })),
      }));

  return (
    <div className="diagram-row">
      <div className="diagram-label">{label}</div>
      <div className="flex min-w-0 flex-1 flex-wrap gap-x-2.5 gap-y-2">
        {blocks.map((block, k) => (
          <div key={k} className="flex flex-col items-center gap-1">
            <div className="flex gap-[2px]">
              {block.cells.map((c, i) => (
                <span
                  key={i}
                  className="flex h-7 w-[1.6rem] items-center justify-center font-mono text-[0.68rem]"
                  style={{ background: fill(c.tone) }}
                >
                  {c.b}
                </span>
              ))}
            </div>
            {captions?.[k] && (
              <span className="self-start text-[0.65rem] text-muted">{captions[k]}</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */

export interface Step {
  title: ReactNode;
  sub?: ReactNode;
  tone?: Tone;
  icon?: IconName;
}

/**
 * Boxes joined by arrows: a pipeline. Stacks vertically on small screens.
 * `breakAfter` draws a red dashed marker after that step, labelled `breakLabel`.
 */
export function Flow({
  label,
  steps,
  breakAfter,
  breakLabel,
}: {
  label?: ReactNode;
  steps: Step[];
  breakAfter?: number;
  breakLabel?: ReactNode;
}) {
  return (
    <div className="diagram-row">
      <div className="diagram-label">{label}</div>
      <div className="flex min-w-0 flex-1 flex-col items-stretch gap-1 sm:flex-row sm:items-center">
        {steps.map((s, i) => (
          <div key={i} className="contents">
            <div
              className="flex-1 self-stretch px-3 py-2.5 text-left text-[0.75rem] leading-snug"
              style={{ background: fill(s.tone ?? "neutral", 22) }}
            >
              {s.icon && <Icon name={s.icon} size={18} className="mb-2 block" />}
              <div className="font-medium">{s.title}</div>
              {s.sub && <div className="mt-0.5 text-muted">{s.sub}</div>}
            </div>
            {i < steps.length - 1 &&
              (breakAfter === i ? (
                <div className="flex shrink-0 items-center gap-1.5 self-center">
                  <span aria-hidden="true" className="hidden text-muted sm:inline">→</span>
                  <div className="flex flex-col items-center text-accent">
                    <span className="hidden h-6 border-l-2 border-dashed border-accent sm:block" />
                    <span className="my-1 max-w-[6.5rem] text-center text-[0.65rem] font-medium leading-tight">
                      {breakLabel}
                    </span>
                    <span className="hidden h-6 border-l-2 border-dashed border-accent sm:block" />
                  </div>
                  <span aria-hidden="true" className="text-muted">
                    <span className="sm:hidden">↓</span>
                    <span className="hidden sm:inline">→</span>
                  </span>
                </div>
              ) : (
                <span aria-hidden="true" className="shrink-0 self-center text-muted">
                  <span className="sm:hidden">↓</span>
                  <span className="hidden sm:inline">→</span>
                </span>
              ))}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */

export interface Bar {
  label: string;
  value: number;
  tone: Tone;
}

/** Horizontal bar chart with direct value labels and hover titles. */
export function BarChart({
  bars,
  unit,
  legend,
}: {
  bars: Bar[];
  unit: string;
  legend: { tone: Tone; label: string }[];
}) {
  const max = Math.max(...bars.map((b) => b.value));
  return (
    <div>
      <ul className="mb-4 flex flex-wrap gap-x-5 gap-y-1 text-[0.75rem] text-muted">
        {legend.map((l) => (
          <li key={l.label} className="flex items-center gap-2">
            <span
              className="inline-block h-2.5 w-2.5"
              style={{ background: `var(--${l.tone === "neutral" ? "c-neutral" : l.tone})` }}
            />
            {l.label}
          </li>
        ))}
      </ul>
      <div className="space-y-[6px]">
        {bars.map((b) => (
          <div
            key={b.label}
            className="grid grid-cols-[7.5rem_1fr] items-center gap-3 text-[0.75rem]"
            title={`${b.label}: ${b.value} ${unit}`}
          >
            <span className="truncate text-right text-muted">{b.label}</span>
            <div className="flex items-center gap-2">
              <div
                className="h-4"
                style={{
                  width: `${(b.value / max) * 82}%`,
                  minWidth: 2,
                  background: `var(--${b.tone === "neutral" ? "c-neutral" : b.tone})`,
                }}
              />
              <span className="tabular-nums">{b.value}</span>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-3 text-right text-[0.7rem] text-muted">{unit}</div>
    </div>
  );
}

/* ------------------------------------------------------------------ */

export interface Point {
  x: number;
  y: number;
  label: string;
  series: "c1" | "c2" | "neutral";
  /** Label placement relative to the point. */
  pos?: "left" | "right" | "above" | "below";
}

const SHAPES = { c1: "triangle", c2: "square", neutral: "circle" } as const;

/**
 * Size-vs-time scatter with a log x-axis. Shape and colour both encode the
 * series; every point is directly labelled and has a hover title.
 */
export function Scatter({
  title,
  points,
  xDomain,
  yDomain,
  xTicks,
  yTicks,
  xLabel,
  yLabel,
}: {
  title: string;
  points: Point[];
  xDomain: [number, number];
  yDomain: [number, number];
  xTicks: number[];
  yTicks: number[];
  xLabel: string;
  yLabel: string;
}) {
  const W = 460;
  const H = 300;
  const m = { l: 62, r: 16, t: 14, b: 40 };
  const lx = (v: number) =>
    m.l +
    ((Math.log10(v) - Math.log10(xDomain[0])) /
      (Math.log10(xDomain[1]) - Math.log10(xDomain[0]))) *
      (W - m.l - m.r);
  const ly = (v: number) =>
    H - m.b - ((v - yDomain[0]) / (yDomain[1] - yDomain[0])) * (H - m.t - m.b);

  const mark = (p: Point) => {
    const x = lx(p.x);
    const y = ly(p.y);
    const color = `var(--${p.series === "neutral" ? "c-neutral" : p.series})`;
    const ring = { stroke: "var(--background)", strokeWidth: 2 };
    const shape = SHAPES[p.series];
    if (shape === "circle") return <circle cx={x} cy={y} r={5} fill={color} {...ring} />;
    if (shape === "square")
      return <rect x={x - 5} y={y - 5} width={10} height={10} fill={color} {...ring} />;
    return <path d={`M ${x} ${y - 6.5} L ${x + 6} ${y + 4.5} L ${x - 6} ${y + 4.5} Z`} fill={color} {...ring} />;
  };

  const labelAt = (p: Point) => {
    const x = lx(p.x);
    const y = ly(p.y);
    switch (p.pos ?? "right") {
      case "left":
        return { x: x - 10, y: y + 3.5, anchor: "end" as const };
      case "above":
        return { x, y: y - 11, anchor: "middle" as const };
      case "below":
        return { x, y: y + 18, anchor: "middle" as const };
      default:
        return { x: x + 10, y: y + 3.5, anchor: "start" as const };
    }
  };

  const fmt = (v: number) => (v >= 1000 ? `${v / 1000}k` : `${v}`);

  return (
    <div>
      <div className="mb-2 text-[0.8rem] font-medium">{title}</div>
      <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" role="img" aria-label={title}>
        {/* grid + ticks */}
        {xTicks.map((t) => (
          <g key={`x${t}`}>
            <line x1={lx(t)} x2={lx(t)} y1={m.t} y2={H - m.b} stroke="var(--hairline)" />
            <text x={lx(t)} y={H - m.b + 14} textAnchor="middle" fontSize="10" fill="var(--muted)">
              {fmt(t)}
            </text>
          </g>
        ))}
        {yTicks.map((t) => (
          <g key={`y${t}`}>
            <line x1={m.l} x2={W - m.r} y1={ly(t)} y2={ly(t)} stroke="var(--hairline)" />
            <text x={m.l - 6} y={ly(t) + 3.5} textAnchor="end" fontSize="10" fill="var(--muted)">
              {t.toLocaleString("en")}
            </text>
          </g>
        ))}
        <text x={(m.l + W - m.r) / 2} y={H - 6} textAnchor="middle" fontSize="10" fill="var(--muted)">
          {xLabel}
        </text>
        <text
          transform={`translate(11 ${(m.t + H - m.b) / 2}) rotate(-90)`}
          textAnchor="middle"
          fontSize="10"
          fill="var(--muted)"
        >
          {yLabel}
        </text>
        {/* marks */}
        {points.map((p) => {
          const l = labelAt(p);
          return (
            <g key={p.label}>
              <title>{`${p.label}: ${p.y.toLocaleString("en")} kB/event, ${p.x} ms/event`}</title>
              {/* generous invisible hit target */}
              <circle cx={lx(p.x)} cy={ly(p.y)} r={12} fill="transparent" />
              {mark(p)}
              <text x={l.x} y={l.y} textAnchor={l.anchor} fontSize="10" fill="var(--foreground)">
                {p.label}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

/** Legend for the scatter's three series (shape + colour). */
export function ScatterLegend({ items }: { items: { series: Point["series"]; label: string }[] }) {
  return (
    <ul className="mb-4 flex flex-wrap gap-x-5 gap-y-1 text-[0.75rem] text-muted">
      {items.map((it) => (
        <li key={it.label} className="flex items-center gap-2">
          <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
            {SHAPES[it.series] === "circle" && <circle cx="6" cy="6" r="5" fill="var(--c-neutral)" />}
            {SHAPES[it.series] === "square" && <rect x="1" y="1" width="10" height="10" fill={`var(--${it.series})`} />}
            {SHAPES[it.series] === "triangle" && <path d="M6 0.5 L11.5 10.5 L0.5 10.5 Z" fill={`var(--${it.series})`} />}
          </svg>
          {it.label}
        </li>
      ))}
    </ul>
  );
}
