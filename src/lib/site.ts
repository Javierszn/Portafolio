import { locales, type Locale } from "@/data/portfolio";

export function isLocale(value: string): value is Locale {
  return locales.some((locale) => locale === value);
}

export function getSiteOrigin() {
  const url = process.env.SITE_URL ?? (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : undefined);

  if (!url) return undefined;
  try {
    const origin = new URL(url);
    return ["http:", "https:"].includes(origin.protocol) ? origin.origin : undefined;
  } catch {
    return undefined;
  }
}
