import { ArrowUpRight, CalendarDays, Database, Gamepad2, LockKeyhole, Package } from "lucide-react";
import { copy, projects, type Locale } from "@/data/portfolio";
import ProjectGallery from "./ProjectGallery";
import { ExternalLink, SectionHeading, TechPills } from "./UI";
import Reveal from "./Reveal";

const previewIcons = [CalendarDays, Database];
const compactIcons = [Package, Gamepad2];

function ProjectBody({ project, lang }: { project: (typeof projects)[number]; lang: Locale }) {
  const t = copy[lang];
  return (
    <>
      <p className="project-org">{project.organization}</p>
      <h3>{project.title[lang]}</h3>
      <p className="project-role">{project.role[lang]}<span aria-hidden>·</span>{project.period[lang]}</p>
      <dl className="project-details">
        <div><dt>{t.objective}</dt><dd>{project.objective[lang]}</dd></div>
        <div><dt>{t.architecture}</dt><dd>{project.architecture[lang]}</dd></div>
      </dl>
      <TechPills items={project.stack} />
    </>
  );
}

function RegistryPreview({ registry, lang }: { registry: (typeof projects)[number]; lang: Locale }) {
  const t = copy[lang];

  return (
    <div className="project-media registry-preview">
      <div className="registry-console">
        <div className="registry-head">
          <span><LockKeyhole size={14} aria-hidden /> HTTPS</span>
          <span className="production-badge"><span className="status-dot" aria-hidden />{t.production}</span>
        </div>
        {registry.live?.map((link, index) => {
          const Icon = previewIcons[index];
          return (
            <ExternalLink key={link.href} href={link.href} className="registry-window">
              <span className="registry-icon"><Icon size={19} aria-hidden /></span>
              <span><strong>{link.label[lang]}</strong><small>{new URL(link.href).hostname}</small></span>
              <ArrowUpRight size={17} aria-hidden />
            </ExternalLink>
          );
        })}
      </div>
    </div>
  );
}

export default function Projects({ lang, availableImages }: { lang: Locale; availableImages: string[] }) {
  const t = copy[lang];
  const [registry, uniticket, ...otherProjects] = projects;

  return (
    <section id="proyectos" className="projects-section">
      <div className="shell section">
        <SectionHeading label={t.selectedWork} title={t.projectsTitle} description={t.projectsIntro} />
        <div className="project-grid">
          <Reveal>
            <article className="panel project-card featured-project" id={uniticket.id}>
              {uniticket.image && (
                <ProjectGallery
                  lang={lang}
                  cover={uniticket.image}
                  team={uniticket.galleryImage}
                  availableImages={availableImages}
                />
              )}
              <div className="project-content"><ProjectBody project={uniticket} lang={lang} /></div>
            </article>
          </Reveal>
          <Reveal delay={0.05}>
            <article className="panel project-card featured-project" id={registry.id}>
              <RegistryPreview registry={registry} lang={lang} />
              <div className="project-content"><ProjectBody project={registry} lang={lang} /></div>
            </article>
          </Reveal>
          {otherProjects.map((project, index) => {
            const Icon = compactIcons[index];
            return (
              <Reveal key={project.id} delay={index * 0.05}>
                <article className="panel project-card compact-project" id={project.id}>
                  <span className="section-icon" data-accent={index === 0 ? "development" : "security"}><Icon size={22} aria-hidden /></span>
                  <div className="project-content"><ProjectBody project={project} lang={lang} /></div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
