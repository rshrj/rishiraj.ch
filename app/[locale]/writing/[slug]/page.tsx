import { notFound } from "next/navigation";
import Link from "next/link";
import { getTranslations, type Locale } from "@/lib/translations";
import { getEntry, getSlugs, isVisible, formatDate } from "@/lib/content";
import Container from "@/components/Container";
import Prose from "@/components/Prose";
import Row from "@/components/Row";
import TableOfContents from "@/components/TableOfContents";
import { getHeadings } from "@/lib/toc";

/** Posts with at least this many sections get a table of contents. */
const MIN_SECTIONS_FOR_TOC = 3;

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
  if (!entry || !isVisible(entry)) notFound();

  const { default: MDXContent } = await import(
    `../../../../content/writing/${slug}.mdx`
  );

  const headings = getHeadings("writing", slug);
  const showToc =
    headings.filter((h) => h.depth === 2).length >= MIN_SECTIONS_FOR_TOC;
  const tags = entry.frontmatter.tags ?? [];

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
          <p className="label">
            {formatDate(entry.frontmatter.date, locale)}
            {entry.frontmatter.draft && (
              <span className="ml-3 text-accent">Draft · not published</span>
            )}
          </p>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-semibold leading-tight tracking-tight sm:text-[2.75rem]">
            {entry.frontmatter.title}
          </h1>
        </header>
      </Row>

      <Row
        className="mt-10 border-t border-hairline pt-10"
        aside={
          tags.length > 0 || showToc ? (
            <div className="space-y-8 lg:sticky lg:top-8 lg:max-h-[calc(100vh-4rem)] lg:overflow-y-auto lg:pb-8">
              {tags.length > 0 && (
                <div className="flex flex-wrap gap-x-3 gap-y-1">
                  {tags.map((tag) => (
                    <span key={tag} className="label">
                      {tag}
                    </span>
                  ))}
                </div>
              )}
              {showToc && (
                <div className="hidden lg:block">
                  <TableOfContents
                    headings={headings}
                    title={t.ui.contents}
                    variant="sidebar"
                  />
                </div>
              )}
            </div>
          ) : undefined
        }
        asideClassName="lg:self-stretch"
      >
        {showToc && (
          <TableOfContents
            headings={headings}
            title={t.ui.contents}
            variant="inline"
          />
        )}
        <article>
          <Prose>
            <MDXContent />
          </Prose>
        </article>
      </Row>
    </Container>
  );
}
