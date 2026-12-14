import { ArrowDown, ArrowUpRight, Braces, Database, Layers3, MapPin, ShieldCheck } from "lucide-react";
import { copy, profile, type Locale } from "@/data/portfolio";
import { SocialLinks, TechPills } from "./UI";

const layers = [
  { tech: "Angular", icon: Braces, id: "interface" },
  { tech: ".NET Core", icon: Layers3, id: "api" },
  { tech: "SQL Server", icon: Database, id: "data" },
];

function Architecture({ lang }: { lang: Locale }) {
  const t = copy[lang];

  return (
    <figure className="architecture panel">
      <figcaption className="architecture-caption">
        <span><Layers3 size={15} aria-hidden />{t.heroArchitecture}</span>
        <ShieldCheck size={19} aria-hidden />
      </figcaption>
      <div className="architecture-scene">
        <div className="board-orbits" aria-hidden><span /><span /></div>
        <div className="board-stack" aria-hidden>
          <div className="board-plane board-plane-bottom"><span /></div>
          <div className="board-plane board-plane-middle"><span /></div>
          <div className="board-plane board-plane-top"><span /></div>
          <div className="board-core"><Braces size={29} strokeWidth={1.65} /></div>
        </div>
        <ul className="architecture-layers">
          {layers.map(({ tech, icon: Icon, id }, index) => (
            <li className="architecture-node" data-layer={id} key={id}>
              <Icon size={17} aria-hidden />
              <span><small>{t.heroLayers[index]}</small><strong>{tech}</strong></span>
            </li>
          ))}
        </ul>
      </div>
      <div className="architecture-footer">
        <span><ShieldCheck size={14} aria-hidden />{t.heroSecurity}</span>
        <span className="architecture-signal" aria-hidden><i /><i /><i /><i /></span>
      </div>
    </figure>
  );
}

export default function HeroBento({ lang }: { lang: Locale }) {
  const t = copy[lang];

  return (
    <section className="hero-stage" aria-labelledby="hero-title">
      <div className="shell">
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="eyebrow hero-name">{profile.name}</p>
            <h1 id="hero-title">
              {t.title.map((line, index) => (
                <span className={index === t.title.length - 1 ? "hero-accent" : undefined} key={line}>{line}{" "}</span>
              ))}
            </h1>
            <p className="hero-intro">{t.introduction}</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#proyectos">{t.seeProjects}<ArrowDown size={17} aria-hidden /></a>
              <a className="button button-secondary" href="#contacto">{t.start}<ArrowUpRight size={17} aria-hidden /></a>
            </div>
            <SocialLinks />
          </div>
          <div className="hero-right">
            <Architecture lang={lang} />
            <div className="availability">
              <p><span className="status-dot" aria-hidden />{t.available}</p>
              <p><MapPin size={14} aria-hidden /><span>{profile.location} · {t.remote}</span></p>
            </div>
          </div>
        </div>
        <dl className="metrics">
          {profile.metrics.map(({ value, suffix, label, detail }) => (
            <div className="metric" key={value}>
              <dt>{label[lang]}</dt>
              <dd className="metric-number">{value}<span>{typeof suffix === "string" ? suffix : suffix?.[lang]}</span></dd>
              <dd className="metric-detail">{detail[lang]}</dd>
            </div>
          ))}
        </dl>
        <div className="stack-card">
          <p><Layers3 size={15} aria-hidden />{t.stack}</p>
          <TechPills items={profile.stack} />
        </div>
      </div>
    </section>
  );
}
