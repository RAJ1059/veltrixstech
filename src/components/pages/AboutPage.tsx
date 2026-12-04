"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowUpRight, Compass, Gem, Rocket, Users } from "lucide-react";
import { AnimatedCounter, Reveal } from "../MotionPrimitives";
import { Ticker } from "./Ticker";

const STATS = [
  { v: 120, s: "+", l: "Brands launched" },
  { v: 8, s: " yrs", l: "Of compounding growth" },
  { v: 340, s: "%", l: "Avg. pipeline uplift" },
  { v: 24, s: "/7", l: "Dedicated squads" },
];
const TIMELINE = [
  { y: "2018", t: "The spark", d: "Two strategists and a developer start VeltrixTech from a shared desk with one rule: no vanity metrics." },
  { y: "2020", t: "Going full-funnel", d: "Brand, web, SEO and paid media merge into one connected growth system." },
  { y: "2023", t: "AI-native workflows", d: "Automation and predictive analytics cut testing cycles from weeks to days." },
  { y: "2026", t: "Global studio", d: "A distributed team serving ambitious brands across four continents." },
];
const VALUES = [
  { i: Compass, t: "Strategy first", d: "Every pixel and dollar answers to a commercial thesis." },
  { i: Gem, t: "Craft obsessed", d: "Premium design and engineering, never templates." },
  { i: Rocket, t: "Velocity", d: "Ship, measure, learn, repeat — weekly." },
  { i: Users, t: "True partnership", d: "We sit inside your team, not across the table." },
];
const TEAM = [
  { n: "Aarav Mehta", r: "Founder & Strategy", img: "/images/avatar-1.jpg" },
  { n: "Sara Lindqvist", r: "Creative Director", img: "/images/avatar-2.jpg" },
  { n: "Rohan Iyer", r: "Head of Engineering", img: "/images/avatar-3.jpg" },
];

export function AboutPage() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <>
      {/* Editorial hero */}
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="p-aurora absolute -left-32 top-0 h-96 w-96 rounded-full bg-[#2563EB]/25 blur-[110px]" />
        <div className="relative mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 lg:grid-cols-12 lg:py-28">
          <div className="lg:col-span-7">
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="font-mono text-xs uppercase tracking-[0.3em] text-[#B6FF33]">
              / About VeltrixTech
            </motion.p>
            <h1 className="mt-6 font-display text-5xl font-extrabold leading-[1.02] tracking-tight sm:text-7xl">
              {["We", "engineer", "growth", "for", "brands", "that"].map((w, i) => (
                <motion.span key={i} className="mr-4 inline-block" initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 * i, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}>
                  {w}
                </motion.span>
              ))}
              <span className="p-shimmer-text">refuse to blend in.</span>
            </h1>
            <Reveal delay={0.4}>
              <p className="mt-8 max-w-xl text-lg leading-relaxed text-slate-300">
                VeltrixTech is a digital marketing and technology studio uniting brand craft, modern web engineering, performance media and AI workflows under one roof.
              </p>
            </Reveal>
          </div>
          <div ref={ref} className="relative lg:col-span-5">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-white/10">
              <motion.div style={{ y: imgY }} className="absolute inset-[-10%]">
                <Image src="/images/about-visual.jpg" alt="VeltrixTech studio visual" fill sizes="(min-width:1024px) 40vw, 100vw" className="object-cover" priority />
              </motion.div>
            </div>
            <div className="p-bob absolute -bottom-6 -left-6 rounded-2xl border border-white/10 bg-[#0E121B]/90 p-5 backdrop-blur">
              <p className="font-display text-3xl font-bold text-[#B6FF33]">Since 2018</p>
              <p className="text-xs text-slate-400">Building what&apos;s next</p>
            </div>
          </div>
        </div>
      </section>

      <Ticker words={["Strategy", "Design", "Engineering", "Media", "AI"]} />

      {/* Stats */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 lg:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.l} className="bg-[#0A0D14] p-8">
              <p className="font-display text-5xl font-extrabold text-white"><AnimatedCounter target={s.v} suffix={s.s} /></p>
              <p className="mt-2 text-sm text-slate-400">{s.l}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Timeline */}
      <section className="border-y border-white/10 bg-[#0A0D14] py-20">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <Reveal><h2 className="font-display text-4xl font-bold sm:text-5xl">Our story</h2></Reveal>
          <ol className="relative mt-12 border-l border-white/15 pl-8">
            {TIMELINE.map((t, i) => (
              <li key={t.y} className="relative pb-12 last:pb-0">
                <span className="absolute -left-[41px] top-1.5 h-4 w-4 rounded-full border-2 border-[#B6FF33] bg-[#07090E]" />
                <Reveal delay={i * 0.08}>
                  <span className="font-mono text-sm text-[#B6FF33]">{t.y}</span>
                  <h3 className="mt-1 font-display text-2xl font-semibold">{t.t}</h3>
                  <p className="mt-2 max-w-xl text-slate-400">{t.d}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Values */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <Reveal><h2 className="font-display text-4xl font-bold sm:text-5xl">What we stand for</h2></Reveal>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {VALUES.map((v, i) => (
            <Reveal key={v.t} delay={i * 0.07}>
              <motion.div whileHover={{ y: -8 }} className="h-full rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.06] to-transparent p-7">
                <v.i className="h-7 w-7 text-[#B6FF33]" aria-hidden="true" />
                <h3 className="mt-5 font-display text-xl font-semibold">{v.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{v.d}</p>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Team */}
      <section className="border-t border-white/10 py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal><h2 className="font-display text-4xl font-bold sm:text-5xl">The people</h2></Reveal>
          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            {TEAM.map((m, i) => (
              <Reveal key={m.n} delay={i * 0.1}>
                <div className="group relative aspect-[3/4] overflow-hidden rounded-3xl border border-white/10">
                  <Image src={m.img} alt={m.n} fill sizes="(min-width:640px) 33vw, 100vw" className="object-cover grayscale transition duration-700 group-hover:scale-105 group-hover:grayscale-0" />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 to-transparent p-6">
                    <p className="font-display text-xl font-semibold">{m.n}</p>
                    <p className="text-sm text-[#B6FF33]">{m.r}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal>
            <Link href="/contact" className="mt-14 inline-flex items-center gap-2 rounded-full bg-[#B6FF33] px-7 py-3.5 font-semibold text-[#07090E] transition hover:bg-[#c8ff61]">
              Work with us <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
