import { ImageResponse } from "next/og";
import { getTranslations, type Locale } from "@/lib/translations";

// Share card for LinkedIn / Slack / X previews. Mirrors the site's slate
// palette: navy ground, steel-blue glow with a warm ember counterpoint,
// icy-white ink.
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
          background:
            "radial-gradient(ellipse 45% 60% at 92% 30%, rgba(217,115,63,0.38) 0%, rgba(217,115,63,0) 100%), radial-gradient(ellipse 80% 90% at 0% 0%, rgba(115,148,172,0.55) 0%, rgba(53,75,96,0.45) 45%, #101820 85%)",
          backgroundColor: "#101820",
          color: "#f0f5f7",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 22,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: "#b8d0de",
          }}
        >
          {t.hero.location}
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: 120,
              fontWeight: 500,
              letterSpacing: "-0.04em",
              lineHeight: 1,
            }}
          >
            Rishi Raj
          </div>
          <div style={{ marginTop: 28, fontSize: 34, color: "#f0f5f7" }}>
            {t.hero.role}
          </div>
          <div
            style={{
              marginTop: 20,
              fontSize: 28,
              lineHeight: 1.4,
              color: "#b8d0de",
              maxWidth: 960,
            }}
          >
            {t.hero.tagline}
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <div style={{ width: 64, height: 6, borderRadius: 3, background: "#b8d0de" }} />
          <div style={{ fontSize: 24, color: "#f0f5f7" }}>rishiraj.ch</div>
        </div>
      </div>
    ),
    size,
  );
}
