"use client";

import Link from "next/link";
import { useParams, usePathname } from "next/navigation";
import { getTranslations, type Locale } from "@/lib/translations";
import ThemeToggle from "@/components/ThemeToggle";

export default function Nav({ locale: localeProp }: { locale?: Locale } = {}) {
  const params = useParams();
  const pathname = usePathname();
  // Pages outside [locale] (the root 404) pass the locale explicitly.
  const locale = localeProp ?? (params.locale as Locale) ?? "en";
  const t = getTranslations(locale);
  const base = `/${locale}`;

  const items = [
    { href: `${base}/projects`, label: t.nav.projects },
    { href: `${base}/about`, label: t.nav.about },
    { href: `${base}/publications`, label: t.nav.publications },
    { href: `${base}/writing`, label: t.nav.writing },
  ];

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="border-b border-hairline">
      <div className="mx-auto w-full max-w-5xl px-6 sm:px-8">
        <nav className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 py-5">
          <Link
            href={base}
            className="font-display text-base font-semibold tracking-tight transition-colors hover:text-accent"
          >
            Rishi Raj
          </Link>
          <ul className="flex flex-wrap items-center gap-x-5 gap-y-1 text-sm">
            {items.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={
                    isActive(item.href)
                      ? "underline decoration-accent decoration-2 underline-offset-[6px]"
                      : "text-muted underline-offset-[6px] transition-colors hover:text-accent"
                  }
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              {/* /{locale}/cv redirects to the current CV PDF (next.config.ts). */}
              <a
                href={`${base}/cv`}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium underline decoration-1 underline-offset-[6px] transition-colors hover:text-accent"
              >
                {t.nav.cv}&nbsp;↓
              </a>
            </li>
            <li className="flex items-center">
              <ThemeToggle label={t.ui.toggleTheme} />
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
