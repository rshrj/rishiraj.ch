import type { MetadataRoute } from "next";
import { getSlugs } from "@/lib/content";
import { locales, defaultLocale, siteUrl } from "@/lib/i18n-config";

/** Every page in every locale, each listing its translations as alternates. */
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/projects",
    "/about",
    "/publications",
    "/writing",
    ...getSlugs("projects").map((slug) => `/projects/${slug}`),
    ...getSlugs("writing").map((slug) => `/writing/${slug}`),
  ];

  return paths.flatMap((path) =>
    locales.map((locale) => ({
      url: `${siteUrl}/${locale}${path}`,
      alternates: {
        languages: {
          ...Object.fromEntries(
            locales.map((l) => [l, `${siteUrl}/${l}${path}`]),
          ),
          "x-default": `${siteUrl}/${defaultLocale}${path}`,
        },
      },
    })),
  );
}
