import React from "react";

export function Ticker({ words, className = "" }: { words: string[]; className?: string }) {
  const row = [...words, ...words];
  return (
    <div className={`overflow-hidden border-y border-white/10 py-5 ${className}`} aria-hidden="true">
      <div className="p-ticker flex gap-10">
        {row.map((w, i) => (
          <span key={i} className="flex items-center gap-10 font-display text-3xl font-bold uppercase tracking-tight text-white/20 sm:text-5xl">
            {w}
            <span className="h-2 w-2 rounded-full bg-[#B6FF33]" />
          </span>
        ))}
      </div>
    </div>
  );
}
