import { ImageResponse } from "next/og";
import { getTranslations, type Locale } from "@/lib/translations";

// Share card for LinkedIn / Slack / X previews. Mirrors the site: warm paper,
// near-black ink, one accent rule.
export const alt = "Rishi Raj";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = getTranslations(locale as Locale);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#faf9f6",
          color: "#14140f",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 22,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: "#6f6f68",
          }}
        >
          {t.hero.location}
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: 120,
              fontWeight: 700,
              letterSpacing: "-0.04em",
              lineHeight: 1,
            }}
          >
            Rishi Raj
          </div>
          <div style={{ marginTop: 28, fontSize: 34, color: "#14140f" }}>
            {t.hero.role}
          </div>
          <div
            style={{
              marginTop: 20,
              fontSize: 28,
              lineHeight: 1.4,
              color: "#6f6f68",
              maxWidth: 960,
            }}
          >
            {t.hero.tagline}
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <div style={{ width: 64, height: 6, background: "#2337c6" }} />
          <div style={{ fontSize: 24, color: "#14140f" }}>rishiraj.ch</div>
        </div>
      </div>
    ),
    size,
  );
}
