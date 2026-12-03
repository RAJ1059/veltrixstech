import React from "react";
import Image from "next/image";

interface BrandLogoProps {
  variant?: "dark" | "light";
  size?: "sm" | "md";
  className?: string;
}

export function BrandLogo({
  variant = "dark",
  size = "sm",
  className = "",
}: BrandLogoProps) {
  const heightClass = size === "md" ? "h-12 w-auto" : "h-9 sm:h-10 w-auto";
  const containerClass =
    variant === "dark"
      ? "rounded-xl bg-white/95 px-2.5 py-1 shadow-[0_4px_18px_rgba(0,0,0,0.35)] ring-1 ring-white/20"
      : "";

  return (
    <span className={`inline-flex items-center ${containerClass} ${className}`}>
      <Image
        src="/images/veltrixtech-logo.png"
        alt="VeltrixTech — Engineering Innovation. Empowering Tomorrow."
        width={966}
        height={434}
        priority
        className={`${heightClass} object-contain`}
      />
    </span>
  );
}
