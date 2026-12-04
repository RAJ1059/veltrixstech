"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, Plus } from "lucide-react";
import { PROCESS_STEPS, SERVICES } from "@/data/site-data";
import { Reveal } from "../MotionPrimitives";
import { Ticker } from "./Ticker";

const ACCENT = {
  cobalt: "from-[#2563EB]/35",
  lime: "from-[#B6FF33]/25",
  cyan: "from-[#38BDF8]/30",
} as const;

export function ServicesPage() {
  const [open, setOpen] = useState<string>(SERVICES[0].id);

  return (
    <>
      {/* Centered hero with orbit */}
      <section className="relative overflow-hidden border-b border-white/10 px-5 py-24 text-center sm:px-8 lg:py-32">
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[560px] w-[560px] -translate-x-1/2 -translate-y-1/2">
          <div className="p-spin-slow absolute inset-0 rounded-full border border-dashed border-white/15">
            <span className="absolute -top-2 left-1/2 h-4 w-4 rounded-full bg-[#B6FF33] shadow-[0_0_24px_#B6FF33]" />
          </div>
          <div className="p-spin-rev absolute inset-16 rounded-full border border-white/10">
            <span className="absolute -bottom-2 left-1/2 h-3 w-3 rounded-full bg-[#38BDF8] shadow-[0_0_20px_#38BDF8]" />
          </div>
        </div>
        <div className="relative mx-auto max-w-3xl">
          <motion.span initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} className="inline-block rounded-full border border-[#B6FF33]/40 bg-[#B6FF33]/10 px-4 py-1.5 font-mono text-xs uppercase tracking-widest text-[#B6FF33]">
            Services
          </motion.span>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.7 }} className="mt-6 font-display text-5xl font-extrabold leading-tight tracking-tight sm:text-7xl">
            One team. <span className="p-shimmer-text">Every growth lever.</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="mx-auto mt-6 max-w-xl text-lg text-slate-300">
            From first impression to repeat revenue, we design, build and optimise the full journey.
          </motion.p>
        </div>
      </section>

      <Ticker words={["SEO", "Paid Media", "Social", "Web", "Branding", "Automation"]} />

      {/* Accordion */}
      <section className="mx-auto max-w-5xl px-5 py-20 sm:px-8">
        <div className="divide-y divide-white/10 border-y border-white/10">
          {SERVICES.map((s) => {
            const isOpen = open === s.id;
            return (
              <div key={s.id}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpen(isOpen ? "" : s.id)}
                  className="flex w-full items-center gap-5 py-7 text-left"
                >
                  <span className="font-mono text-sm text-slate-500">{s.number}</span>
                  <span className={`flex-1 font-display text-2xl font-bold transition-colors sm:text-4xl ${isOpen ? "text-white" : "text-slate-400 hover:text-white"}`}>{s.title}</span>
                  <motion.span animate={{ rotate: isOpen ? 45 : 0 }} className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/15">
                    <Plus className="h-5 w-5" aria-hidden="true" />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }} className="overflow-hidden">
                      <div className={`mb-7 grid gap-6 rounded-3xl bg-gradient-to-br ${ACCENT[s.accent]} to-transparent p-7 sm:grid-cols-2`}>
                        <div>
                          <p className="font-mono text-xs tracking-widest text-[#B6FF33]">{s.metricTag}</p>
                          <p className="mt-3 text-lg text-slate-200">{s.description}</p>
                          <Link href="/contact" className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-[#07090E] hover:bg-[#B6FF33]">
                            Start a project <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                          </Link>
                        </div>
                        <ul className="space-y-3">
                          {s.deliverables.map((d, i) => (
                            <motion.li key={d} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 + i * 0.08 }} className="flex items-center gap-3 rounded-xl bg-black/30 px-4 py-3">
                              <Check className="h-4 w-4 text-[#B6FF33]" aria-hidden="true" /> {d}
                            </motion.li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </section>

      {/* Process */}
      <section className="border-t border-white/10 bg-[#0A0D14] py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal><h2 className="font-display text-4xl font-bold sm:text-5xl">How we work</h2></Reveal>
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.slice(0, 4).map((p, i) => (
              <Reveal key={p.step} delay={i * 0.08}>
                <motion.div whileHover={{ y: -6 }} className="h-full rounded-3xl border border-white/10 bg-[#0E121B] p-7 transition-colors hover:border-[#B6FF33]/50">
                  <span className="font-display text-5xl font-extrabold text-white/10">{p.step}</span>
                  <h3 className="mt-3 font-display text-xl font-semibold">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">{p.summary}</p>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
