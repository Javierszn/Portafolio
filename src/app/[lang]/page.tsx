import { existsSync } from "node:fs";
import { join } from "node:path";
import { notFound } from "next/navigation";
import { ArrowUp, Terminal } from "lucide-react";
import Navbar from "@/components/Navbar";
import HeroBento from "@/components/HeroBento";
import Services from "@/components/Services";
import Projects from "@/components/Projects";
import Certifications from "@/components/Certifications";
import Process from "@/components/Process";
import Contact from "@/components/Contact";
import Spotlight from "@/components/Spotlight";
import { awards, copy, credentials, profile, projects } from "@/data/portfolio";
import { getSiteOrigin, isLocale } from "@/lib/site";

export default async function Portfolio({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  const t = copy[lang];
  const availableImages = [
    ...projects.flatMap(({ image, galleryImage }) => [image, galleryImage]),
    ...credentials.map(({ image }) => image),
    ...awards.map(({ image }) => image),
  ].filter((image): image is string => !!image && existsSync(join(process.cwd(), "public", image)));
  const origin = getSiteOrigin();
  const schema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    url: origin,
    sameAs: [profile.github, profile.linkedin],
    jobTitle: lang === "es" ? "Desarrollador Full-Stack" : "Full-Stack Developer",
    homeLocation: { "@type": "Place", name: profile.location },
  };

  return (
    <>
      <a className="skip-link" href="#contenido">{t.skip}</a>
      <div id="inicio" />
      <Navbar lang={lang} />
      <Spotlight>
        <HeroBento lang={lang} />
        <Projects lang={lang} availableImages={availableImages} />
        <Services lang={lang} />
        <Certifications lang={lang} availableImages={availableImages} />
        <Process lang={lang} />
        <Contact lang={lang} />
      </Spotlight>
      <footer className="site-footer">
        <div className="shell footer-inner">
          <span className="footer-name"><Terminal size={18} aria-hidden />{profile.name}</span>
          <span className="footer-location">{profile.location}</span>
          <a href="#inicio">{t.top}<ArrowUp size={15} aria-hidden /></a>
        </div>
      </footer>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
    </>
  );
}
