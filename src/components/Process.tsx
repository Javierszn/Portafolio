import { Compass, Layers3, Rocket, ShieldCheck } from "lucide-react";
import { copy, process, type Locale } from "@/data/portfolio";
import { SectionHeading } from "./UI";
import Reveal from "./Reveal";

const icons = [Compass, ShieldCheck, Layers3, Rocket];

export default function Process({ lang }: { lang: Locale }) {
  const t = copy[lang];
  return (
    <section id="proceso" className="process-section">
      <div className="shell section">
        <SectionHeading label={t.process} title={t.processTitle} />
        <ol className="process-grid">
          {process.map((step, index) => {
            const Icon = icons[index];
            return (
              <li className="process-step" key={step.title.es}>
                <Reveal delay={index * 0.05}>
                  <div className="panel process-card">
                    <div className="process-top"><span className="section-icon"><Icon size={20} aria-hidden /></span><span aria-hidden>{String(index + 1).padStart(2, "0")}</span></div>
                    <h3>{step.title[lang]}</h3>
                    <p>{step.description[lang]}</p>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
