import type { Metadata } from "next";
import { notFound } from "next/navigation";
import "@fontsource-variable/plus-jakarta-sans/wght.css";
import "@fontsource-variable/jetbrains-mono/wght.css";
import "@/app/globals.css";
import { copy, locales, profile } from "@/data/portfolio";
import { getSiteOrigin, isLocale } from "@/lib/site";

type LayoutProps = {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
};

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: LayoutProps): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  const origin = getSiteOrigin();
  const title = copy[lang].metadataTitle;
  const description = copy[lang].metadataDescription;
  const path = lang === "es" ? "/" : "/en";

  return {
    metadataBase: origin ? new URL(origin) : undefined,
    title,
    description,
    authors: [{ name: profile.name }],
    alternates: origin ? {
      canonical: path,
      languages: { "es-MX": "/", en: "/en", "x-default": "/" },
    } : undefined,
    openGraph: { type: "website", title, description, siteName: profile.brand, locale: lang === "es" ? "es_MX" : "en_US", url: origin ? path : undefined },
    twitter: { card: "summary", title, description },
    icons: { icon: "/icon.svg" },
  };
}

export default async function RootLayout({ children, params }: LayoutProps) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  return (
    <html lang={lang === "es" ? "es-MX" : "en"}>
      <body>{children}</body>
    </html>
  );
}
