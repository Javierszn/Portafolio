import { copy, services, type Locale } from "@/data/portfolio";
import { isLocale } from "./site";

export const contactLimits = { name: 100, email: 254, message: 1500 };

export type ContactValues = {
  lang: Locale;
  name: string;
  email: string;
  project: string;
  message: string;
};

export function readContact(data: unknown): ContactValues | null {
  if (!data || typeof data !== "object") return null;
  const { lang, name, email, project, message } = data as Record<string, unknown>;
  if (
    typeof lang !== "string" || !isLocale(lang) ||
    typeof name !== "string" || !name.trim() || name.length > contactLimits.name ||
    typeof email !== "string" || email.length > contactLimits.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ||
    typeof project !== "string" || (project !== "other" && !services.some((service) => service.id === project)) ||
    typeof message !== "string" || !message.trim() || message.length > contactLimits.message
  ) return null;

  return { lang, name: name.trim(), email: email.trim(), project, message: message.trim() };
}

export function composeContact(values: ContactValues) {
  const t = copy[values.lang];
  const project = services.find((service) => service.id === values.project)?.title[values.lang] ?? t.other;
  return {
    subject: `[${t.contactSection}] ${project}`,
    body: `${t.name}: ${values.name}\n${t.email}: ${values.email}\n${t.projectType}: ${project}\n\n${values.message}`,
  };
}
