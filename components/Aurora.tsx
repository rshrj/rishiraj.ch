/**
 * Decorative hero backdrop: blurred, slowly drifting light forms (steel blue,
 * icy silver, one warm ember) plus a hairline "detector" overlay — concentric
 * rings and crosshairs, a nod to the cross-section of the CMS detector.
 *
 * Purely visual: aria-hidden, pointer-events none. The parent must be
 * `relative isolate overflow-hidden`. Motion stops under
 * prefers-reduced-motion (see `.aurora-orb` in globals.css).
 */
export default function Aurora() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >
      {/* Light forms */}
      <div className="aurora-orb aurora-orb-a" />
      <div className="aurora-orb aurora-orb-b" />
      <div className="aurora-orb aurora-orb-c" />

      {/* Detector rings + crosshair, centred on the photo column on desktop. */}
      <svg
        className="absolute top-1/2 left-1/2 hidden h-[56rem] w-[56rem] -translate-x-1/2 -translate-y-1/2 lg:block"
        style={{ marginLeft: "min(25.5vw, 23rem)", marginTop: "-5rem" }}
        viewBox="0 0 900 900"
        fill="none"
      >
        <g stroke="rgb(184 208 222 / 0.16)" strokeWidth="1">
          {/* Radii stay under ~230 so the rings frame the photo without
              crossing the hero text column. */}
          <circle cx="450" cy="450" r="168" />
          <circle cx="450" cy="450" r="198" strokeDasharray="2 6" />
          <circle cx="450" cy="450" r="228" strokeOpacity="0.6" />
          <line x1="450" y1="150" x2="450" y2="790" strokeOpacity="0.6" />
          <line x1="240" y1="450" x2="760" y2="450" strokeOpacity="0.6" />
        </g>
        <g stroke="rgb(240 245 247 / 0.55)" strokeWidth="1">
          {[
            [450, 200],
            [700, 450],
            [450, 700],
          ].map(([x, y]) => (
            <g key={`${x}-${y}`}>
              <line x1={x - 7} y1={y} x2={x + 7} y2={y} />
              <line x1={x} y1={y - 7} x2={x} y2={y + 7} />
            </g>
          ))}
        </g>
      </svg>

      {/* Corner registration marks */}
      <div className="absolute inset-x-0 bottom-6 mx-auto hidden max-w-5xl justify-between px-8 lg:flex">
        <span className="text-sm leading-none text-ink-300/50">+</span>
        <span className="text-sm leading-none text-ink-300/50">+</span>
      </div>
    </div>
  );
}
