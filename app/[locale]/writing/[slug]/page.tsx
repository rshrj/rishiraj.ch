import { notFound } from "next/navigation";
import Link from "next/link";
import { getTranslations, type Locale } from "@/lib/translations";
import { getEntry, getSlugs, formatDate } from "@/lib/content";
import Container from "@/components/Container";
import Prose from "@/components/Prose";
import Row from "@/components/Row";

export const dynamicParams = false;

export function generateStaticParams() {
  return getSlugs("writing").map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const entry = getEntry("writing", slug);
  if (!entry) return {};
  return {
    title: entry.frontmatter.title,
    description: entry.frontmatter.summary,
  };
}

export default async function WritingPost({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const t = getTranslations(locale as Locale);
  const entry = getEntry("writing", slug);
  if (!entry || entry.frontmatter.draft) notFound();

  const { default: MDXContent } = await import(
    `../../../../content/writing/${slug}.mdx`
  );

  return (
    <Container className="py-16 sm:py-20">
      <Row
        aside={
          <Link
            href={`/${locale}/writing`}
            className="label transition-colors hover:text-accent"
          >
            ← {t.ui.allWriting}
          </Link>
        }
        asideClassName="lg:pt-1"
      >
        <header>
          <p className="label">{formatDate(entry.frontmatter.date, locale)}</p>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-semibold leading-tight tracking-tight sm:text-[2.75rem]">
            {entry.frontmatter.title}
          </h1>
        </header>
      </Row>

      <Row
        className="mt-10 border-t border-hairline pt-10"
        aside={
          entry.frontmatter.tags && entry.frontmatter.tags.length > 0 ? (
            <div className="flex flex-wrap gap-2 lg:sticky lg:top-24">
              {entry.frontmatter.tags.map((tag) => (
                <span
                  key={tag}
                  className="label rounded-full border border-hairline px-2.5 py-1"
                >
                  {tag}
                </span>
              ))}
            </div>
          ) : undefined
        }
        asideClassName="lg:self-stretch"
      >
        <article>
          <Prose>
            <MDXContent />
          </Prose>
        </article>
      </Row>
    </Container>
  );
}
