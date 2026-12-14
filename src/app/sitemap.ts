import type { MetadataRoute } from "next";
import { getSiteOrigin } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = getSiteOrigin();
  if (!origin) return [];
  const languages = { "es-MX": `${origin}/`, en: `${origin}/en` };
  return Object.values(languages).map((url) => ({ url, alternates: { languages } }));
}
