"use client";

import type { MouseEvent } from "react";

function moveSpotlight(event: MouseEvent<HTMLElement>) {
  const target = event.target;
  if (!(target instanceof Element)) return;

  const panel = target.closest<HTMLElement>(".panel");
  if (!panel) return;

  const bounds = panel.getBoundingClientRect();
  panel.style.setProperty("--x", `${event.clientX - bounds.left}px`);
  panel.style.setProperty("--y", `${event.clientY - bounds.top}px`);
}

export default function Spotlight({ children }: { children: React.ReactNode }) {
  return <main id="contenido" tabIndex={-1} onMouseMove={moveSpotlight}>{children}</main>;
}
