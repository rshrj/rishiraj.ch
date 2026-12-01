/**
 * Decorative hero backdrop after the SHIFT gradient poster: one tall S-shaped
 * ribbon whose colour travels periwinkle → indigo → violet → magenta →
 * red-orange → peach → lilac along its length, with a lighter inner fold,
 * soft fading ends, and a printed speckle grain. Sits to the right so its
 * indigo core and red-orange swing show either side of the photo.
 *
 * Purely visual: aria-hidden, pointer-events none. The parent must be
 * `relative isolate` and span the whole page (it is not clipped to the
 * hero). Horizontal overflow is clipped by the parent. Motion stops under
 * prefers-reduced-motion (see `.flow-form` in globals.css).
 */

// Centre line of the ribbon (viewBox 600 × 1000): enters top-centre, swings
// right, crosses back left, and trails off to the right — like SHIFT.
const SPINE =
  "M 330 40 C 330 180, 470 260, 460 420 C 450 560, 230 590, 220 730 C 210 860, 380 900, 430 980";
// Inner fold: the same curve nudged inward, carrying the lighter highlight.
const FOLD =
  "M 345 120 C 350 230, 440 300, 425 430 C 410 545, 270 590, 262 715 C 255 820, 360 870, 400 930";

export default function Aurora() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10"
    >
      <svg
        className="flow-form absolute top-[4rem] right-[-17rem] h-[58rem] w-[42rem] opacity-55 sm:top-[-6rem] sm:right-[-26rem] sm:h-[78rem] sm:w-[56rem] sm:opacity-70 lg:right-[max(-22rem,calc(50%-50rem))] lg:opacity-100"
        viewBox="-200 -150 1000 1300"
        overflow="visible"
        preserveAspectRatio="xMidYMid meet"
        fill="none"
      >
        <defs>
          {/* Colour runs top → bottom along the ribbon; ends fade to paper. */}
          <linearGradient
            id="shift-body"
            gradientUnits="userSpaceOnUse"
            x1="0"
            y1="40"
            x2="0"
            y2="980"
          >
            <stop offset="0" stopColor="#9fb0f5" stopOpacity="0" />
            <stop offset="0.1" stopColor="#8a9cf2" stopOpacity="0.55" />
            <stop offset="0.27" stopColor="#3a4bdc" />
            <stop offset="0.4" stopColor="#3a2fd0" />
            <stop offset="0.5" stopColor="#9b3ad6" />
            <stop offset="0.6" stopColor="#e5366b" />
            <stop offset="0.7" stopColor="#f0582c" />
            <stop offset="0.82" stopColor="#ef6a52" stopOpacity="0.85" />
            <stop offset="0.92" stopColor="#c7a4ec" stopOpacity="0.6" />
            <stop offset="1" stopColor="#c7a4ec" stopOpacity="0" />
          </linearGradient>
          <linearGradient
            id="shift-fold"
            gradientUnits="userSpaceOnUse"
            x1="0"
            y1="120"
            x2="0"
            y2="930"
          >
            <stop offset="0" stopColor="#c9b8ff" stopOpacity="0" />
            <stop offset="0.35" stopColor="#7d5cf0" stopOpacity="0.55" />
            <stop offset="0.55" stopColor="#f07aa8" stopOpacity="0.7" />
            <stop offset="0.75" stopColor="#ffd2b0" stopOpacity="0.9" />
            <stop offset="1" stopColor="#ffe6d2" stopOpacity="0" />
          </linearGradient>

          {/* Printed speckle: blur the shape, then punch it with noise so the
              colour breaks into fine grain, and jitter the edges slightly. */}
          <filter
            id="shift-grain"
            filterUnits="userSpaceOnUse"
            x="-200"
            y="-150"
            width="1000"
            height="1300"
          >
            <feGaussianBlur in="SourceGraphic" stdDeviation="26" result="soft" />
            <feTurbulence
              type="fractalNoise"
              baseFrequency="1.15"
              numOctaves="3"
              seed="11"
              result="noise"
            />
            <feColorMatrix
              in="noise"
              type="matrix"
              values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -0.9 1.3"
              result="speckle"
            />
            <feComposite in="soft" in2="speckle" operator="in" result="grainy" />
            <feDisplacementMap
              in="grainy"
              in2="noise"
              scale="18"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>

        <g filter="url(#shift-grain)">
          {/* Outer haze, then the body, then the light inner fold. */}
          <path
            d={SPINE}
            stroke="url(#shift-body)"
            strokeWidth="290"
            strokeLinecap="round"
            opacity="0.3"
          />
          <path
            d={SPINE}
            stroke="url(#shift-body)"
            strokeWidth="175"
            strokeLinecap="round"
          />
          <path
            d={FOLD}
            stroke="url(#shift-fold)"
            strokeWidth="56"
            strokeLinecap="round"
          />
        </g>
      </svg>

      {/* Corner registration marks */}
      <div className="absolute inset-x-0 bottom-6 mx-auto hidden max-w-5xl justify-between px-8 lg:flex">
        <span className="text-sm leading-none text-ink/40">+</span>
        <span className="text-sm leading-none text-ink/40">+</span>
      </div>
    </div>
  );
}
