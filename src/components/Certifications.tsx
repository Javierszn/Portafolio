import { ArrowUpRight, Cloud, GraduationCap, Network, ShieldCheck, Trophy } from "lucide-react";
import { awards, copy, credentials, profile, type Locale } from "@/data/portfolio";
import CertificateModal from "./CertificateModal";
import { ExternalLink, SectionHeading } from "./UI";
import Reveal from "./Reveal";

const credentialIcons = { "aws-ai": Cloud, "aws-cloud": Cloud, ehe: ShieldCheck, ccna: Network };

export default function Certifications({ lang, availableImages }: { lang: Locale; availableImages: string[] }) {
  const t = copy[lang];
  const education = profile.education;
  const illustrated = credentials.filter(({ image }) => image && availableImages.includes(image));
  const illustratedIds = new Set(illustrated.map(({ id }) => id));
  const orderedCredentials = [...illustrated, ...credentials.filter(({ id }) => !illustratedIds.has(id))];

  return (
    <section id="certificaciones" className="credentials-section">
      <div className="shell section">
        <SectionHeading label={t.training} title={t.credentialsTitle} description={t.credentialsIntro} />
        <h3 className="subheading"><Trophy size={19} aria-hidden />{t.awards}</h3>
        <div className="awards-grid">
          {awards.map((award) => (
            <Reveal key={award.id}>
              <article className="panel award-card">
                {availableImages.includes(award.image) && (
                  <CertificateModal title={award.title[lang]} image={award.image} label={t.recognition} closeLabel={t.close} variant="award" />
                )}
                <div className="award-copy">
                  <span className="section-icon" data-accent="security"><Trophy size={21} aria-hidden /></span>
                  <div>
                    <h4>{award.title[lang]}</h4>
                    {award.id === "ingehack" && <p className="award-team">The Three Amigos</p>}
                    <p>{award.issuer} · {award.period[lang]}</p>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
        <h3 className="subheading credentials-heading"><ShieldCheck size={19} aria-hidden />{t.certificates}</h3>
        <div className="credentials-grid">
          {orderedCredentials.map((credential) => {
            const Icon = credentialIcons[credential.id as keyof typeof credentialIcons] ?? ShieldCheck;
            const hasImage = illustratedIds.has(credential.id);
            return (
              <Reveal key={credential.id}>
                <article className="panel credential-card">
                  {hasImage && credential.image && (
                    <CertificateModal title={credential.title} image={credential.image} label={t.diploma} closeLabel={t.close} variant="credential" />
                  )}
                  <div className="credential-copy">
                    <div className="credential-top"><span className="section-icon"><Icon size={19} aria-hidden /></span><p>{credential.period[lang]}</p></div>
                    <h4>{credential.title}</h4>
                    <p className="credential-issuer">{credential.issuer}</p>
                    {credential.credentialId && <p className="credential-id">ID {credential.credentialId}</p>}
                    {credential.detail && <p className="credential-detail">{credential.detail[lang]}</p>}
                    <ExternalLink className="text-button" href={credential.href}>{t.verify}<ArrowUpRight size={15} aria-hidden /></ExternalLink>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
        <aside className="panel education-card">
          <span className="section-icon" data-accent="security"><GraduationCap size={24} aria-hidden /></span>
          <div className="education-copy">
            <p className="small-label">{t.education}</p>
            <h3>{education.degree[lang]}</h3>
            <p>{education.university}</p>
          </div>
          <div className="education-meta">
            <p>{education.graduation[lang]}</p>
            <p>{t.gpa}<strong>{education.gpa}</strong></p>
          </div>
        </aside>
      </div>
    </section>
  );
}
