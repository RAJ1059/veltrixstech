"use client";

import React from "react";
import dynamic from "next/dynamic";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  Cpu,
  Layers,
  Sparkles,
} from "lucide-react";
import { MagneticButton } from "./MagneticButton";
import { NeuralField } from "./NeuralField";
import { HeroVideoBg } from "./HeroVideoBg";
import { SplitWords } from "./TextEffects";
import { useIdleReady } from "@/lib/useIdleReady";

// three.js is heavy: load it after first paint, never on the server.
const HeroScene = dynamic(() => import("./HeroScene"), { ssr: false });

export function Hero() {
  const prefersReduced = useReducedMotion();
  // 3D scene mounts after load + idle so it never delays first paint.
  const sceneReady = useIdleReady(400);

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#07090E] pt-14 pb-20 sm:pt-20 sm:pb-28 lg:pt-24 lg:pb-32"
    >
      <HeroVideoBg />
      {/* Subtle architectural grid & ambient radial light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-tech-grid-dark [mask-image:radial-gradient(ellipse_75%_65%_at_50%_20%,#000_60%,transparent_100%)]"
      />
      <NeuralField className="opacity-70 [mask-image:radial-gradient(ellipse_90%_80%_at_50%_35%,#000_40%,transparent_100%)]" />
      <div
        aria-hidden="true"
        className="animate-float-slow pointer-events-none absolute -top-36 left-1/4 h-[30rem] w-[30rem] rounded-full bg-[#2563EB]/20 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="animate-float-slow pointer-events-none absolute -bottom-24 right-1/6 h-[24rem] w-[24rem] rounded-full bg-[#B6FF33]/10 blur-[120px]"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Editorial Column */}
          <div className="lg:col-span-6">
            <div
              style={{ "--d": "0s" } as React.CSSProperties}
              className="hero-in inline-flex items-center gap-2.5 rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-1.5 text-xs font-mono uppercase tracking-[0.16em] text-slate-200"
            >
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-[#B6FF33] shadow-[0_0_10px_#B6FF33]"
              />
              <span>VeltrixsTech — Engineering Innovation</span>
            </div>

            <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.03] tracking-[-0.035em] text-white sm:text-5xl lg:text-[3.65rem]">
              <SplitWords text="WE BUILD DIGITAL EXPERIENCES THAT DRIVE" delay={0.1} />{" "}
              <span className="inline-block bg-gradient-to-r from-[#B6FF33] via-[#7CEB7B] to-[#38BDF8] bg-[length:200%_100%] bg-clip-text text-transparent animate-gradient-pan">
                <SplitWords text="GROWTH." delay={0.55} />
              </span>
            </h1>

            <p
              style={{ "--d": "0.35s" } as React.CSSProperties}
              className="hero-in mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg"
            >
              From powerful branding to performance marketing, we help ambitious
              businesses turn attention into measurable results.
            </p>

            <div
              style={{ "--d": "0.5s" } as React.CSSProperties}
              className="hero-in mt-9 flex flex-wrap items-center gap-4"
            >
              <MagneticButton
                href="/contact"
                className="group inline-flex min-h-12 items-center gap-2.5 rounded-full bg-[#B6FF33] px-7 py-3.5 text-sm font-bold text-[#07090E] shadow-[0_0_32px_rgba(182,255,51,0.25)] transition-all duration-200 hover:bg-[#c8ff61] hover:shadow-[0_0_40px_rgba(182,255,51,0.42)] sm:text-base"
              >
                <span>Let&apos;s Build Something</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </MagneticButton>

              <a
                href="/work"
                className="group inline-flex min-h-12 items-center gap-2 rounded-full border border-white/16 bg-white/[0.03] px-7 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:border-white/30 hover:bg-white/[0.08] sm:text-base"
              >
                <span>Explore Our Work</span>
                <ArrowRight
                  className="h-4 w-4 text-slate-400 transition-transform duration-200 group-hover:translate-x-1 group-hover:text-white"
                  aria-hidden="true"
                />
              </a>
            </div>

            {/* Architectural discipline strip */}
            <div
              style={{ "--d": "0.7s" } as React.CSSProperties}
              className="hero-in mt-12 grid grid-cols-3 gap-4 border-t border-white/10 pt-7"
            >
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-slate-400">
                  Strategy
                </p>
                <p className="mt-1 text-sm font-semibold text-white">
                  Brand &amp; GTM Systems
                </p>
              </div>
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-slate-400">
                  Engineering
                </p>
                <p className="mt-1 text-sm font-semibold text-white">
                  Conversion Web &amp; AI
                </p>
              </div>
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-slate-400">
                  Performance
                </p>
                <p className="mt-1 text-sm font-semibold text-white">
                  Paid &amp; SEO Scale
                </p>
              </div>
            </div>
          </div>

          {/* Right: live 3D AI core */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative lg:col-span-6"
          >
            <div
              role="img"
              aria-label="Interactive 3D robot head whose eyes follow the cursor"
              className="relative mx-auto aspect-square w-full max-w-[34rem] lg:max-w-none lg:aspect-[6/5]"
            >
              {/* ambient glow behind the scene */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-[12%] rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.35),rgba(56,189,248,0.12)_45%,transparent_70%)] blur-2xl"
              />
              <div className="absolute inset-0 [mask-image:radial-gradient(ellipse_62%_62%_at_50%_50%,#000_60%,transparent_100%)]">
                {sceneReady && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1.2 }}
                    className="absolute inset-0"
                  >
                    <HeroScene />
                  </motion.div>
                )}
              </div>

              <motion.div
                aria-hidden="true"
                animate={prefersReduced ? undefined : { y: [0, -8, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                className="pointer-events-none absolute top-2 left-0 z-20 hidden items-center gap-2 rounded-xl border border-white/14 bg-[#0E121B]/90 px-3.5 py-2 shadow-2xl sm:flex"
              >
                <Sparkles className="h-4 w-4 text-[#B6FF33]" />
                <span className="font-mono text-[11px] font-medium text-slate-200">
                  CREATIVE + TELEMETRY SYNC
                </span>
              </motion.div>

              <motion.div
                aria-hidden="true"
                animate={prefersReduced ? undefined : { y: [0, 9, 0] }}
                transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut" }}
                className="pointer-events-none absolute right-0 bottom-6 z-20 hidden items-center gap-3 rounded-xl border border-white/14 bg-[#0E121B]/90 px-4 py-2.5 shadow-2xl sm:flex"
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#2563EB]/20 text-[#38BDF8]">
                  <Cpu className="h-4 w-4" />
                </div>
                <div>
                  <p className="font-mono text-[11px] text-slate-400">AUTOMATION LAYER</p>
                  <p className="text-xs font-semibold text-white">Strategy • Creative • AI Ops</p>
                </div>
                <Layers className="ml-1 h-4 w-4 text-[#B6FF33]" />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
