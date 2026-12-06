import Link from "next/link";
import { getTranslations, type Locale } from "@/lib/translations";
import { getWriting, getProjects } from "@/lib/content";
import { site, profileLinks } from "@/lib/site";
import Container from "@/components/Container";
import Row from "@/components/Row";
import Photo from "@/components/Photo";
import EntryList from "@/components/EntryList";

/** Writing only earns a place on the home page once there is enough of it. */
const MIN_POSTS_ON_HOME = 3;

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = getTranslations(locale as Locale);
  const projects = getProjects().slice(0, 3);
  const writing = getWriting();

  // Proof points — every figure is taken from the Nov 2026 CV.
  const proof = [
    { value: "3", caption: t.proof.papers },
    { value: "45%", caption: t.proof.compression },
    { value: "100–200×", caption: t.proof.speedup },
    { value: "Top 6/24", caption: t.proof.steam },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    url: "https://rishiraj.ch",
    image: "https://rishiraj.ch/rishi.jpg",
    email: `mailto:${site.email}`,
    description: t.description,
    affiliation: { "@type": "Organization", name: "CERN" },
    alumniOf: [
      { "@type": "CollegeOrUniversity", name: "Sorbonne University" },
      { "@type": "CollegeOrUniversity", name: "IIT Madras" },
    ],
    knowsAbout: [
      "Scientific computing",
      "C++",
      "Python",
      "High-performance computing",
      "Data compression",
      "Machine learning",
    ],
    sameAs: profileLinks
      .filter((link) => link.href.startsWith("http"))
      .map((link) => link.href),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      {/* Hero — name and claim as one unit; small photo beside the name on
          mobile so the pitch and CTA stay near the top of the first screen. */}
      <Container className="pt-12 pb-16 sm:pt-20 sm:pb-20">
        <div className="grid lg:grid-cols-12 lg:gap-x-8">
          <div className="lg:col-span-8">
            <p className="label">{t.hero.location}</p>
            <div className="mt-4 flex items-end justify-between gap-6">
              <h1 className="font-display text-[clamp(2.75rem,9vw,5rem)] font-semibold leading-[0.92] tracking-tight">
                {site.name}
                {/* Post-nominal: same baseline, subordinate to the name. */}
                <span className="ml-[0.3em] text-[0.36em] font-medium tracking-normal text-muted">
                  PhD
                </span>
              </h1>
              <Photo className="w-20 shrink-0 sm:w-28 lg:hidden" sizes="112px" />
            </div>
            <p className="mt-5 font-display text-xl font-medium tracking-tight sm:text-2xl">
              {t.hero.role}
            </p>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">
              {t.hero.tagline}
            </p>

            {/* Call to action — what a recruiter should do next. */}
            <div className="mt-10 max-w-2xl border-t border-hairline pt-6">
              <p className="text-muted">{t.hero.seeking}</p>
              <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
                <a
                  href={`/${locale}/cv`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center bg-foreground px-5 py-2.5 text-sm font-medium text-background transition-colors hover:bg-accent"
                >
                  {t.ui.downloadCv}&nbsp;↓
                </a>
                <a
                  href={`mailto:${site.email}`}
                  className="text-sm font-medium underline decoration-muted underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                >
                  {t.ui.email}
                </a>
              </div>
            </div>
          </div>
          <div className="hidden lg:col-span-3 lg:col-start-10 lg:block">
            <Photo className="w-full" sizes="240px" />
          </div>
        </div>
      </Container>

      {/* Proof points */}
      <Container className="border-t border-hairline py-12">
        <Row aside={<h2 className="label lg:pt-2">{t.sections.highlights}</h2>}>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-4">
            {proof.map((item) => (
              <li key={item.value}>
                <p className="font-display text-3xl font-semibold tracking-tight tabular-nums">
                  {item.value}
                </p>
                <p className="mt-2 text-sm leading-snug text-muted">
                  {item.caption}
                </p>
              </li>
            ))}
          </ul>
        </Row>
      </Container>

      {/* Selected work */}
      <Container className="border-t border-hairline py-12">
        <Row
          aside={
            <div className="flex items-baseline justify-between gap-4 lg:flex-col lg:gap-3">
              <h2 className="label">{t.sections.selectedWork}</h2>
              <Link
                href={`/${locale}/projects`}
                className="label transition-colors hover:text-accent"
              >
                {t.ui.viewAllProjects}
              </Link>
            </div>
          }
          asideClassName="lg:pt-6"
        >
          <EntryList entries={projects} locale={locale} basePath="/projects" />
        </Row>
      </Container>

      {/* Latest writing — hidden until there is enough of it. */}
      {writing.length >= MIN_POSTS_ON_HOME && (
        <Container className="border-t border-hairline py-12">
          <Row
            aside={
              <div className="flex items-baseline justify-between gap-4 lg:flex-col lg:gap-3">
                <h2 className="label">{t.sections.latestWriting}</h2>
                <Link
                  href={`/${locale}/writing`}
                  className="label transition-colors hover:text-accent"
                >
                  {t.ui.viewAllWriting}
                </Link>
              </div>
            }
            asideClassName="lg:pt-6"
          >
            <EntryList
              entries={writing.slice(0, 3)}
              locale={locale}
              basePath="/writing"
            />
          </Row>
        </Container>
      )}
    </>
  );
}
