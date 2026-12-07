"use client";

import Image from "next/image";
import Link from "next/link";
import React, { useMemo, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type Variants,
} from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { PORTFOLIO_PROJECTS, type PortfolioProject } from "@/data/site-data";
import { AnimatedCounter, Reveal } from "../MotionPrimitives";
import { FloatingCard, type FloatVariant } from "./FloatingCard";

const VARIANTS: FloatVariant[] = ["lift", "drift", "sway"];

const curtain: Variants = {
  hidden: { clipPath: "inset(0 100% 0 0)" },
  show: { clipPath: "inset(0 0% 0 0)", transition: { duration: 1, ease: [0.76, 0, 0.24, 1] } },
};
const settle: Variants = {
  hidden: { scale: 1.3 },
  show: { scale: 1, transition: { duration: 1.4, ease: [0.22, 1, 0.36, 1] } },
};

/** Auto-scrolling strip of project thumbnails under the hero. */
function ProjectStrip() {
  const items = [...PORTFOLIO_PROJECTS, ...PORTFOLIO_PROJECTS];
  return (
    <div className="overflow-hidden border-b border-white/10 py-6" aria-hidden="true">
      <div className="p-ticker flex gap-5">
        {items.map((p, i) => (
          <div key={i} className="flex shrink-0 items-center gap-4 rounded-full border border-white/10 bg-white/[0.03] py-2 pl-2 pr-6">
            <span className="relative h-14 w-24 overflow-hidden rounded-full">
              <Image src={p.image} alt="" fill sizes="96px" className="object-cover" />
            </span>
            <span className="whitespace-nowrap font-display text-lg font-semibold text-slate-200">
              {p.title.split(" — ")[0]}
            </span>
            <span className="h-2 w-2 rounded-full bg-[#B6FF33]" />
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * Project image: curtain reveal on scroll-in, parallax while scrolling,
 * and a "Visit" bubble that follows the cursor.
 */
function ProjectMedia({ p, wide }: { p: PortfolioProject; wide: boolean }) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 320, damping: 26 });
  const sy = useSpring(my, { stiffness: 320, damping: 26 });
  const [near, setNear] = useState(false);

  const onMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType === "touch") return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set(e.clientX - r.left - 40);
    my.set(e.clientY - r.top - 40);
    setNear(true);
  };

  const body = (
    <>
      <motion.div variants={reduced ? undefined : settle} className="absolute inset-[-7%]">
        <motion.div style={reduced ? undefined : { y }} className="relative h-full w-full">
          <Image
            src={p.image}
            alt={p.imageAlt}
            fill
            sizes="(min-width:768px) 50vw, 100vw"
            className="object-cover transition duration-700 group-hover:scale-[1.04]"
          />
        </motion.div>
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-t from-[#07090E]/60 via-transparent to-transparent" />
      <span className="p-chip absolute left-5 top-5 rounded-full bg-black/60 px-3.5 py-1.5 font-mono text-xs backdrop-blur">
        {p.industry}
      </span>
      {/* cursor-following bubble */}
      <motion.span
        aria-hidden="true"
        style={{ x: sx, y: sy }}
        animate={{ scale: near ? 1 : 0, opacity: near ? 1 : 0 }}
        transition={{ type: "spring", stiffness: 320, damping: 24 }}
        className="pointer-events-none absolute left-0 top-0 z-10 hidden h-20 w-20 flex-col items-center justify-center rounded-full bg-[#B6FF33] text-[11px] font-bold uppercase tracking-wide text-[#07090E] shadow-[0_0_40px_rgba(182,255,51,0.5)] md:flex"
      >
        Visit
        <ArrowUpRight className="h-4 w-4" />
      </motion.span>
    </>
  );

  const cls = `relative block overflow-hidden bg-[#07090E] ${
    wide ? "aspect-[16/10] md:aspect-[21/8]" : "aspect-[16/10]"
  } ${p.url ? "md:cursor-none" : ""}`;

  return (
    <motion.div ref={ref} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.25 }}>
      <motion.div variants={reduced ? undefined : curtain}>
        {p.url ? (
          <a
            href={p.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Visit ${p.title} live site`}
            onPointerMove={onMove}
            onPointerLeave={() => setNear(false)}
            className={cls}
          >
            {body}
          </a>
        ) : (
          <div className={cls}>{body}</div>
        )}
      </motion.div>
    </motion.div>
  );
}

export function WorkPage() {
  const industries = useMemo(
    () => ["All", ...Array.from(new Set(PORTFOLIO_PROJECTS.map((p) => p.industry)))],
    []
  );
  const [active, setActive] = useState("All");
  const list = PORTFOLIO_PROJECTS.filter((p) => active === "All" || p.industry === active);
  const live = PORTFOLIO_PROJECTS.filter((p) => p.url).length;
  const STATS = [
    { v: PORTFOLIO_PROJECTS.length, l: "Projects shown" },
    { v: live, l: "Live sites" },
    { v: industries.length - 1, l: "Industries" },
  ];

  return (
    <>

      {/* Giant-type hero */}
      <section className="relative overflow-hidden border-b border-white/10 px-5 pb-14 pt-20 sm:px-8 lg:pt-28">
        <div className="p-aurora-slow absolute -right-24 -top-24 h-[28rem] w-[28rem] rounded-full bg-[#B6FF33]/15 blur-[120px]" />
        <div className="p-aurora absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-[#38BDF8]/15 blur-[110px]" />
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

          <div className="mt-10 grid max-w-xl grid-cols-3 gap-3">
            {STATS.map((s, i) => (
              <Reveal key={s.l} delay={0.3 + i * 0.1}>
                <div className="rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-4 backdrop-blur">
                  <p className="font-display text-4xl font-extrabold text-white">
                    <AnimatedCounter target={s.v} />
                  </p>
                  <p className="mt-1 text-xs text-slate-400">{s.l}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Filter by industry">
            {industries.map((i) => (
              <button
                key={i}
                type="button"
                aria-pressed={active === i}
                onClick={() => setActive(i)}
                className={`rounded-full border px-5 py-2 text-sm font-medium transition ${
                  active === i
                    ? "border-[#B6FF33] bg-[#B6FF33] text-[#07090E] shadow-[0_0_24px_rgba(182,255,51,0.35)]"
                    : "border-white/15 text-slate-300 hover:border-white/40"
                }`}
              >
                {i}
              </button>
            ))}
          </div>
        </div>
      </section>

      <ProjectStrip />

      {/* Grid */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <motion.div layout className="grid gap-6 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {list.map((p, idx) => {
              const lastOdd = idx === list.length - 1 && list.length % 2 === 1;
              return (
                <motion.div
                  layout
                  key={p.id}
                  initial={{ opacity: 0, y: 60, scale: 0.94 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.15 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  transition={{ duration: 0.7, delay: (idx % 2) * 0.12, ease: [0.22, 1, 0.36, 1] }}
                  className={lastOdd ? "md:col-span-2" : ""}
                >
                  <FloatingCard variant={VARIANTS[idx % 3]} delay={-(idx * 1.7)}>
                    <article className="p-glow-border group relative h-full overflow-hidden rounded-[2rem] border border-white/10 bg-[#0E121B] shadow-[0_30px_60px_-30px_rgba(0,0,0,0.8)] transition-colors duration-300">
                      <ProjectMedia p={p} wide={lastOdd} />
                      <div className="relative p-7">
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute right-6 top-3 select-none font-display text-7xl font-extrabold text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.16)] transition-all duration-500 group-hover:[-webkit-text-stroke:1px_rgba(182,255,51,0.6)]"
                        >
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <h2 className="relative max-w-[85%] font-display text-2xl font-bold">{p.title}</h2>
                        <p className="mt-3 text-slate-400">{p.description}</p>
                        {p.url && (
                          <a
                            href={p.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group/link mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#B6FF33]"
                          >
                            <span className="bg-gradient-to-r from-[#B6FF33] to-[#B6FF33] bg-[length:0%_2px] bg-bottom bg-no-repeat transition-[background-size] duration-300 group-hover/link:bg-[length:100%_2px]">
                              Visit live site
                            </span>
                            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" aria-hidden="true" />
                          </a>
                        )}
                        <ul className="mt-5 flex flex-wrap gap-2">
                          {p.scope.map((s, k) => (
                            <li
                              key={s}
                              className="p-chip rounded-full border border-white/12 px-3 py-1 text-xs text-slate-300"
                              style={{ animationDelay: `${-(k * 0.7 + idx * 0.3)}s` }}
                            >
                              {s}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </article>
                  </FloatingCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        <Reveal>
          <div className="relative mt-20 overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-r from-[#2563EB]/25 via-transparent to-[#B6FF33]/15 p-10 text-center">
            <div className="p-spin-slow pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full border border-dashed border-[#B6FF33]/40" />
            <h2 className="relative font-display text-3xl font-bold sm:text-5xl">Your brand could be next.</h2>
            <Link href="/contact" className="relative mt-8 inline-flex items-center gap-2 rounded-full bg-[#B6FF33] px-7 py-3.5 font-semibold text-[#07090E] transition hover:bg-[#c8ff61]">
              Start a project <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
