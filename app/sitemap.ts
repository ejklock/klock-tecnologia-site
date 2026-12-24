import type { MetadataRoute } from "next";

import { defaultLocale, htmlLang, locales } from "./i18n/locales";
import { SITE_URL } from "./i18n/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const languages: Record<string, string> = Object.fromEntries(
    locales.map((locale) => [htmlLang[locale], `${SITE_URL}/${locale}`]),
  );
  languages["x-default"] = `${SITE_URL}/${defaultLocale}`;

  return locales.map((locale) => ({
    url: `${SITE_URL}/${locale}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 1,
    alternates: { languages },
  }));
}
