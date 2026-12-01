import { notFound } from "next/navigation";
import Link from "next/link";
import { getTranslations, type Locale } from "@/lib/translations";
import { getEntry, getSlugs, formatMonth } from "@/lib/content";
import Container from "@/components/Container";
import Prose from "@/components/Prose";
import Row from "@/components/Row";

export const dynamicParams = false;

export function generateStaticParams() {
  return getSlugs("projects").map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const entry = getEntry("projects", slug);
  if (!entry) return {};
  return {
    title: entry.frontmatter.title,
    description: entry.frontmatter.summary,
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const t = getTranslations(locale as Locale);
  const entry = getEntry("projects", slug);
  if (!entry || entry.frontmatter.draft) notFound();

  const { frontmatter } = entry;
  const { default: MDXContent } = await import(
    `../../../../content/projects/${slug}.mdx`
  );

  return (
    <Container className="py-16 sm:py-20">
      <Row
        aside={
          <Link
            href={`/${locale}/projects`}
            className="label transition-colors hover:text-accent"
          >
            ← {t.ui.allProjects}
          </Link>
        }
        asideClassName="lg:pt-1"
      >
        <header>
          <p className="label">{formatMonth(frontmatter.date, locale)}</p>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-semibold leading-tight tracking-tight sm:text-[2.75rem]">
            {frontmatter.title}
          </h1>
        </header>
      </Row>

      <Row
        className="mt-10 border-t border-hairline pt-10"
        aside={
          <aside className="space-y-5 text-sm lg:sticky lg:top-24">
            {frontmatter.role && (
              <p className="leading-relaxed text-muted">{frontmatter.role}</p>
            )}
            {frontmatter.links && frontmatter.links.length > 0 && (
              <ul className="space-y-2">
                {frontmatter.links.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline decoration-muted underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                    >
                      {link.label} ↗
                    </a>
                  </li>
                ))}
              </ul>
            )}
            {frontmatter.tags && frontmatter.tags.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {frontmatter.tags.map((tag) => (
                  <span
                    key={tag}
                    className="label rounded-full border border-hairline px-2.5 py-1"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </aside>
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
