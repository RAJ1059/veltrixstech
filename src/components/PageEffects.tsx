"use client";

import React, { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { scrollToTop } from "@/lib/lenis";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from "motion/react";

/** Lightweight scroll progress and back-to-top controls. */
export function PageEffects() {
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 28, mass: 0.3 });
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 900);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-[#38BDF8] via-[#3B82F6] to-[#B6FF33]"
      />
      <motion.button
        type="button"
        aria-label="Back to top"
        onClick={scrollToTop}
        initial={false}
        animate={showTop ? { opacity: 1, y: 0, pointerEvents: "auto" } : { opacity: 0, y: 16, pointerEvents: "none" }}
        transition={{ duration: 0.3 }}
        whileHover={reduced ? undefined : { y: -3 }}
        whileTap={reduced ? undefined : { scale: 0.92 }}
        tabIndex={showTop ? 0 : -1}
        className="fixed bottom-6 left-6 z-40 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[#0E121B]/90 text-white shadow-xl transition-colors hover:border-[#B6FF33]/60 hover:text-[#B6FF33]"
      >
        <ArrowUp className="h-4 w-4" aria-hidden="true" />
      </motion.button>
    </>
  );
}
