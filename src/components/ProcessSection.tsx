"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { PROCESS_STEPS } from "@/data/site-data";
import { Reveal } from "./MotionPrimitives";

export function ProcessSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReduced = useReducedMotion();
  const activeStep = PROCESS_STEPS[activeIndex];
  const progressPct = ((activeIndex + 1) / PROCESS_STEPS.length) * 100;

  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="bg-white py-20 text-[#0A0D14] sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <div className="max-w-3xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#2563EB]">
              Our Approach / Growth Process
            </p>
            <h2
              id="process-heading"
              className="mt-3 font-display text-3xl font-extrabold tracking-[-0.03em] text-[#0A0D14] sm:text-4xl lg:text-[2.85rem]"
            >
              From Strategy to Scale. One Connected Growth Journey.
            </h2>
          </div>
        </Reveal>

        {/* Connected Horizontal Progress Track */}
        <div className="mt-12">
          <div
            aria-hidden="true"
            className="relative mb-6 hidden h-1 w-full overflow-hidden rounded-full bg-slate-200 lg:block"
          >
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-[#2563EB] to-[#38BDF8]"
              initial={false}
              animate={{ width: `${progressPct}%` }}
              transition={
                prefersReduced
                  ? { duration: 0 }
                  : { duration: 0.4, ease: [0.22, 1, 0.36, 1] }
              }
            />
          </div>

          <div
            role="tablist"
            aria-label="VeltrixsTech 4-step growth process"
            className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
          >
            {PROCESS_STEPS.map((item, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={item.step}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls={`process-panel-${item.step}`}
                  id={`process-tab-${item.step}`}
                  onClick={() => setActiveIndex(idx)}
                  className={`group flex flex-col justify-between rounded-2xl border p-6 text-left transition-all duration-200 ${
                    isSelected
                      ? "border-[#2563EB] bg-[#0A0D14] text-white shadow-[0_18px_40px_rgba(37,99,235,0.18)]"
                      : "border-[#E2E6EE] bg-[#F7F8FA] text-[#0A0D14] hover:border-slate-300 hover:bg-white"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span
                        className={`font-mono text-sm font-bold ${
                          isSelected ? "text-[#B6FF33]" : "text-[#2563EB]"
                        }`}
                      >
                        {item.step}
                      </span>
                      <span
                        className={`h-2.5 w-2.5 rounded-full transition-transform duration-200 ${
                          isSelected
                            ? "scale-110 bg-[#B6FF33]"
                            : "bg-slate-300 group-hover:bg-[#2563EB]"
                        }`}
                        aria-hidden="true"
                      />
                    </div>

                    <h3 className="mt-4 font-display text-xl font-bold tracking-tight">
                      {item.step} – {item.title}
                    </h3>
                    <p
                      className={`mt-2 text-sm leading-relaxed ${
                        isSelected ? "text-slate-300" : "text-slate-600"
                      }`}
                    >
                      {item.summary}
                    </p>
                  </div>

                  <span
                    className={`mt-5 inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-wider ${
                      isSelected ? "text-[#38BDF8]" : "text-slate-500"
                    }`}
                  >
                    {isSelected ? "Inspecting Stage" : "View Stage"}
                    <ArrowRight className="h-3 w-3" aria-hidden="true" />
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Stage Deep-Dive Panel */}
        <motion.div
          key={activeStep.step}
          id={`process-panel-${activeStep.step}`}
          role="tabpanel"
          aria-labelledby={`process-tab-${activeStep.step}`}
          initial={prefersReduced ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="mt-6 grid gap-8 rounded-3xl border border-[#E2E6EE] bg-[#F7F8FA] p-6 sm:p-8 lg:grid-cols-12 lg:items-center"
        >
          <div className="lg:col-span-7">
            <span className="inline-block rounded-full border border-[#2563EB]/20 bg-[#2563EB]/10 px-3 py-1 font-mono text-xs font-semibold text-[#2563EB]">
              {activeStep.cadence} · {activeStep.step} – {activeStep.title}
            </span>
            <h3 className="mt-4 font-display text-2xl font-bold tracking-tight text-[#0A0D14]">
              {activeStep.summary}
            </h3>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              {activeStep.details}
            </p>
          </div>

          <div className="rounded-2xl border border-[#E2E6EE] bg-white p-5 lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-wider text-slate-500">
              Key Stage Deliverables
            </p>
            <ul className="mt-4 space-y-3">
              {activeStep.outputs.map((output) => (
                <li
                  key={output}
                  className="flex items-center gap-3 text-sm font-semibold text-[#0A0D14]"
                >
                  <CheckCircle2
                    className="h-4 w-4 shrink-0 text-[#2563EB]"
                    aria-hidden="true"
                  />
                  <span>{output}</span>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
