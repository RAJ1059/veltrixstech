"use client";

import React, { useState } from "react";
import { Pause, Play } from "lucide-react";
import { PARTNER_PLACEHOLDERS, PartnerPlaceholder } from "@/data/site-data";

function PartnerGlyph({ shape }: { shape: PartnerPlaceholder["shape"] }) {
  switch (shape) {
    case "monolith":
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="4" y="4" width="6" height="16" rx="1.5" fill="currentColor" opacity="0.85" />
          <rect x="13" y="8" width="7" height="12" rx="1.5" stroke="#B6FF33" strokeWidth="1.6" />
        </svg>
      );
    case "orbit":
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="7" stroke="currentColor" strokeWidth="1.6" opacity="0.7" />
          <circle cx="12" cy="12" r="2.5" fill="#3B82F6" />
        </svg>
      );
    case "prism":
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 4L20 18H4L12 4Z" stroke="currentColor" strokeWidth="1.6" />
          <path d="M12 9L16 16H8L12 9Z" fill="#38BDF8" opacity="0.8" />
        </svg>
      );
    case "grid":
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="4" y="4" width="7" height="7" rx="1.5" fill="currentColor" opacity="0.85" />
          <rect x="13" y="4" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
          <rect x="4" y="13" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
          <rect x="13" y="13" width="7" height="7" rx="1.5" fill="#B6FF33" />
        </svg>
      );
    case "delta":
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M5 17L12 5L19 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="M8 19H16" stroke="#3B82F6" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case "arc":
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M5 16A7 7 0 0 1 19 16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="12" cy="16" r="2.2" fill="#B6FF33" />
        </svg>
      );
    case "hex":
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <polygon
            points="12,3 20,7.5 20,16.5 12,21 4,16.5 4,7.5"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <circle cx="12" cy="12" r="2.2" fill="#38BDF8" />
        </svg>
      );
    case "pulse":
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M3 13H7L10 6L14 18L17 11H21"
            stroke="#B6FF33"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}

export function TrustMarquee() {
  const [paused, setPaused] = useState(false);

  return (
    <section
      aria-labelledby="trust-heading"
      className="border-y border-white/10 bg-[#0B0E16] py-12 sm:py-14"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#38BDF8]">
              Partner Showcase Slots
            </p>
            <h2
              id="trust-heading"
              className="mt-1.5 font-display text-xl font-bold tracking-tight text-white sm:text-2xl"
            >
              Built for Brands That Think Bigger.
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setPaused((prev) => !prev)}
            className="inline-flex min-h-10 items-center gap-2 rounded-full border border-white/14 bg-white/[0.04] px-4 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-white/30 hover:bg-white/10"
          >
            {paused ? (
              <>
                <Play className="h-3.5 w-3.5 text-[#B6FF33]" aria-hidden="true" />
                <span>Play brand strip</span>
              </>
            ) : (
              <>
                <Pause className="h-3.5 w-3.5 text-slate-300" aria-hidden="true" />
                <span>Pause brand strip</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Marquee Track with smooth edge fade */}
      <div className="relative mt-8 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <div
          className="marquee-track flex items-center gap-4"
          data-paused={paused ? "true" : "false"}
        >
          {/* Render two identical sequences for seamless infinite loop; second copy is aria-hidden */}
          {[0, 1].map((copyIndex) => (
            <ul
              key={copyIndex}
              aria-hidden={copyIndex === 1 ? "true" : undefined}
              className="flex shrink-0 items-center gap-4 pr-4"
            >
              {PARTNER_PLACEHOLDERS.map((item) => (
                <li
                  key={`${copyIndex}-${item.id}`}
                  className="flex min-w-[13.5rem] items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#0E121B] px-5 py-3.5 text-slate-200 transition-colors hover:border-white/25"
                >
                  <div className="flex items-center gap-3">
                    <PartnerGlyph shape={item.shape} />
                    <div>
                      <span className="block font-mono text-xs font-semibold tracking-wider text-white">
                        {item.slotLabel}
                      </span>
                      <span className="block text-[11px] text-slate-400">
                        Client Logo Placeholder
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
