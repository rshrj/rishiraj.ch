import fs from "node:fs";
import path from "node:path";
import type { ReactNode } from "react";
import { isValidElement } from "react";

/**
 * Table-of-contents support for MDX posts, with no extra dependencies.
 *
 * Heading ids are derived from the heading's text with `slugify`, both when
 * rendering (`h2`/`h3` overrides in mdx-components.tsx) and when extracting the
 * outline from the raw .mdx source (`getHeadings`), so the two always agree.
 * Headings within one post are assumed to have distinct text.
 */

export interface Heading {
  depth: 2 | 3;
  text: string;
  id: string;
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

/** Plain text of rendered heading children (strings, inline code, emphasis…). */
export function textOf(node: ReactNode): string {
  if (node == null || typeof node === "boolean") return "";
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textOf).join("");
  if (isValidElement<{ children?: ReactNode }>(node)) return textOf(node.props.children);
  return "";
}

/** Strip inline markdown from a heading line: `code`, [links](…), *em*, **strong**. */
function plain(md: string): string {
  return md
    .replace(/`([^`]*)`/g, "$1")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/(\*\*|__)(.*?)\1/g, "$2")
    .replace(/(\*|_)(.*?)\1/g, "$2")
    .trim();
}

/** The h2/h3 outline of a content file, in order. Code fences are skipped. */
export function getHeadings(kind: "writing" | "projects", slug: string): Heading[] {
  const file = path.join(process.cwd(), "content", kind, `${slug}.mdx`);
  if (!fs.existsSync(file)) return [];
  const body = fs
    .readFileSync(file, "utf8")
    .replace(/^---[\s\S]*?\n---\n/, "")
    .replace(/^(```|~~~)[\s\S]*?^\1/gm, "");

  const headings: Heading[] = [];
  for (const match of body.matchAll(/^(#{2,3})\s+(.+?)\s*#*\s*$/gm)) {
    const text = plain(match[2]);
    headings.push({ depth: match[1].length as 2 | 3, text, id: slugify(text) });
  }
  return headings;
}
