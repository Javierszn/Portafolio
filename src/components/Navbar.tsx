"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Globe2, Menu, Terminal, X } from "lucide-react";
import { copy, profile, type Locale } from "@/data/portfolio";

export default function Navbar({ lang }: { lang: Locale }) {
  const [open, setOpen] = useState(false);
  const t = copy[lang];
  const links = [
    ["proyectos", t.projects],
    ["servicios", t.services],
    ["certificaciones", t.certifications],
    ["proceso", t.process],
  ];

  return (
    <header className="site-header" onKeyDown={(event) => {
      if (event.key === "Escape" && open) {
        setOpen(false);
        document.getElementById("mobile-menu-toggle")?.focus();
      }
    }}>
      <nav className="shell site-nav" aria-label={t.navigation}>
        <a className="wordmark" href="#inicio" onClick={() => setOpen(false)}>
          <span className="brand-icon"><Terminal size={19} aria-hidden /></span>
          <span>{profile.brand}</span>
        </a>
        <div className="desktop-nav">
          {links.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
        </div>
        <div className="nav-actions">
          <div className="language-switch">
            <Globe2 size={14} aria-hidden />
            {lang === "es" ? <>
              <span aria-current="true">ES</span><span className="language-divider" aria-hidden>/</span>
              <Link href="/en" hrefLang="en" aria-label={t.language}>EN</Link>
            </> : <>
              <Link href="/" hrefLang="es-MX" aria-label={t.language}>ES</Link><span className="language-divider" aria-hidden>/</span>
              <span aria-current="true">EN</span>
            </>}
          </div>
          <a className="button quote-button" href="#contacto">{t.quote}<ArrowUpRight size={15} aria-hidden /></a>
          <button
            type="button"
            className="menu-toggle"
            id="mobile-menu-toggle"
            aria-label={open ? t.menuClose : t.menuOpen}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            onClick={() => setOpen((previous) => !previous)}
          >
            {open ? <X size={22} aria-hidden /> : <Menu size={22} aria-hidden />}
          </button>
        </div>
        <div className="mobile-nav" id="mobile-navigation" hidden={!open}>
          {links.map(([id, label]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{label}</a>)}
          <a className="button button-primary" href="#contacto" onClick={() => setOpen(false)}>{t.quote}<ArrowUpRight size={16} aria-hidden /></a>
        </div>
      </nav>
    </header>
  );
}
