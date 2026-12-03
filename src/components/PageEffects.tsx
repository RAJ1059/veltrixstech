"use client";

import React, { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { scrollToTop } from "@/lib/lenis";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
} from "motion/react";

/** Top scroll-progress bar + soft cursor-following aurora glow. */
export function PageEffects() {
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 28, mass: 0.3 });
  const x = useMotionValue(-400);
  const y = useMotionValue(-400);
  const sx = useSpring(x, { stiffness: 120, damping: 22 });
  const sy = useSpring(y, { stiffness: 120, damping: 22 });

  // Cursor ring: follows the pointer, grows over interactive elements.
  // The native cursor is never hidden, so clicking/accessibility are untouched.
  const rx = useMotionValue(-100);
  const ry = useMotionValue(-100);
  const srx = useSpring(rx, { stiffness: 500, damping: 36, mass: 0.35 });
  const sry = useSpring(ry, { stiffness: 500, damping: 36, mass: 0.35 });
  const ringScale = useSpring(1, { stiffness: 300, damping: 22 });
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    if (reduced) return;
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (!fine) return;
    const interactive = "a, button, [role='tab'], summary, input, select, textarea, label";
    const move = (e: PointerEvent) => {
      x.set(e.clientX - 200);
      y.set(e.clientY - 200);
      rx.set(e.clientX - 18);
      ry.set(e.clientY - 18);
    };
    const over = (e: PointerEvent) => {
      const t = e.target as Element | null;
      ringScale.set(t?.closest(interactive) ? 1.7 : 1);
    };
    const leave = () => {
      rx.set(-100);
      ry.set(-100);
    };
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerover", over, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerover", over);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, [reduced, x, y, rx, ry, ringScale]);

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
      {!reduced && (
        <motion.div
          aria-hidden="true"
          style={{ x: srx, y: sry, scale: ringScale }}
          className="pointer-events-none fixed top-0 left-0 z-[70] hidden h-9 w-9 rounded-full border border-[#B6FF33]/70 [@media(pointer:fine)]:block"
        />
      )}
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
      {!reduced && (
        <motion.div
          aria-hidden="true"
          style={{ x: sx, y: sy }}
          className="pointer-events-none fixed top-0 left-0 z-[1] hidden h-[400px] w-[400px] rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.14),rgba(182,255,51,0.05)_45%,transparent_70%)] mix-blend-screen lg:block"
        />
      )}
    </>
  );
}
