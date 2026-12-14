import { Braces, ShieldCheck, Workflow } from "lucide-react";
import { copy, services, type Locale } from "@/data/portfolio";
import { SectionHeading, TechPills } from "./UI";
import Reveal from "./Reveal";

const icons = { development: Braces, security: ShieldCheck, automation: Workflow };

export default function Services({ lang }: { lang: Locale }) {
  const t = copy[lang];
  return (
    <section id="servicios" className="shell section">
      <SectionHeading label={t.services} title={t.servicesTitle} description={t.servicesIntro} />
      <div className="service-grid">
        {services.map((service, index) => {
          const Icon = icons[service.id];
          return (
            <Reveal key={service.id} delay={index * 0.05}>
              <article className="panel service-card">
                <span className="section-icon" data-accent={service.id}><Icon size={22} aria-hidden /></span>
                <h3>{service.title[lang]}</h3>
                <p>{service.description[lang]}</p>
                <TechPills items={service.stack} />
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
