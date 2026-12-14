"use client";

import { useEffect, useState, type FormEvent } from "react";
import { ArrowUpRight, Check, Clipboard, Mail, Send } from "lucide-react";
import { copy, profile, services, type Locale } from "@/data/portfolio";
import { composeContact, contactLimits, readContact } from "@/lib/contact";
import { SocialLinks } from "./UI";

type FormStatus = "idle" | "sending" | "sent" | "draft" | "error" | "invalid";

export default function Contact({ lang }: { lang: Locale }) {
  const t = copy[lang];
  const [status, setStatus] = useState<FormStatus>("idle");
  const [draft, setDraft] = useState("");
  const [toast, setToast] = useState("");

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(""), 3000);
    return () => clearTimeout(timer);
  }, [toast]);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setToast(t.copied);
    } catch {
      setToast(t.copyError);
    }
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = readContact({ ...Object.fromEntries(new FormData(form)), lang });
    if (!values) {
      setStatus("invalid");
      return;
    }

    setStatus("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const result = await response.json();
      if (response.ok && result.status === "sent") {
        form.reset();
        setStatus("sent");
      } else if (response.ok && result.status === "draft") {
        const { subject, body } = composeContact(values);
        setDraft(`mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`);
        setStatus("draft");
      } else {
        setStatus(result.status === "invalid" ? "invalid" : "error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="contacto" className="contact-section">
      <div className="shell section contact-grid">
        <div className="contact-copy">
          <p className="eyebrow">{t.contactSection}</p>
          <h2>{t.contactTitle} <span className="gradient-text">{t.contactAccent}</span></h2>
          <p className="section-intro">{t.contactIntro}</p>
          <div className="email-card panel">
            <span className="section-icon"><Mail size={19} aria-hidden /></span>
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            <button type="button" className="icon-button" onClick={copyEmail} aria-label={t.copyEmail} title={t.copyEmail}>
              {toast === t.copied ? <Check size={18} aria-hidden /> : <Clipboard size={18} aria-hidden />}
            </button>
          </div>
          <SocialLinks />
          <div className="toast-region" role="status">{toast && <span className="toast">{toast}</span>}</div>
        </div>

        <form className="contact-form panel" onSubmit={submit} onChange={() => {
          if (status !== "idle" && status !== "sending") setStatus("idle");
        }}>
          <fieldset disabled={status === "sending"}>
            <div className="form-row">
              <label>{t.name}<input name="name" autoComplete="name" required maxLength={contactLimits.name} placeholder={t.namePlaceholder} /></label>
              <label>{t.email}<input name="email" type="email" autoComplete="email" required maxLength={contactLimits.email} placeholder={t.emailPlaceholder} /></label>
            </div>
            <label>{t.projectType}
              <select name="project" required defaultValue="">
                <option value="" disabled>{t.select}</option>
                {services.map((service) => <option value={service.id} key={service.id}>{service.title[lang]}</option>)}
                <option value="other">{t.other}</option>
              </select>
            </label>
            <label>{t.message}<textarea name="message" rows={5} required maxLength={contactLimits.message} placeholder={t.messagePlaceholder} /></label>
            <button type="submit" className="button button-primary">{status === "sending" ? t.sending : t.send}<Send size={17} aria-hidden /></button>
          </fieldset>
          <div className="form-feedback" role="status" data-status={status}>
            {status === "sent" && t.sent}
            {status === "invalid" && t.invalid}
            {status === "error" && t.sendError}
            {status === "draft" && <><p>{t.draftReady}</p><a className="text-button" href={draft}>{t.openDraft}<ArrowUpRight size={16} aria-hidden /></a></>}
          </div>
        </form>
      </div>
    </section>
  );
}
