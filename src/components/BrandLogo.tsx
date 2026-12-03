import React from "react";
import Image from "next/image";

interface BrandLogoProps {
  variant?: "dark" | "light";
  size?: "sm" | "md";
  className?: string;
}

/**
 * Logo = the original V mark (cropped from the supplied artwork) + a live-text
 * "VeltrixsTech" wordmark, so the name matches veltrixstech.com and stays crisp.
 */
export function BrandLogo({
  variant = "dark",
  size = "sm",
  className = "",
}: BrandLogoProps) {
  const md = size === "md";
  const iconSrc =
    variant === "dark" ? "/images/veltrixs-icon.png" : "/images/veltrixs-icon-light.png";
  const wordColor = variant === "dark" ? "text-[#F4F6FA]" : "text-[#0B1530]";

  return (
    <span
      role="img"
      aria-label="VeltrixsTech — Engineering Innovation. Empowering Tomorrow."
      className={`inline-flex items-center ${md ? "gap-3" : "gap-2.5"} ${className}`}
    >
      <Image
        src={iconSrc}
        alt=""
        width={282}
        height={212}
        priority
        className={`${md ? "h-11 sm:h-[3.25rem]" : "h-9 sm:h-11"} w-auto object-contain`}
      />
      <span aria-hidden="true" className="flex flex-col leading-none">
        <span
          className={`font-display font-extrabold tracking-[-0.055em] ${wordColor} ${
            md ? "text-[2rem] sm:text-[2.4rem]" : "text-[1.55rem] sm:text-[1.9rem]"
          }`}
        >
          Veltrixs
          <span className="bg-gradient-to-r from-[#22c55e] to-[#16a34a] bg-clip-text text-transparent">
            Tech
          </span>
        </span>
        <span
          className={`mt-1 font-mono uppercase tracking-[0.16em] ${
            variant === "dark" ? "text-slate-400" : "text-slate-500"
          } ${md ? "text-[0.5rem] sm:text-[0.56rem]" : "text-[0.4rem] sm:text-[0.46rem]"}`}
        >
          Engineering Innovation. Empowering Tomorrow.
        </span>
      </span>
    </span>
  );
}
