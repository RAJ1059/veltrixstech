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
  const heightClass =
    size === "md" ? "h-12 sm:h-14 w-auto" : "h-9 sm:h-11 w-auto";
  const src =
    variant === "dark"
      ? "/images/veltrixtech-logo-dark.png"
      : "/images/veltrixtech-logo.png";

  return (
    <span className={`inline-flex items-center ${className}`}>
      <Image
        src={src}
        alt="VeltrixTech — Engineering Innovation. Empowering Tomorrow."
        width={938}
        height={217}
        priority
        className={`${heightClass} object-contain`}
      />
    </span>
  );
}
