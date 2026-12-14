"use client";

import { useState } from "react";
import Image from "next/image";
import { ImageIcon } from "lucide-react";

type Props = {
  src: string;
  alt: string;
  sizes: string;
  fit?: "cover" | "contain";
  unoptimized?: boolean;
  available?: boolean;
  fallback?: React.ReactNode;
};

export default function SafeImage({ src, alt, sizes, fit = "cover", unoptimized, available = true, fallback }: Props) {
  const [failedSource, setFailedSource] = useState<string>();
  if (!available || failedSource === src) {
    return <div className="image-fallback" role="img" aria-label={alt}>{fallback ?? <ImageIcon size={36} aria-hidden />}</div>;
  }

  return <Image src={src} alt={alt} sizes={sizes} fill unoptimized={unoptimized} style={{ objectFit: fit }} onError={() => setFailedSource(src)} />;
}
