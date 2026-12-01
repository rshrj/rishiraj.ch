import type { MDXComponents } from "mdx/types";
import type { ComponentPropsWithoutRef } from "react";
import { slugify, textOf } from "@/lib/toc";

/**
 * Required by `@next/mdx` in the App Router. The MDX loader wires this file in
 * as the component provider, which lets MDX render inside Server Components
 * (the alternative — the `@mdx-js/react` React-context provider — is client-only
 * and throws "createContext only works in Client Components").
 *
 * Merge any custom element overrides here; styling is handled by the `.prose`
 * wrapper (see components/Prose.tsx and globals.css).
 *
 * h2/h3 get ids from their text (same `slugify` as lib/toc.ts), so the table
 * of contents can link to them.
 */
export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    ...components,
    h2: (props: ComponentPropsWithoutRef<"h2">) => (
      <h2 id={slugify(textOf(props.children))} {...props} />
    ),
    h3: (props: ComponentPropsWithoutRef<"h3">) => (
      <h3 id={slugify(textOf(props.children))} {...props} />
    ),
  };
}
