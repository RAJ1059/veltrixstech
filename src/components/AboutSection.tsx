"use client";

import React from "react";
import Image from "next/image";
import { ArrowUpRight, Compass, Layers3, Zap } from "lucide-react";
import { AnimatedCounter, Reveal } from "./MotionPrimitives";

const STAT_PLACEHOLDERS = [
  {
    id: "disciplines",
    value: 8,
    suffix: "",
    label: "Integrated Disciplines",
    note: "Placeholder Architecture Metric",
  },
  {
    id: "phases",
    value: 4,
    suffix: "",
    label: "Connected Growth Phases",
    note: "Discover → Scale Framework",
  },
  {
    id: "custom",
    value: 100,
    suffix: "%",
    label: "Bespoke Strategy & Craft",
    note: "Zero Generic Templates",
  },
  {
    id: "target",
    value: 90,
    suffix: "d",
    label: "Sprint Velocity Horizon",
    note: "Editable Benchmark Placeholder",
  },
];

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative overflow-hidden bg-[#F7F8FA] py-20 text-[#0A0D14] sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-tech-grid-light opacity-70"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Narrative & Animated Stats */}
          <div className="lg:col-span-6">
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#0A0D14]/12 bg-white px-3.5 py-1.5 font-mono text-xs font-medium uppercase tracking-[0.16em] text-[#2563EB] shadow-xs">
                <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                About VeltrixsTech
              </span>

              <h2
                id="about-heading"
                className="mt-5 font-display text-3xl font-extrabold leading-[1.08] tracking-[-0.03em] text-[#0A0D14] sm:text-4xl lg:text-[2.85rem]"
              >
                More Than Marketing. We Create Momentum.
              </h2>

              <p className="mt-6 text-base leading-relaxed text-slate-600 sm:text-lg">
                VeltrixsTech combines strategy, creativity, technology, and data to
                help businesses build stronger brands, reach the right audience,
                and accelerate digital growth.
              </p>

              <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                Instead of treating creative design, web engineering, and paid
                acquisition as separate silos, we architect connected growth
                systems where every touchpoint compounds the next.
              </p>
            </Reveal>

            {/* Animated Statistics Placeholders */}
            <Reveal delay={0.1}>
              <div className="mt-10 grid grid-cols-2 gap-4">
                {STAT_PLACEHOLDERS.map((stat) => (
                  <div
                    key={stat.id}
                    className="rounded-2xl border border-[#E2E6EE] bg-white p-5 shadow-[0_8px_24px_rgba(10,13,20,0.03)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2563EB]/35"
                  >
                    <p className="font-display text-3xl font-extrabold tracking-tight text-[#0A0D14] sm:text-4xl">
                      <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                    </p>
                    <p className="mt-1.5 text-sm font-semibold text-[#0A0D14]">
                      {stat.label}
                    </p>
                    <p className="mt-0.5 font-mono text-[11px] text-slate-500">
                      {stat.note}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.18}>
              <div className="mt-8 flex items-center gap-4">
                <a
                  href="#process"
                  className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#0A0D14] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1e2638]"
                >
                  <span>Explore Our Process</span>
                  <ArrowUpRight className="h-4 w-4 text-[#B6FF33]" aria-hidden="true" />
                </a>
              </div>
            </Reveal>
          </div>

          {/* Right Abstract Creative Visual */}
          <div className="lg:col-span-6">
            <Reveal delay={0.12}>
              <div className="relative rounded-3xl border border-[#E2E6EE] bg-white p-3 shadow-[0_24px_64px_rgba(10,13,20,0.08)] sm:p-4">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#0E121B]">
                  <Image
                    src="/images/about-visual.jpg"
                    alt="Sculptural glass and obsidian geometric monolith representing VeltrixsTech's precision creative and technical momentum"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>

                {/* Floating editorial architecture bar */}
                <div className="mt-3 grid grid-cols-2 gap-3 sm:mt-4">
                  <div className="flex items-center gap-3 rounded-xl border border-[#E2E6EE] bg-[#F7F8FA] px-4 py-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#2563EB] text-white">
                      <Layers3 className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-[#0A0D14]">
                        Brand + Engineering
                      </p>
                      <p className="text-[11px] text-slate-500">
                        Unified execution layer
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 rounded-xl border border-[#E2E6EE] bg-[#F7F8FA] px-4 py-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#0A0D14] text-[#B6FF33]">
                      <Zap className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-[#0A0D14]">
                        AI &amp; Data Telemetry
                      </p>
                      <p className="text-[11px] text-slate-500">
                        Measurable signal loops
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
