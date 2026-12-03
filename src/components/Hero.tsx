"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  Cpu,
  Layers,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { MagneticButton } from "./MagneticButton";

type DashboardMode = "acquisition" | "conversion" | "brand";

interface ModeConfig {
  id: DashboardMode;
  label: string;
  headline: string;
  tag: string;
  curvePoints: string;
  areaPoints: string;
  cards: { label: string; value: string; note: string }[];
  channels: { name: string; share: number; color: string }[];
}

const MODE_CONFIGS: Record<DashboardMode, ModeConfig> = {
  acquisition: {
    id: "acquisition",
    label: "Acquisition",
    headline: "Multi-Channel Demand Matrix",
    tag: "LIVE STRATEGY MODEL",
    curvePoints: "0,112 52,96 104,100 156,74 208,62 260,44 312,30 360,14",
    areaPoints:
      "0,112 52,96 104,100 156,74 208,62 260,44 312,30 360,14 360,136 0,136",
    cards: [
      { label: "Intent Capture", value: "SEO + Paid", note: "Unified keyword graph" },
      { label: "Attribution", value: "Full-Funnel", note: "Cross-touch telemetry" },
      { label: "Workflow", value: "Automated", note: "AI-assisted routing" },
    ],
    channels: [
      { name: "Search & Organic Capture", share: 86, color: "#B6FF33" },
      { name: "Paid Media Precision", share: 78, color: "#3B82F6" },
      { name: "Lifecycle & AI Nurture", share: 72, color: "#38BDF8" },
    ],
  },
  conversion: {
    id: "conversion",
    label: "Conversion",
    headline: "Experience & CRO Architecture",
    tag: "FUNNEL VELOCITY",
    curvePoints: "0,118 52,108 104,92 156,82 208,58 260,46 312,26 360,16",
    areaPoints:
      "0,118 52,108 104,92 156,82 208,58 260,46 312,26 360,16 360,136 0,136",
    cards: [
      { label: "Page Speed", value: "Sub-Second", note: "Core Web Vitals core" },
      { label: "Experimentation", value: "Sprint A/B", note: "Continuous testing" },
      { label: "Lead Quality", value: "Scored", note: "CRM-ready handoff" },
    ],
    channels: [
      { name: "Landing Experience Clarity", share: 92, color: "#B6FF33" },
      { name: "Interactive Product Proof", share: 84, color: "#3B82F6" },
      { name: "Frictionless Intake Flow", share: 88, color: "#38BDF8" },
    ],
  },
  brand: {
    id: "brand",
    label: "Brand Velocity",
    headline: "Creative & Authority System",
    tag: "IDENTITY ENGINE",
    curvePoints: "0,104 52,98 104,84 156,78 208,64 260,50 312,32 360,20",
    areaPoints:
      "0,104 52,98 104,84 156,78 208,64 260,50 312,32 360,20 360,136 0,136",
    cards: [
      { label: "Design System", value: "Modular", note: "Cross-channel tokens" },
      { label: "Content Engine", value: "Editorial", note: "High-trust narratives" },
      { label: "Social Presence", value: "Active", note: "Community resonance" },
    ],
    channels: [
      { name: "Visual Identity Consistency", share: 94, color: "#B6FF33" },
      { name: "Editorial Content Reach", share: 81, color: "#3B82F6" },
      { name: "Social Audience Depth", share: 76, color: "#38BDF8" },
    ],
  },
};

export function Hero() {
  const [activeMode, setActiveMode] = useState<DashboardMode>("acquisition");
  const prefersReduced = useReducedMotion();
  const mode = MODE_CONFIGS[activeMode];

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#07090E] pt-14 pb-20 sm:pt-20 sm:pb-28 lg:pt-24 lg:pb-32"
    >
      {/* Subtle architectural grid & ambient radial light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-tech-grid-dark [mask-image:radial-gradient(ellipse_75%_65%_at_50%_20%,#000_60%,transparent_100%)]"
      />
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
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2.5 rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-1.5 text-xs font-mono uppercase tracking-[0.16em] text-slate-200"
            >
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-[#B6FF33] shadow-[0_0_10px_#B6FF33]"
              />
              <span>VeltrixTech — Engineering Innovation</span>
            </motion.div>

            <motion.h1
              initial={prefersReduced ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="mt-6 font-display text-4xl font-extrabold leading-[1.03] tracking-[-0.035em] text-white sm:text-5xl lg:text-[3.65rem]"
            >
              WE BUILD DIGITAL EXPERIENCES THAT DRIVE{" "}
              <span className="bg-gradient-to-r from-[#B6FF33] via-[#7CEB7B] to-[#38BDF8] bg-clip-text text-transparent">
                GROWTH.
              </span>
            </motion.h1>

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16 }}
              className="mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg"
            >
              From powerful branding to performance marketing, we help ambitious
              businesses turn attention into measurable results.
            </motion.p>

            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24 }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <MagneticButton
                href="#contact"
                className="group inline-flex min-h-12 items-center gap-2.5 rounded-full bg-[#B6FF33] px-7 py-3.5 text-sm font-bold text-[#07090E] shadow-[0_0_32px_rgba(182,255,51,0.25)] transition-all duration-200 hover:bg-[#c8ff61] hover:shadow-[0_0_40px_rgba(182,255,51,0.42)] sm:text-base"
              >
                <span>Let&apos;s Build Something</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </MagneticButton>

              <a
                href="#work"
                className="group inline-flex min-h-12 items-center gap-2 rounded-full border border-white/16 bg-white/[0.03] px-7 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:border-white/30 hover:bg-white/[0.08] sm:text-base"
              >
                <span>Explore Our Work</span>
                <ArrowRight
                  className="h-4 w-4 text-slate-400 transition-transform duration-200 group-hover:translate-x-1 group-hover:text-white"
                  aria-hidden="true"
                />
              </a>
            </motion.div>

            {/* Architectural discipline strip */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.34 }}
              className="mt-12 grid grid-cols-3 gap-4 border-t border-white/10 pt-7"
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
            </motion.div>
          </div>

          {/* Right Interactive SaaS-Inspired Growth Command Center Visual */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 26, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="relative lg:col-span-6"
          >
            {/* Floating abstract 3D badge top-left */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-5 -left-3 z-20 hidden sm:flex items-center gap-2 rounded-xl border border-white/14 bg-[#0E121B]/95 px-3.5 py-2 shadow-2xl backdrop-blur-md"
            >
              <Sparkles className="h-4 w-4 text-[#B6FF33]" />
              <span className="font-mono text-[11px] font-medium text-slate-200">
                CREATIVE + TELEMETRY SYNC
              </span>
            </div>

            {/* Main Dashboard Shell */}
            <div className="relative rounded-2xl border border-white/12 bg-[#0E121B]/95 p-5 shadow-[0_32px_90px_rgba(0,0,0,0.65)] backdrop-blur-xl sm:p-6">
              {/* Top Window Header + Interactive Mode Switcher */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
                <div className="flex items-center gap-2.5">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#B6FF33]" />
                  </div>
                  <span className="font-mono text-xs tracking-wider text-slate-400">
                    VELTRIX // GROWTH OS
                  </span>
                </div>

                <div
                  role="tablist"
                  aria-label="Growth system views"
                  className="inline-flex rounded-lg border border-white/10 bg-[#07090E] p-1"
                >
                  {(Object.keys(MODE_CONFIGS) as DashboardMode[]).map((key) => {
                    const selected = activeMode === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        onClick={() => setActiveMode(key)}
                        className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                          selected
                            ? "bg-[#2563EB] text-white shadow-sm"
                            : "text-slate-400 hover:text-white"
                        }`}
                      >
                        {MODE_CONFIGS[key].label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Active Dashboard Header */}
              <div className="mt-5 flex flex-wrap items-end justify-between gap-3">
                <div>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#38BDF8]">
                    <Activity className="h-3.5 w-3.5" aria-hidden="true" />
                    {mode.tag}
                  </span>
                  <h2 className="mt-1 font-display text-lg font-bold text-white sm:text-xl">
                    {mode.headline}
                  </h2>
                </div>
                <span className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-slate-300">
                  Interactive Preview
                </span>
              </div>

              {/* SVG Growth Trajectory Graphic */}
              <div className="mt-5 rounded-xl border border-white/[0.08] bg-[#07090E]/90 p-4">
                <div className="mb-2 flex items-center justify-between text-xs text-slate-400">
                  <span className="inline-flex items-center gap-1.5 font-mono">
                    <TrendingUp className="h-3.5 w-3.5 text-[#B6FF33]" aria-hidden="true" />
                    Compounding Trajectory Model
                  </span>
                  <span className="font-mono text-[#B6FF33]">Phase 01 → 04</span>
                </div>

                <svg
                  viewBox="0 0 360 136"
                  className="h-32 w-full overflow-visible"
                  role="img"
                  aria-label={`${mode.headline} trajectory illustration`}
                >
                  <defs>
                    <linearGradient id="v8HeroArea" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.38" />
                      <stop offset="100%" stopColor="#3B82F6" stopOpacity="0" />
                    </linearGradient>
                    <linearGradient id="v8HeroStroke" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#38BDF8" />
                      <stop offset="60%" stopColor="#3B82F6" />
                      <stop offset="100%" stopColor="#B6FF33" />
                    </linearGradient>
                  </defs>

                  {/* Subtle horizontal chart baselines */}
                  <line x1="0" y1="34" x2="360" y2="34" stroke="rgba(255,255,255,0.06)" strokeDasharray="3 3" />
                  <line x1="0" y1="74" x2="360" y2="74" stroke="rgba(255,255,255,0.06)" strokeDasharray="3 3" />
                  <line x1="0" y1="114" x2="360" y2="114" stroke="rgba(255,255,255,0.06)" strokeDasharray="3 3" />

                  <polygon points={mode.areaPoints} fill="url(#v8HeroArea)" />
                  <motion.polyline
                    key={mode.id}
                    initial={prefersReduced ? false : { pathLength: 0.2, opacity: 0.5 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{ duration: 0.65, ease: "easeOut" }}
                    fill="none"
                    stroke="url(#v8HeroStroke)"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    points={mode.curvePoints}
                  />
                  <circle cx="360" cy={mode.curvePoints.split(" ").pop()?.split(",")[1] || 16} r="4.5" fill="#B6FF33" />
                </svg>
              </div>

              {/* 3 Mini Pillar Readouts */}
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {mode.cards.map((card) => (
                  <div
                    key={card.label}
                    className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-3.5 transition-colors hover:border-white/20"
                  >
                    <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                      {card.label}
                    </p>
                    <p className="mt-1 font-display text-base font-bold text-white">
                      {card.value}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-400">{card.note}</p>
                  </div>
                ))}
              </div>

              {/* Channel Allocation Bars */}
              <div className="mt-4 space-y-2.5 rounded-xl border border-white/[0.08] bg-[#07090E]/70 p-4">
                {mode.channels.map((ch) => (
                  <div key={ch.name}>
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-slate-200">{ch.name}</span>
                      <span className="font-mono text-slate-400">Active Index</span>
                    </div>
                    <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                      <motion.div
                        key={`${mode.id}-${ch.name}`}
                        initial={prefersReduced ? false : { width: "20%" }}
                        animate={{ width: `${ch.share}%` }}
                        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                        style={{ backgroundColor: ch.color }}
                        className="h-full rounded-full"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Floating bottom-right UI node */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-5 right-4 z-20 hidden sm:flex items-center gap-3 rounded-xl border border-white/14 bg-[#0E121B]/95 px-4 py-2.5 shadow-2xl backdrop-blur-md"
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#2563EB]/20 text-[#38BDF8]">
                <Cpu className="h-4 w-4" />
              </div>
              <div>
                <p className="font-mono text-[11px] text-slate-400">
                  AUTOMATION LAYER
                </p>
                <p className="text-xs font-semibold text-white">
                  Strategy • Creative • AI Ops
                </p>
              </div>
              <Layers className="ml-1 h-4 w-4 text-[#B6FF33]" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
