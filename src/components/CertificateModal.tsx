"use client";

import { useId, useRef, useState } from "react";
import { Maximize2, X } from "lucide-react";
import SafeImage from "./SafeImage";

type Props = { title: string; image: string; label: string; closeLabel: string; variant: "credential" | "award" };

export default function CertificateModal({ title, image, label, closeLabel, variant }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const [hasOpened, setHasOpened] = useState(false);

  return (
    <>
      <button
        type="button"
        className="document-preview"
        data-variant={variant}
        aria-label={`${label} · ${title}`}
        aria-haspopup="dialog"
        onClick={() => {
          setHasOpened(true);
          dialog.current?.showModal();
        }}
      >
        <SafeImage src={image} alt="" fit="contain" sizes="(min-width: 1440px) 615px, (min-width: 761px) 46vw, 95vw" />
        <span className="document-zoom"><Maximize2 size={15} aria-hidden />{label}</span>
      </button>
      <dialog
        ref={dialog}
        className="certificate-modal"
        aria-labelledby={titleId}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        <div className="modal-content">
          <header className="modal-header">
            <h2 id={titleId}>{title}</h2>
            <button type="button" className="icon-button" aria-label={closeLabel} onClick={() => dialog.current?.close()}><X size={22} aria-hidden /></button>
          </header>
          <div className="certificate-image">
            {hasOpened && <SafeImage src={image} alt={title} fit="contain" unoptimized sizes="(min-width: 940px) 880px, 90vw" />}
          </div>
        </div>
      </dialog>
    </>
  );
}
