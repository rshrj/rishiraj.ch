import fs from "node:fs";
import path from "node:path";
import Image from "next/image";

/**
 * Landing-page photo slot. Renders the headshot if a `rishi.*` file is present
 * in `public/`, otherwise a neutral typographic placeholder — so the photo can
 * be dropped in later with no code change. Grayscale, a restrained Swiss
 * photographic treatment (no hover effect — it would be invisible on touch).
 */
const CANDIDATES = ["rishi.jpg", "rishi.jpeg", "rishi.png", "rishi.webp"];

function findPhoto(): string | null {
  for (const name of CANDIDATES) {
    if (fs.existsSync(path.join(process.cwd(), "public", name))) {
      return `/${name}`;
    }
  }
  return null;
}

export default function Photo({
  className = "",
  sizes = "220px",
}: {
  className?: string;
  /** `sizes` hint for next/image — the slot's rendered width. */
  sizes?: string;
}) {
  const src = findPhoto();

  return (
    <div
      className={`relative aspect-[4/5] overflow-hidden rounded-2xl border border-hairline bg-surface ${className}`}
    >
      {src ? (
        <Image
          src={src}
          alt="Rishi Raj"
          fill
          priority
          sizes={sizes}
          className="object-cover grayscale contrast-[1.05] brightness-95"
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center">
          <span className="font-display text-5xl font-semibold text-muted select-none">
            RR
          </span>
        </div>
      )}
    </div>
  );
}
