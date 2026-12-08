"use client";

import React, { useEffect, useState } from "react";
import { useIdleReady } from "@/lib/useIdleReady";

const VIDEO_ID = "Hgg7M3kSqyE";

/** Muted looping YouTube video used as the hero backdrop (hidden in light mode and for reduced motion). */
export function HeroVideoBg() {
  const ready = useIdleReady(600);
  const [reduce, setReduce] = useState(true);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setReduce(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  const src =
    `https://www.youtube-nocookie.com/embed/${VIDEO_ID}` +
    `?autoplay=1&mute=1&loop=1&playlist=${VIDEO_ID}&controls=0&playsinline=1` +
    `&modestbranding=1&rel=0&disablekb=1&iv_load_policy=3&fs=0`;

  return (
    <div
      aria-hidden="true"
      className="hero-video pointer-events-none absolute inset-0 overflow-hidden"
      style={{ containerType: "size" }}
    >
      {ready && !reduce && (
        <iframe
          title="Background video"
          src={src}
          tabIndex={-1}
          loading="lazy"
          allow="autoplay; encrypted-media"
          referrerPolicy="strict-origin-when-cross-origin"
          className="absolute left-1/2 top-1/2 max-w-none -translate-x-1/2 -translate-y-1/2 border-0 opacity-0 transition-opacity duration-1000"
          style={{ width: "max(100cqw, 177.78cqh)", height: "max(100cqh, 56.25cqw)" }}
          onLoad={(e) => e.currentTarget.classList.replace("opacity-0", "opacity-60")}
        />
      )}
      <div className="absolute inset-0 bg-[#07090E]/55" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#07090E]/70 via-transparent to-[#07090E]" />
    </div>
  );
}
