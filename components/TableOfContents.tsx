"use client";

import { useEffect, useState } from "react";
import type { Heading } from "@/lib/toc";

/**
 * Post outline. Highlights the section currently being read (scroll-spy via
 * IntersectionObserver). Rendered twice by the post page: as a sticky list in
 * the left column on desktop, and as a collapsible block on mobile.
 */
export default function TableOfContents({
  headings,
  title,
  variant,
}: {
  headings: Heading[];
  title: string;
  variant: "sidebar" | "inline";
}) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const elements = headings
      .map((h) => document.getElementById(h.id))
      .filter((el): el is HTMLElement => el !== null);
    if (elements.length === 0) return;

    // A heading becomes "current" once it passes the top 30% of the viewport.
    const observer = new IntersectionObserver(
      () => {
        const line = window.innerHeight * 0.3;
        let current: string | null = null;
        for (const el of elements) {
          if (el.getBoundingClientRect().top <= line) current = el.id;
        }
        setActive(current ?? elements[0].id);
      },
      { rootMargin: "0px 0px -70% 0px", threshold: [0, 1] },
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [headings]);

  const list = (
    <ol className="space-y-1.5 text-[0.8rem] leading-snug">
      {headings.map((h) => (
        <li key={h.id} className={h.depth === 3 ? "pl-3" : ""}>
          <a
            href={`#${h.id}`}
            aria-current={active === h.id ? "location" : undefined}
            className={
              "block border-l-2 pl-3 transition-colors " +
              (active === h.id
                ? "border-accent text-foreground"
                : "border-transparent text-muted hover:text-accent") +
              (h.depth === 3 ? " text-[0.75rem]" : "")
            }
          >
            {h.text}
          </a>
        </li>
      ))}
    </ol>
  );

  if (variant === "inline") {
    return (
      <details className="toc-inline mb-10 border-y border-hairline py-3 lg:hidden">
        <summary className="label cursor-pointer">{title}</summary>
        <nav aria-label={title} className="mt-4">
          {list}
        </nav>
      </details>
    );
  }

  return (
    <nav aria-label={title}>
      <p className="label mb-3">{title}</p>
      {list}
    </nav>
  );
}
