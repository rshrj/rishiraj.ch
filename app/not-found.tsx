import Link from "next/link";
import { headers } from "next/headers";
import { getTranslations, type Locale } from "@/lib/translations";
import { locales, defaultLocale } from "@/lib/i18n-config";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Container from "@/components/Container";
import Row from "@/components/Row";

/**
 * Site-wide 404. Rendered inside the root layout only (not the [locale]
 * layout), so it brings its own Nav and Footer. The locale comes from the
 * x-locale header set by proxy.ts.
 *
 * Swiss poster treatment: an oversized numeral as the single visual anchor,
 * then a short message and a list of useful destinations.
 */
export default async function NotFound() {
  const header = (await headers()).get("x-locale") ?? defaultLocale;
  const locale = (
    (locales as readonly string[]).includes(header) ? header : defaultLocale
  ) as Locale;
  const t = getTranslations(locale);
  const base = `/${locale}`;

  const destinations = [
    { href: base, label: t.notFound.home },
    { href: `${base}/projects`, label: t.nav.projects },
    { href: `${base}/about`, label: t.nav.about },
    { href: `${base}/publications`, label: t.nav.publications },
  ];

  return (
    <div className="flex min-h-screen flex-col">
      <Nav locale={locale} />
      <main className="flex-1">
        <Container className="pt-10 pb-16 sm:pt-14 sm:pb-24">
          <p
            aria-hidden="true"
            className="text-gradient font-display text-[clamp(8rem,34vw,22rem)] leading-[0.85] font-medium tracking-[-0.06em] select-none"
          >
            404
          </p>

          <Row className="mt-10 border-t border-hairline pt-8 sm:mt-14">
            <h1 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              {t.notFound.title}
            </h1>
            <p className="mt-3 text-lg text-muted">{t.notFound.body}</p>

            <nav aria-label={t.notFound.suggestions} className="mt-12">
              <p className="label">{t.notFound.suggestions}</p>
              <ul className="mt-4 border-t border-hairline">
                {destinations.map((item) => (
                  <li key={item.href} className="border-b border-hairline">
                    <Link
                      href={item.href}
                      className="group flex items-baseline justify-between py-4 font-display text-lg font-semibold tracking-tight transition-colors hover:text-accent"
                    >
                      {item.label}
                      <span
                        aria-hidden="true"
                        className="text-muted transition-transform group-hover:translate-x-1 group-hover:text-accent"
                      >
                        →
                      </span>
                    </Link>
                  </li>
                ))}
                <li className="border-b border-hairline">
                  <a
                    href={`${base}/cv`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-baseline justify-between py-4 font-display text-lg font-semibold tracking-tight transition-colors hover:text-accent"
                  >
                    {t.ui.downloadCv}
                    <span
                      aria-hidden="true"
                      className="text-muted transition-transform group-hover:translate-y-0.5 group-hover:text-accent"
                    >
                      ↓
                    </span>
                  </a>
                </li>
              </ul>
            </nav>
          </Row>
        </Container>
      </main>
      <Footer locale={locale} />
    </div>
  );
}
