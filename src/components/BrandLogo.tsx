import React from "react";

interface BrandLogoProps {
  variant?: "dark" | "light";
  className?: string;
}

export function BrandLogo({ variant = "dark", className = "" }: BrandLogoProps) {
  const textColor = variant === "dark" ? "text-[#F4F6FA]" : "text-[#0A0D14]";
  const subColor = variant === "dark" ? "text-slate-400" : "text-slate-500";

  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg
        width="34"
        height="34"
        viewBox="0 0 36 36"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="1"
          y="1"
          width="34"
          height="34"
          rx="9"
          fill="#0E121B"
          stroke="rgba(255,255,255,0.16)"
          strokeWidth="1.2"
        />
        {/* Dynamic V chevron + precision 8 node */}
        <path
          d="M9.5 11.5L15.8 24.5L22.2 11.5"
          stroke="#F4F6FA"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="25.5" cy="14" r="2.75" stroke="#B6FF33" strokeWidth="2" />
        <circle cx="25.5" cy="22" r="2.75" stroke="#3B82F6" strokeWidth="2" />
      </svg>
      <span className="flex items-baseline gap-1.5 leading-none">
        <span
          className={`font-display text-lg font-extrabold tracking-tight ${textColor}`}
        >
          V8
        </span>
        <span
          className={`font-display text-sm font-semibold tracking-[0.14em] uppercase ${subColor}`}
        >
          Group
        </span>
      </span>
    </span>
  );
}
