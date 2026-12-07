"use client";

import React, { useRef } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";

export type FloatVariant = "lift" | "drift" | "sway";

/**
 * Floating card: the outer wrapper bobs on its own (CSS keyframes, one of three styles),
 * and the inner layer tilts in 3D toward the cursor with a moving glare.
 * The float pauses on hover so the tilt feels steady.
 */
export function FloatingCard({
  variant = "lift",
  delay = 0,
  radius = "2rem",
  children,
}: {
  variant?: FloatVariant;
  delay?: number;
  radius?: string;
  children: React.ReactNode;
}) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const gx = useMotionValue(50);
  const gy = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 180, damping: 18 });
  const sry = useSpring(ry, { stiffness: 180, damping: 18 });
  const glare = useTransform([gx, gy], ([x, y]) => `radial-gradient(420px circle at ${x}% ${y}%, rgba(182,255,51,0.16), transparent 60%)`);
  const glareOpacity = useMotionValue(0);

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduced || e.pointerType === "touch" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    ry.set((px - 0.5) * 9);
    rx.set(-(py - 0.5) * 7);
    gx.set(px * 100);
    gy.set(py * 100);
    glareOpacity.set(1);
  };
  const onLeave = () => {
    rx.set(0);
    ry.set(0);
    glareOpacity.set(0);
  };

  return (
    <div
      className={reduced ? "" : `p-float-${variant} h-full`}
      style={{ animationDelay: `${delay}s`, perspective: 1200 }}
    >
      <motion.div
        ref={ref}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        style={{ rotateX: srx, rotateY: sry, transformStyle: "preserve-3d", borderRadius: radius }}
        className="relative h-full will-change-transform"
      >
        {children}
        <motion.div
          aria-hidden="true"
          style={{ background: glare, opacity: glareOpacity, borderRadius: radius }}
          className="pointer-events-none absolute inset-0 z-10 transition-opacity"
        />
      </motion.div>
    </div>
  );
}
