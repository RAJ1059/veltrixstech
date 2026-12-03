"use client";

import React, { useMemo, useSyncExternalStore } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, ArrowUpRight, Home, Mail } from "lucide-react";
import { SUBMISSION_KEY } from "@/lib/form";
import { BrandLogo } from "./BrandLogo";
import { Confetti } from "./Confetti";
import { MagneticButton } from "./MagneticButton";
import { NeuralField } from "./NeuralField";
import { SplitWords } from "./TextEffects";

const NEXT_STEPS = [
  { n: "01", title: "We review your brief", text: "Our strategy team reads what you shared about your goals and focus area." },
  { n: "02", title: "We reach out", text: "Expect a direct response within 1 business day." },
  { n: "03", title: "We map your next move", text: "Together we shape a clear plan to turn attention into measurable results." },
];

const subscribe = () => () => {};
const readStore = () => {
  try {
    return sessionStorage.getItem(SUBMISSION_KEY) ?? "";
  } catch {
    return "";
  }
};

export function ThankYouExperience() {
  const reduced = useReducedMotion();
  const raw = useSyncExternalStore(subscribe, readStore, () => "");
  const { firstName, service } = useMemo(() => {
    try {
      const d = JSON.parse(raw) as { name?: string; service?: string };
      return { firstName: d.name?.split(" ")[0] ?? "", service: d.service ?? "" };
    } catch {
      return { firstName: "", service: "" };
    }
  }, [raw]);

  const ease = [0.22, 1, 0.36, 1] as const;

  return (
    <main className="relative flex min-h-svh flex-col overflow-hidden bg-[#07090E] text-white">
      <Confetti />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-tech-grid-dark [mask-image:radial-gradient(ellipse_70%_60%_at_50%_30%,#000_50%,transparent_100%)]" />
      <NeuralField className="opacity-50" />
      <div aria-hidden="true" className="animate-float-slow pointer-events-none absolute -top-32 left-1/4 h-[28rem] w-[28rem] rounded-full bg-[#2563EB]/25 blur-[130px]" />
      <div aria-hidden="true" className="animate-float-slow pointer-events-none absolute -bottom-24 right-1/5 h-[24rem] w-[24rem] rounded-full bg-[#B6FF33]/12 blur-[120px]" />

      <header className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between px-5 py-5 sm:px-8">
        <Link href="/" aria-label="VeltrixsTech home" className="inline-flex">
          <BrandLogo variant="dark" />
        </Link>
        <Link href="/" className="hidden items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-4 py-2 text-sm text-slate-200 transition-colors hover:bg-white/10 sm:inline-flex">
          <Home className="h-4 w-4" aria-hidden="true" />
          Back to site
        </Link>
      </header>

      <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-1 flex-col items-center justify-center px-5 pb-16 text-center sm:px-8">
        {/* animated success seal */}
        <div className="relative flex h-32 w-32 items-center justify-center" role="img" aria-label="Inquiry sent successfully">
          {!reduced &&
            [0, 1].map((i) => (
              <motion.span
                key={i}
                aria-hidden="true"
                initial={{ scale: 0.6, opacity: 0.7 }}
                animate={{ scale: 2.2, opacity: 0 }}
                transition={{ duration: 2.4, delay: 0.6 + i * 1.1, repeat: Infinity, ease: "easeOut" }}
                className="absolute inset-0 rounded-full border border-[#B6FF33]/60"
              />
            ))}
          <motion.div
            initial={reduced ? false : { scale: 0, rotate: -90 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 180, damping: 14, delay: 0.1 }}
            className="relative flex h-28 w-28 items-center justify-center rounded-full border border-[#B6FF33]/40 bg-[radial-gradient(circle,rgba(182,255,51,0.22),rgba(14,18,27,0.95)_70%)] shadow-[0_0_60px_rgba(182,255,51,0.35)]"
          >
            <svg viewBox="0 0 52 52" className="h-14 w-14" fill="none" stroke="#B6FF33" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
              <motion.circle cx="26" cy="26" r="22" initial={reduced ? false : { pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.9, delay: 0.3, ease: "easeInOut" }} strokeOpacity="0.5" />
              <motion.path d="M15 27 l8 8 l15 -17" initial={reduced ? false : { pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.6, delay: 0.95, ease: "easeOut" }} />
            </svg>
          </motion.div>
        </div>

        <motion.p
          initial={reduced ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5, ease }}
          className="mt-8 font-mono text-xs uppercase tracking-[0.2em] text-[#B6FF33]"
        >
          Inquiry received
        </motion.p>

        <h1 className="mt-4 font-display text-4xl font-extrabold leading-[1.05] tracking-[-0.035em] sm:text-6xl">
          <SplitWords text={firstName ? `Thank you, ${firstName}.` : "Thank you."} delay={0.6} />
          <br />
          <span className="bg-gradient-to-r from-[#B6FF33] via-[#7CEB7B] to-[#38BDF8] bg-clip-text text-transparent">
            <SplitWords text="Let's build something great." delay={1} />
          </span>
        </h1>

        <motion.p
          initial={reduced ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.5, ease }}
          className="mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg"
        >
          {service
            ? `Your inquiry about ${service} has landed with our team.`
            : "Your inquiry has landed with our team."}{" "}
          We&apos;ll be in touch shortly.
        </motion.p>

        {/* what happens next */}
        <ol className="mt-12 grid w-full gap-4 text-left sm:grid-cols-3">
          {NEXT_STEPS.map((s, i) => (
            <motion.li
              key={s.n}
              initial={reduced ? false : { opacity: 0, y: 36, rotateX: -12 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ duration: 0.8, delay: 1.7 + i * 0.14, ease }}
              style={{ transformPerspective: 900 }}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#0E121B]/85 p-5 transition-colors hover:border-[#B6FF33]/40"
            >
              <span className="font-mono text-xs text-[#38BDF8]">{s.n}</span>
              <p className="mt-2 font-display text-lg font-bold">{s.title}</p>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-300">{s.text}</p>
              <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-gradient-to-r from-[#B6FF33] to-[#38BDF8] transition-transform duration-500 group-hover:scale-x-100" />
            </motion.li>
          ))}
        </ol>

        <motion.div
          initial={reduced ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 2.3, ease }}
          className="mt-12 flex flex-wrap items-center justify-center gap-4"
        >
          <MagneticButton
            href="/"
            className="group inline-flex min-h-12 items-center gap-2.5 rounded-full bg-[#B6FF33] px-7 py-3.5 text-sm font-bold text-[#07090E] shadow-[0_0_32px_rgba(182,255,51,0.25)] transition-all duration-200 hover:bg-[#c8ff61] hover:shadow-[0_0_40px_rgba(182,255,51,0.42)] sm:text-base"
          >
            <span>Back to Homepage</span>
            <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
          </MagneticButton>
          <Link href="/#work" className="group inline-flex min-h-12 items-center gap-2 rounded-full border border-white/16 bg-white/[0.03] px-7 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:border-white/30 hover:bg-white/[0.08] sm:text-base">
            <span>Explore Our Work</span>
            <ArrowRight className="h-4 w-4 text-slate-400 transition-transform duration-200 group-hover:translate-x-1 group-hover:text-white" aria-hidden="true" />
          </Link>
        </motion.div>

        <motion.a
          href="mailto:veltrixstech6@gmail.com"
          initial={reduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.7, duration: 0.6 }}
          className="mt-8 inline-flex items-center gap-2 text-sm text-slate-400 transition-colors hover:text-[#B6FF33]"
        >
          <Mail className="h-4 w-4" aria-hidden="true" />
          Need to add something? veltrixstech6@gmail.com
        </motion.a>
      </div>
    </main>
  );
}
