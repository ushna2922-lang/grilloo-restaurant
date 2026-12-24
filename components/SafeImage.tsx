"use client";
import { useState } from "react";
import { UtensilsCrossed } from "lucide-react";

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
}

export default function SafeImage({ src, alt, className = "" }: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#1f1d1a] via-[#151417] to-[#0f0e10] text-stone-500 ${className}`}
      >
        <UtensilsCrossed size={28} className="text-yellow-500/60 mb-2" />
        <span className="text-xs font-medium text-stone-400 px-3 text-center line-clamp-1">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
