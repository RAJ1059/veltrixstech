"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

/**
 * Word-by-word blur/slide-up reveal, done in pure CSS so it plays on first paint
 * (no JavaScript / hydration needed) — important for Largest Contentful Paint.
 */
export function SplitWords({
  text,
  className = "",
  delay = 0,
  stagger = 0.06,
}: {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
}) {
  const words = text.split(" ");
  return (
    <span aria-label={text} className={className}>
      {words.map((word, i) => (
        <span key={i} aria-hidden="true" className="inline-block overflow-hidden pb-[0.12em] align-bottom">
          <span
            className="sw-word inline-block"
            style={{ "--d": `${delay + i * stagger}s` } as React.CSSProperties}
          >
            {word}
            {i < words.length - 1 ? "\u00A0" : ""}
          </span>
        </span>
      ))}
    </span>
  );
}

/** Cycles through words with a vertical morph. */
export function RotatingWord({
  words,
  className = "",
  interval = 2400,
}: {
  words: string[];
  className?: string;
  interval?: number;
}) {
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (reduced) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % words.length), interval);
    return () => clearInterval(id);
  }, [reduced, words.length, interval]);

  return (
    <span className="relative inline-grid overflow-hidden align-bottom">
      {/* invisible sizer: widest word reserves the width */}
      <span aria-hidden="true" className="invisible col-start-1 row-start-1 h-0 overflow-hidden">
        {[...words].sort((a, b) => b.length - a.length)[0]}
      </span>
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={words[index]}
          className={`col-start-1 row-start-1 ${className}`}
          initial={reduced ? false : { y: "100%", opacity: 0, filter: "blur(6px)" }}
          animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
          exit={{ y: "-100%", opacity: 0, filter: "blur(6px)" }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          {words[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
