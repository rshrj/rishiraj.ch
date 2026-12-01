import { getTranslations, type Locale } from "@/lib/translations";
import { profileLinks } from "@/lib/site";
import Container from "@/components/Container";
import Row from "@/components/Row";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return { title: getTranslations(locale as Locale).about.lead };
}

/** Grid row with a hairline rule: label on the left, content on the right. */
function Section({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <section className="border-t border-hairline py-8">
      <Row aside={<h2 className="label lg:pt-1">{label}</h2>}>{children}</Row>
    </section>
  );
}

/** A single résumé line. */
function Item({
  title,
  org,
  meta,
}: {
  title: string;
  org?: string;
  meta?: string;
}) {
  return (
    <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
      <p className="leading-snug">
        <span className="font-medium">{title}</span>
        {org && <span className="text-muted"> · {org}</span>}
      </p>
      {meta && <span className="label shrink-0 sm:pt-1">{meta}</span>}
    </div>
  );
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = getTranslations(locale as Locale);

  return (
    <Container className="py-16 sm:py-20">
      <h1 className="font-display text-4xl font-semibold tracking-tight">
        {t.about.lead}
      </h1>

      {/* Lead — English (long-form content), sourced from the Nov 2026 CV. */}
      <Row className="mt-8">
      <div className="max-w-2xl space-y-5 text-lg leading-relaxed">
        <p>
          I build scientific software. At CERN I work on the CMS experiment,
          designing lossless C++ compression for raw detector data from the
          upgraded LHC. My new pixel-detector format is 45% smaller than the
          current one and bit-exact on every test event.
        </p>
        <p>
          Before that I did a PhD in theoretical and mathematical physics at
          Sorbonne University (LPTHE) with Boris Pioline, on BPS black holes and
          Donaldson–Thomas invariants, defended on 10 June 2026. The work came
          down to turning hard mathematics into computations that can be checked:
          exact counts reduced to finite integrals, and 80+ Mathematica notebooks
          validated numerically. It produced three peer-reviewed papers.
        </p>
        <p>
          My strengths are numerical algorithms and high-performance C++ and
          Python, with training in FPGA and GPU computing. I am looking for roles
          in scientific software, HPC, machine learning and quantum computing.
        </p>
      </div>
      </Row>

      <div className="mt-14">
        <Section label={t.about.experience}>
          <div className="space-y-4">
            <Item
              title="Research Placement, CMS experiment"
              org="CERN, Geneva"
              meta="2026–now"
            />
            <Item
              title="Doctoral Researcher"
              org="LPTHE, Sorbonne University"
              meta="2023–2026"
            />
            <Item
              title="Charpak Lab Fellow, Summer Researcher"
              org="LPTHE / LPENS, Paris"
              meta="2023"
            />
            <Item
              title="Teaching Assistant"
              org="IIT Madras"
              meta="2022–2023"
            />
          </div>
        </Section>

        <Section label={t.about.education}>
          <div className="space-y-4">
            <Item
              title="PhD, Theoretical & Mathematical Physics"
              org="Sorbonne University. Thesis: BPS Black Holes and Donaldson–Thomas Invariants"
              meta="2023–2026"
            />
            <Item
              title="CERN STEAM Academy"
              org="Scientific computing, hardware and ML. Grade 5.5/6, top 6 of 24"
              meta="2026"
            />
            <Item
              title="BS (Hons) & MS, Theoretical Physics, Minor in Mathematics"
              org="IIT Madras. MS GPA 9.59/10"
              meta="2018–2023"
            />
          </div>
        </Section>

        <Section label={t.about.skills}>
          <dl className="space-y-4">
            {[
              {
                k: "Programming",
                v: "C · C++17/20 · Python (NumPy, SciPy, pandas) · Mathematica · SQL · Bash",
              },
              {
                k: "Numerics",
                v: "ODE/PDE solvers · spectral methods · linear algebra · optimisation · statistics · information theory",
              },
              {
                k: "Machine learning",
                v: "Neural networks · gradient boosting · cross-validation · PyTorch · scikit-learn · XGBoost",
              },
              {
                k: "Tools & systems",
                v: "Linux · Git · CMake · Docker · pytest · ROOT · CMSSW · PBS batch clusters",
              },
              {
                k: "Trained in",
                v: "Modern C++/SIMD · OpenMP · CUDA · MPI · FPGAs (VHDL, Vitis HLS, hls4ml)",
              },
              {
                k: "Languages",
                v: "English (fluent) · French (A1) · German (A1)",
              },
            ].map((row) => (
              <div
                key={row.k}
                className="flex flex-col gap-0.5 sm:flex-row sm:gap-6"
              >
                <dt className="label shrink-0 sm:w-40 sm:pt-1">{row.k}</dt>
                <dd className="leading-relaxed">{row.v}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section label={t.about.awards}>
          <div className="space-y-4">
            <Item
              title="COST research-visit grant"
              org="University of Geneva"
              meta="2026"
            />
            <Item
              title="Charpak Lab Fellowship"
              org="Campus France"
              meta="2023"
            />
            <Item
              title="63rd and 64th Institute Day Prizes"
              org="IIT Madras"
            />
            <Item
              title="KVPY and NIUS science fellowships"
              org="Government of India · HBCSE, TIFR"
              meta="2018–2023"
            />
          </div>
        </Section>

        <Section label={t.about.activities}>
          <div className="space-y-4">
            <Item
              title="Patatrack GPU-software hackathon"
              org="CERN"
              meta="2026"
            />
            <Item
              title="4EU+ PhD School on ML in Physics"
              org="Copenhagen"
              meta="2025"
            />
            <Item
              title="ROOT open-source Fixathon"
              org="CERN"
              meta="2024"
            />
          </div>
        </Section>

        <Section label={t.about.contact}>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            {profileLinks.map((link) => {
              const external = link.href.startsWith("http");
              return (
                <a
                  key={link.href}
                  href={link.href}
                  {...(external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className="underline decoration-muted underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                >
                  {link.label}
                </a>
              );
            })}
          </div>
        </Section>
      </div>
    </Container>
  );
}
