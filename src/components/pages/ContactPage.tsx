"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Mail, MapPin, Phone, Plus } from "lucide-react";
import { SERVICES } from "@/data/site-data";
import { ContactCtaSection } from "../ContactCtaSection";
import { Reveal } from "../MotionPrimitives";

const FAQ = [
  { q: "How quickly can we start?", a: "Most projects kick off within two weeks of a discovery call." },
  { q: "Do you work with early-stage startups?", a: "Yes — we tailor sprints and budgets to your stage and goals." },
  { q: "What does a typical engagement look like?", a: "A discovery sprint, a strategy roadmap, then monthly execution with weekly reporting." },
  { q: "Can we hire you for a single service?", a: "Absolutely. Many clients begin with SEO, web or paid media and expand." },
];

export function ContactPage() {
  const [service, setService] = useState<string>(SERVICES[0].title);
  const [faq, setFaq] = useState<number | null>(0);

  return (
    <>
      {/* Pulse hero */}
      <section className="relative overflow-hidden border-b border-white/10 px-5 py-24 sm:px-8 lg:py-32">
        <div className="absolute right-[12%] top-1/2 hidden -translate-y-1/2 lg:block">
          <span className="p-pulse-ring absolute inset-0 rounded-full border border-[#B6FF33]" />
          <span className="p-pulse-ring absolute inset-0 rounded-full border border-[#B6FF33] [animation-delay:1.2s]" />
          <span className="relative block h-24 w-24 rounded-full bg-[#B6FF33] shadow-[0_0_80px_#B6FF33]" />
        </div>
        <div className="p-aurora absolute -left-20 bottom-0 h-80 w-80 rounded-full bg-[#38BDF8]/20 blur-[110px]" />
        <div className="relative mx-auto max-w-7xl">
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="font-mono text-xs uppercase tracking-[0.3em] text-[#B6FF33]">/ Contact</motion.p>
          <motion.h1 initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="mt-5 max-w-3xl font-display text-5xl font-extrabold leading-[1.02] tracking-tight sm:text-7xl">
            Let&apos;s build something <span className="p-shimmer-text">remarkable.</span>
          </motion.h1>
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {[
              { i: Mail, t: "hello@veltrixtech.com", h: "mailto:hello@veltrixtech.com" },
              { i: Phone, t: "+91 95169 81528", h: "tel:+919516981528" },
              { i: MapPin, t: "Remote-first, global", h: undefined },
            ].map((c, k) => (
              <Reveal key={c.t} delay={k * 0.08}>
                {c.h ? (
                  <a href={c.h} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-5 py-4 transition hover:border-[#B6FF33]/50"><c.i className="h-5 w-5 text-[#B6FF33]" aria-hidden="true" />{c.t}</a>
                ) : (
                  <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-5 py-4"><c.i className="h-5 w-5 text-[#B6FF33]" aria-hidden="true" />{c.t}</div>
                )}
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ContactCtaSection selectedService={service} onServiceChange={setService} />

      {/* FAQ */}
      <section className="mx-auto max-w-3xl px-5 py-20 sm:px-8">
        <Reveal><h2 className="font-display text-4xl font-bold">Questions, answered</h2></Reveal>
        <div className="mt-8 divide-y divide-white/10 border-y border-white/10">
          {FAQ.map((f, i) => {
            const isOpen = faq === i;
            return (
              <div key={f.q}>
                <button type="button" aria-expanded={isOpen} onClick={() => setFaq(isOpen ? null : i)} className="flex w-full items-center justify-between gap-4 py-5 text-left font-display text-lg font-semibold">
                  {f.q}
                  <motion.span animate={{ rotate: isOpen ? 45 : 0 }}><Plus className="h-5 w-5 text-[#B6FF33]" aria-hidden="true" /></motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.p initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden pb-5 text-slate-400">
                      {f.a}
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}
