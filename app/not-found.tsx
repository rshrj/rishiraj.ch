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
 */
export default async function NotFound() {
  const header = (await headers()).get("x-locale") ?? defaultLocale;
  const locale = (
    (locales as readonly string[]).includes(header) ? header : defaultLocale
  ) as Locale;
  const t = getTranslations(locale);

  return (
    <div className="flex min-h-screen flex-col">
      <Nav locale={locale} />
      <main className="flex-1">
        <Container className="py-24 sm:py-32">
          <Row aside={<p className="label lg:pt-3">404</p>}>
            <h1 className="font-display text-4xl font-semibold tracking-tight sm:text-5xl">
              {t.notFound.title}
            </h1>
            <p className="mt-4 text-lg text-muted">{t.notFound.body}</p>
            <Link
              href={`/${locale}`}
              className="mt-8 inline-block text-sm font-medium underline decoration-muted underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
            >
              {t.notFound.back}
            </Link>
          </Row>
        </Container>
      </main>
      <Footer locale={locale} />
    </div>
  );
}
