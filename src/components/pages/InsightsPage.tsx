"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Clock } from "lucide-react";
import { INSIGHTS } from "@/data/site-data";
import { Reveal } from "../MotionPrimitives";

export function InsightsPage() {
  const [featured, ...rest] = INSIGHTS;
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <>
      {/* Light magazine masthead */}
      <section className="border-b border-white/10 bg-[#F7F8FA] text-[#07090E]">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
          <div className="flex items-end justify-between border-b-2 border-[#07090E] pb-4">
            <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="font-display text-6xl font-extrabold tracking-tighter sm:text-8xl">
              The Journal
            </motion.h1>
            <p className="hidden font-mono text-xs uppercase tracking-widest sm:block">Vol. 26 — Ideas for growth</p>
          </div>

          <Reveal>
            <article className="mt-10 grid gap-8 lg:grid-cols-2">
              <div className="group relative aspect-[4/3] overflow-hidden rounded-3xl">
                <Image src={featured.image} alt={featured.imageAlt} fill priority sizes="(min-width:1024px) 50vw, 100vw" className="object-cover transition duration-[900ms] group-hover:scale-105" />
              </div>
              <div className="flex flex-col justify-center">
                <span className="w-fit rounded-full bg-[#07090E] px-3.5 py-1 font-mono text-xs text-[#B6FF33]">Featured · {featured.category}</span>
                <h2 className="mt-5 font-display text-3xl font-bold leading-tight sm:text-5xl">{featured.title}</h2>
                <p className="mt-4 text-lg text-slate-600">{featured.excerpt}</p>
                <p className="mt-5 flex items-center gap-2 text-sm text-slate-500"><Clock className="h-4 w-4" aria-hidden="true" />{featured.readTime}</p>
              </div>
            </article>
          </Reveal>
        </div>
      </section>

      {/* Article list */}
      <section className="mx-auto max-w-4xl px-5 py-20 sm:px-8">
        <Reveal><h2 className="font-mono text-xs uppercase tracking-[0.3em] text-[#B6FF33]">/ Latest reads</h2></Reveal>
        <div className="mt-8 space-y-5">
          {[featured, ...rest].map((a, i) => {
            const isOpen = openId === a.id;
            return (
              <Reveal key={a.id} delay={i * 0.06}>
                <article className="overflow-hidden rounded-3xl border border-white/10 bg-[#0E121B]">
                  <button type="button" aria-expanded={isOpen} onClick={() => setOpenId(isOpen ? null : a.id)} className="flex w-full items-center gap-5 p-4 text-left sm:p-5">
                    <span className="relative h-24 w-24 shrink-0 overflow-hidden rounded-2xl sm:h-28 sm:w-36">
                      <Image src={a.image} alt={a.imageAlt} fill sizes="144px" className="object-cover" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="font-mono text-xs text-[#B6FF33]">{a.category} · {a.readTime}</span>
                      <span className="mt-1 block font-display text-lg font-semibold leading-snug sm:text-xl">{a.title}</span>
                    </span>
                    <motion.span animate={{ rotate: isOpen ? 180 : 0 }}><ChevronDown className="h-5 w-5 text-slate-400" aria-hidden="true" /></motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} className="overflow-hidden">
                        <div className="space-y-4 border-t border-white/10 px-6 py-6 leading-relaxed text-slate-300">
                          {a.fullBody.map((para, k) => (<p key={k}>{para}</p>))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>
    </>
  );
}
