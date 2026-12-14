"use client";

import { useState } from "react";
import { Images, Ticket } from "lucide-react";
import type { Locale } from "@/data/portfolio";
import SafeImage from "./SafeImage";

type Props = { lang: Locale; cover: string; team?: string; availableImages: string[] };

export default function ProjectGallery({ lang, cover, team, availableImages }: Props) {
  const expo = {
    src: cover,
    label: "Expo CIComp 2026",
    alt: lang === "es" ? "Equipo de Uniticket junto a su póster en Expo CIComp 2026" : "The Uniticket team with their poster at Expo CIComp 2026",
  };
  const teamPhoto = team && {
    src: team,
    label: lang === "es" ? "Equipo Uniticket" : "Uniticket team",
    alt: lang === "es" ? "Foto grupal del equipo Uniticket en el salón" : "Group photo of the Uniticket team in the classroom",
  };
  const photos = (teamPhoto ? [expo, teamPhoto] : [expo]).filter(({ src }) => availableImages.includes(src));
  const [selectedSource, setSelectedSource] = useState(cover);
  const active = photos.find(({ src }) => src === selectedSource) ?? photos[0] ?? expo;

  return (
    <figure className="gallery">
      <div className="project-media photo-media uniticket-media" data-view={active.src === team ? "team" : "expo"}>
        <SafeImage
          src={active.src}
          available={photos.length > 0}
          alt={active.alt}
          sizes="(min-width: 1440px) 630px, (min-width: 761px) 48vw, 100vw"
          fallback={<span className="project-art-icon"><Ticket size={34} aria-hidden /></span>}
        />
      </div>
      {photos.length > 1 && (
        <div className="gallery-controls">
          {photos.map((photo) => (
            <button key={photo.src} type="button" aria-pressed={active.src === photo.src} onClick={() => setSelectedSource(photo.src)}>
              <span className="gallery-thumbnail"><SafeImage src={photo.src} alt="" sizes="48px" /></span>
              {photo.label}
            </button>
          ))}
        </div>
      )}
      <figcaption className="photo-caption"><Images size={15} aria-hidden />{active.label}</figcaption>
    </figure>
  );
}
