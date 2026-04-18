"use client";

import { useState } from "react";

export function FestivalImage({
  src,
  alt,
  className = "",
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);
  const hasImage = Boolean(src) && !failed;

  if (!hasImage) {
    return (
      <div
        className={`flex items-center justify-center bg-gradient-to-br from-brand-100 via-orange-50 to-amber-50 ${className}`}
        role="img"
        aria-label={alt}
      >
        <span className="text-5xl opacity-60">🎪</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
