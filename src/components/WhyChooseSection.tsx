"use client";

import React from "react";
import {
  BarChart3,
  Compass,
  Eye,
  Gauge,
  RefreshCw,
  Sparkles,
} from "lucide-react";
import { WHY_CHOOSE_ITEMS } from "@/data/site-data";
import { Reveal } from "./MotionPrimitives";

const ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  strategy: Compass,
  creative: Sparkles,
  data: BarChart3,
  performance: Gauge,
  transparent: Eye,
  optimization: RefreshCw,
};

export function WhyChooseSection() {
  return (
    <section
      aria-labelledby="why-heading"
      className="border-t border-[#E2E6EE] bg-[#F7F8FA] py-20 text-[#0A0D14] sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Sticky Editorial Header */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <Reveal>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#2563EB]">
                Why VeltrixsTech
              </p>
              <h2
                id="why-heading"
                className="mt-3 font-display text-3xl font-extrabold leading-[1.08] tracking-[-0.03em] text-[#0A0D14] sm:text-4xl lg:text-[2.65rem]"
              >
                Different Thinking. Smarter Execution. Better Growth.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-slate-600">
                Built like a modern technology partner—combining sharp brand
                taste with performance accountability.
              </p>

              <div className="mt-8 rounded-2xl border border-[#0A0D14]/10 bg-[#0A0D14] p-6 text-white">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#B6FF33]">
                  Operating Principle
                </p>
                <p className="mt-2 font-display text-lg font-bold leading-snug">
                  High-contrast creative paired with disciplined conversion
                  engineering.
                </p>
              </div>
            </Reveal>
          </div>

          {/* Right Minimal Grid of 6 Pillars */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            {WHY_CHOOSE_ITEMS.map((item, idx) => {
              const Icon = ICONS[item.id] ?? Compass;
              return (
                <Reveal key={item.id} delay={idx * 0.05}>
                  <div className="group flex h-full flex-col justify-between rounded-2xl border border-[#E2E6EE] bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2563EB]/40 hover:shadow-[0_14px_36px_rgba(10,13,20,0.06)]">
                    <div>
                      <div className="flex items-center justify-between">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F7F8FA] text-[#2563EB] transition-colors group-hover:bg-[#2563EB] group-hover:text-white">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </div>
                        <span className="font-mono text-xs font-medium text-slate-400">
                          {item.code}
                        </span>
                      </div>
                      <h3 className="mt-5 font-display text-lg font-bold tracking-tight text-[#0A0D14]">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">
                        {item.subtitle}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
