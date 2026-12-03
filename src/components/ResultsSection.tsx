"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { BarChart2, SlidersHorizontal } from "lucide-react";
import { IMPACT_METRICS } from "@/data/site-data";
import { Reveal } from "./MotionPrimitives";

type FunnelView = "full-funnel" | "organic" | "paid";

const VIEW_TABS: { id: FunnelView; label: string }[] = [
  { id: "full-funnel", label: "Full Funnel" },
  { id: "organic", label: "Organic & SEO" },
  { id: "paid", label: "Paid Performance" },
];

export function ResultsSection() {
  const [view, setView] = useState<FunnelView>("full-funnel");
  const prefersReduced = useReducedMotion();
  const metrics = IMPACT_METRICS[view];

  return (
    <section
      aria-labelledby="results-heading"
      className="border-t border-white/10 bg-[#0B0E16] py-20 text-white sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#38BDF8]">
                <BarChart2 className="h-3.5 w-3.5" aria-hidden="true" />
                Results &amp; Impact Telemetry
              </p>
              <h2
                id="results-heading"
                className="mt-3 font-display text-3xl font-extrabold tracking-[-0.03em] text-white sm:text-4xl lg:text-[2.85rem]"
              >
                Make Every Digital Move Count.
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div
                role="tablist"
                aria-label="Impact dashboard views"
                className="inline-flex rounded-full border border-white/12 bg-[#07090E] p-1"
              >
                {VIEW_TABS.map((tab) => {
                  const selected = view === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setView(tab.id)}
                      className={`min-h-9 rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                        selected
                          ? "bg-[#2563EB] text-white"
                          : "text-slate-300 hover:text-white"
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </Reveal>

        {/* Dashboard Metric Cards with Editable Placeholder Slots */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {metrics.map((metric, idx) => {
            const strokeColor =
              metric.accent === "lime"
                ? "#B6FF33"
                : metric.accent === "cyan"
                ? "#38BDF8"
                : "#3B82F6";

            return (
              <Reveal key={`${view}-${metric.id}`} delay={idx * 0.05}>
                <div className="flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-[#0E121B] p-6 transition-colors hover:border-white/25">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                        {metric.unitLabel}
                      </span>
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{ backgroundColor: strokeColor }}
                        aria-hidden="true"
                      />
                    </div>

                    <p className="mt-4 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                      {metric.placeholderValue}
                    </p>
                    <h3 className="mt-2 font-display text-base font-bold text-slate-100">
                      {metric.label}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                      {metric.context}
                    </p>
                  </div>

                  {/* Mini Animated Bar Visualization */}
                  <div
                    aria-hidden="true"
                    className="mt-6 flex h-14 items-end gap-1.5 rounded-xl border border-white/[0.06] bg-[#07090E]/80 p-2.5"
                  >
                    {metric.sparkline.map((barVal, barIdx) => (
                      <motion.span
                        key={`${view}-${metric.id}-${barIdx}`}
                        initial={prefersReduced ? false : { height: "18%" }}
                        animate={{ height: `${barVal}%` }}
                        transition={{
                          duration: 0.45,
                          delay: barIdx * 0.03,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        style={{
                          backgroundColor:
                            barIdx === metric.sparkline.length - 1
                              ? strokeColor
                              : "rgba(255,255,255,0.16)",
                        }}
                        className="flex-1 rounded-sm"
                      />
                    ))}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Transparent Placeholder Disclaimer Bar */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.02] px-5 py-3.5 text-xs text-slate-400">
          <span className="inline-flex items-center gap-2">
            <SlidersHorizontal className="h-4 w-4 text-[#B6FF33]" aria-hidden="true" />
            Editable reporting template: replace placeholder slots with verified
            client metrics once live campaigns run.
          </span>
          <span className="font-mono text-[11px] text-slate-500">
            REAL-TIME TELEMETRY READY
          </span>
        </div>
      </div>
    </section>
  );
}
