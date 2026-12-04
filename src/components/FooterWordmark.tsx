"use client";

import React from "react";
import { motion, type Variants } from "motion/react";

const NAME = "VeltrixsTech";

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.05 } },
};

const letter: Variants = {
  hidden: { y: "110%", opacity: 0 },
  show: { y: 0, opacity: 1, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

/**
 * Giant footer wordmark. Letters slide in on scroll, roll-swap to a lime copy on
 * hover, and a gentle wave rolls across the letters automatically.
 * The in-view trigger lives on the (unclipped) container so it always fires.
 */
export function FooterWordmark() {
  return (
    <motion.div
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      className="select-none pt-14 text-center"
      aria-label={NAME}
      role="img"
    >
      <div
        aria-hidden="true"
        className="flex justify-center font-display font-extrabold leading-[0.95] tracking-tighter text-[clamp(3rem,13.5vw,12rem)]"
      >
        {NAME.split("").map((ch, i) => (
          <span key={i} className="fw-letter relative inline-block overflow-hidden pb-[0.08em]">
            <motion.span variants={letter} className="block">
              <span className="fw-roll block" style={{ ["--fw-d" as string]: `${i * 0.12}s` }}>
                <span className="block text-white/85">{ch}</span>
                <span className="absolute left-0 top-full block text-[#B6FF33]">{ch}</span>
              </span>
            </motion.span>
          </span>
        ))}
      </div>
    </motion.div>
  );
}
