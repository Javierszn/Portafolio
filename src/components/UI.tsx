import { ArrowUpRight, Github, Linkedin } from "lucide-react";
import { profile } from "@/data/portfolio";

export function ExternalLink({ href, children, className }: { href: string; children: React.ReactNode; className?: string }) {
  return <a href={href} className={className} target="_blank" rel="noopener noreferrer">{children}</a>;
}

export function SocialLinks() {
  return (
    <div className="social-links">
      <ExternalLink href={profile.github} className="social-link"><Github size={17} aria-hidden /> GitHub <ArrowUpRight size={13} aria-hidden /></ExternalLink>
      <ExternalLink href={profile.linkedin} className="social-link"><Linkedin size={17} aria-hidden /> LinkedIn <ArrowUpRight size={13} aria-hidden /></ExternalLink>
    </div>
  );
}

export function SectionHeading({ label, title, description }: { label: string; title: string; description?: string }) {
  return (
    <header className="section-heading">
      <p className="eyebrow">{label}</p>
      <h2>{title}</h2>
      {description && <p className="section-intro">{description}</p>}
    </header>
  );
}

export function TechPills({ items }: { items: string[] }) {
  return <ul className="tech-pills">{items.map((tech) => <li key={tech}>{tech}</li>)}</ul>;
}
