"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { PORTFOLIO_PROJECTS } from "@/data/site-data";

export function WorkPage() {
  const industries = useMemo(
    () => ["All", ...Array.from(new Set(PORTFOLIO_PROJECTS.map((p) => p.industry)))],
    []
  );
  const [active, setActive] = useState("All");
  const list = PORTFOLIO_PROJECTS.filter((p) => active === "All" || p.industry === active);

  return (
    <>
      {/* Giant-type hero */}
      <section className="relative overflow-hidden border-b border-white/10 px-5 pb-16 pt-20 sm:px-8 lg:pt-28">
        <div className="p-aurora-slow absolute -right-24 -top-24 h-[28rem] w-[28rem] rounded-full bg-[#B6FF33]/15 blur-[120px]" />
        <div className="relative mx-auto max-w-7xl">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-[#B6FF33]">/ Selected work</p>
          <h1 className="mt-4 overflow-hidden font-display text-[clamp(3.5rem,13vw,11rem)] font-extrabold uppercase leading-[0.9] tracking-tighter">
            <motion.span initial={{ y: "100%" }} animate={{ y: 0 }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }} className="block">
              Proof,
            </motion.span>
            <motion.span initial={{ y: "100%" }} animate={{ y: 0 }} transition={{ duration: 0.8, delay: 0.12, ease: [0.22, 1, 0.36, 1] }} className="p-shimmer-text block">
              not promises.
            </motion.span>
          </h1>
          <div className="mt-10 flex flex-wrap gap-2" role="group" aria-label="Filter by industry">
            {industries.map((i) => (
              <button
                key={i}
                type="button"
                aria-pressed={active === i}
                onClick={() => setActive(i)}
                className={`rounded-full border px-5 py-2 text-sm font-medium transition ${
                  active === i
                    ? "border-[#B6FF33] bg-[#B6FF33] text-[#07090E]"
                    : "border-white/15 text-slate-300 hover:border-white/40"
                }`}
              >
                {i}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Grid */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <motion.div layout className="grid gap-6 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {list.map((p, idx) => (
              <motion.article
                layout
                key={p.id}
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className={`group relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#0E121B] ${
                  idx % 3 === 0 ? "md:col-span-2" : ""
                }`}
              >
                <div className={`relative overflow-hidden ${idx % 3 === 0 ? "aspect-[21/9]" : "aspect-[4/3]"}`}>
                  <Image
                    src={p.image}
                    alt={p.imageAlt}
                    fill
                    sizes="(min-width:768px) 50vw, 100vw"
                    className="object-cover transition duration-[900ms] group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#07090E] via-[#07090E]/40 to-transparent" />
                  <span className="absolute left-5 top-5 rounded-full bg-black/60 px-3.5 py-1.5 font-mono text-xs backdrop-blur">
                    {p.industry}
                  </span>
                  <div className="absolute right-5 top-5 flex h-12 w-12 -translate-y-2 items-center justify-center rounded-full bg-[#B6FF33] text-[#07090E] opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                    <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
                  </div>
                </div>
                <div className="p-7">
                  <h2 className="font-display text-2xl font-bold">{p.title}</h2>
                  <p className="mt-3 text-slate-400">{p.description}</p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {p.scope.map((s) => (
                      <li key={s} className="rounded-full border border-white/12 px-3 py-1 text-xs text-slate-300">
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        <div className="mt-20 rounded-[2rem] border border-white/10 bg-gradient-to-r from-[#2563EB]/25 via-transparent to-[#B6FF33]/15 p-10 text-center">
          <h2 className="font-display text-3xl font-bold sm:text-5xl">Your brand could be next.</h2>
          <Link href="/contact" className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#B6FF33] px-7 py-3.5 font-semibold text-[#07090E] transition hover:bg-[#c8ff61]">
            Start a project <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
