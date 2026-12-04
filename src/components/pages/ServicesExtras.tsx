"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Check, Plus } from "lucide-react";
import { AnimatedCounter, Reveal } from "../MotionPrimitives";

/* ------------------------------------------------------------------ */
/* 1. Growth loop: Generate → Engage → Convert (tabbed, with mock UI)  */
/* ------------------------------------------------------------------ */

const STAGES = [
  {
    id: "generate",
    n: "01",
    tab: "Generate",
    title: "Generate demand worth pursuing",
    body: "Search, social and paid channels feed one pipeline, so budget flows to what actually brings buyers.",
    metric: "25%",
    metricLabel: "lower cost per lead",
  },
  {
    id: "engage",
    n: "02",
    tab: "Engage",
    title: "Know the buyer before sales calls",
    body: "Every reply, click and call is scored against one rubric, so your team talks to the right people first.",
    metric: "4×",
    metricLabel: "lead engagement",
  },
  {
    id: "convert",
    n: "03",
    tab: "Convert",
    title: "Nurture until sales should step in",
    body: "Automated follow-up keeps leads warm across channels, then hands over at exactly the right moment.",
    metric: "28%",
    metricLabel: "of qualified leads book a call",
  },
] as const;

const CHANNELS = [
  { n: "Search", v: 78 },
  { n: "Meta Ads", v: 64 },
  { n: "LinkedIn", v: 41 },
  { n: "WhatsApp", v: 33 },
  { n: "Email", v: 22 },
];

const SIGNALS = [
  { c: "Chat", t: "Asked about pricing", s: "2 min ago", hot: true },
  { c: "Email", t: "Opened proposal ×3", s: "14 min ago", hot: true },
  { c: "Web", t: "Viewed case studies", s: "1 hr ago", hot: false },
];

const TIMELINE = [
  "WhatsApp nurture · 14 messages",
  "Voice follow-up booked",
  "Proposal opened and shared",
  "Discovery call completed",
  "Deal closed",
];

function StagePanel({ id }: { id: (typeof STAGES)[number]["id"] }) {
  if (id === "generate") {
    return (
      <div className="space-y-3">
        <p className="font-mono text-xs uppercase tracking-widest text-slate-500">Live channels · leads this week</p>
        {CHANNELS.map((c, i) => (
          <div key={c.n} className="flex items-center gap-3">
            <span className="w-20 text-sm text-slate-300">{c.n}</span>
            <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-white/10">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${c.v}%` }}
                transition={{ duration: 0.9, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="h-full rounded-full bg-gradient-to-r from-[#2563EB] to-[#B6FF33]"
              />
            </div>
            <span className="w-8 text-right font-mono text-xs text-slate-400">{c.v}</span>
          </div>
        ))}
      </div>
    );
  }
  if (id === "engage") {
    return (
      <div className="space-y-3">
        <p className="font-mono text-xs uppercase tracking-widest text-slate-500">Intent signals</p>
        {SIGNALS.map((s, i) => (
          <motion.div
            key={s.t}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            className="flex items-center gap-3 rounded-xl border border-white/10 bg-black/30 px-4 py-3"
          >
            <span className="rounded-md bg-white/10 px-2 py-0.5 font-mono text-[10px] uppercase text-[#38BDF8]">{s.c}</span>
            <span className="flex-1 text-sm">{s.t}</span>
            <span className="text-xs text-slate-500">{s.s}</span>
            {s.hot && <span className="rounded-full bg-[#B6FF33]/15 px-2 py-0.5 text-[10px] font-semibold text-[#B6FF33]">HOT</span>}
          </motion.div>
        ))}
        <div className="flex items-center justify-between rounded-xl border border-[#B6FF33]/30 bg-[#B6FF33]/5 px-4 py-3">
          <span className="text-sm text-slate-300">Lead score</span>
          <span className="font-display text-2xl font-bold text-[#B6FF33]">
            <AnimatedCounter target={86} suffix=" / 100" />
          </span>
        </div>
      </div>
    );
  }
  return (
    <div>
      <p className="mb-4 font-mono text-xs uppercase tracking-widest text-slate-500">Buyer journey</p>
      <ol className="relative space-y-4 border-l border-white/15 pl-6">
        {TIMELINE.map((t, i) => (
          <motion.li
            key={t}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="relative text-sm text-slate-200"
          >
            <span className="absolute -left-[31px] top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#B6FF33] text-[#07090E]">
              <Check className="h-2.5 w-2.5" aria-hidden="true" />
            </span>
            {t}
          </motion.li>
        ))}
      </ol>
    </div>
  );
}

export function GrowthLoopSection() {
  const [i, setI] = useState(0);
  const s = STAGES[i];
  return (
    <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
      <Reveal>
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-[#B6FF33]">/ The VeltrixTech growth loop</p>
        <h2 className="mt-3 max-w-3xl font-display text-4xl font-bold sm:text-6xl">
          One funnel. Every result makes the next move smarter.
        </h2>
      </Reveal>

      <div className="mt-10 grid grid-cols-3 gap-2 rounded-2xl border border-white/10 bg-white/[0.03] p-1.5" role="tablist" aria-label="Growth loop stages">
        {STAGES.map((st, k) => (
          <button
            key={st.id}
            type="button"
            role="tab"
            aria-selected={i === k}
            onClick={() => setI(k)}
            className={`rounded-xl px-3 py-3 text-sm font-semibold transition sm:text-base ${
              i === k ? "bg-[#B6FF33] text-[#07090E]" : "text-slate-300 hover:bg-white/[0.06]"
            }`}
          >
            <span className="mr-2 font-mono text-xs opacity-60">{st.n}</span>
            {st.tab}
          </button>
        ))}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2" role="tabpanel">
        <AnimatePresence mode="wait">
          <motion.div
            key={s.id + "-text"}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.3 }}
            className="flex flex-col justify-between rounded-3xl border border-white/10 bg-gradient-to-br from-[#2563EB]/20 to-[#0A0D14] p-8"
          >
            <div>
              <h3 className="font-display text-3xl font-bold">{s.title}</h3>
              <p className="mt-4 text-lg leading-relaxed text-slate-300">{s.body}</p>
            </div>
            <div className="mt-8 flex items-end justify-between gap-4">
              <div>
                <p className="bg-gradient-to-r from-[#B6FF33] to-[#38BDF8] bg-clip-text font-display text-6xl font-extrabold text-transparent">
                  {s.metric}
                </p>
                <p className="mt-1 font-mono text-xs text-slate-400">{s.metricLabel}</p>
              </div>
              <Link href="/contact" className="inline-flex items-center gap-2 text-sm font-semibold text-[#B6FF33] hover:underline">
                Explore more <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="rounded-3xl border border-white/10 bg-[#0A0D14] p-6 sm:p-8">
          <div className="mb-5 flex gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          </div>
          <AnimatePresence mode="wait">
            <motion.div key={s.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
              <StagePanel id={s.id} />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 2. Works with your stack: two opposing marquee rows                 */
/* ------------------------------------------------------------------ */

const STACK_A = ["Google Ads", "Meta", "LinkedIn", "YouTube", "TikTok", "Search Console", "Analytics", "Semrush"];
const STACK_B = ["HubSpot", "Salesforce", "Zoho", "Slack", "Notion", "WhatsApp Business", "Zapier", "Shopify"];

function Row({ items, reverse }: { items: string[]; reverse?: boolean }) {
  const row = [...items, ...items];
  return (
    <div className="overflow-hidden" aria-hidden="true">
      <div className={`${reverse ? "p-ticker-rev" : "p-ticker"} flex gap-3`}>
        {row.map((n, k) => (
          <span key={k} className="whitespace-nowrap rounded-full border border-white/10 bg-white/[0.04] px-6 py-3 font-display text-lg font-semibold text-slate-200">
            {n}
          </span>
        ))}
      </div>
    </div>
  );
}

export function StackSection() {
  return (
    <section className="border-y border-white/10 py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <h2 className="font-display text-4xl font-bold sm:text-5xl">Works with the stack you already use.</h2>
          <p className="mt-3 text-slate-400">50+ integrations live · anything else, in a week.</p>
        </Reveal>
      </div>
      <div className="mt-10 space-y-3">
        <Row items={STACK_A} />
        <Row items={STACK_B} reverse />
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 3. Impact stats                                                     */
/* ------------------------------------------------------------------ */

const IMPACT = [
  { v: 20, s: "%", l: "Lower acquisition cost" },
  { v: 99, s: "%", l: "Of interactions tracked end to end" },
  { v: 25, s: "k+", l: "Leads handled by automation" },
  { v: 15, s: "%", l: "Shorter sales cycle" },
  { v: 120, s: "+", l: "Brands served" },
  { v: 50, s: "M+", l: "Revenue influenced" },
];

export function ImpactSection() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
      <Reveal>
        <h2 className="max-w-2xl font-display text-4xl font-bold sm:text-5xl">See what actually creates buyers.</h2>
        <p className="mt-2 text-xs italic text-slate-500">Demo figures. Replace with verified client results.</p>
      </Reveal>
      <div className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 lg:grid-cols-3">
        {IMPACT.map((m) => (
          <div key={m.l} className="bg-[#0A0D14] p-7 sm:p-9">
            <p className="font-display text-5xl font-extrabold sm:text-6xl">
              <AnimatedCounter target={m.v} suffix={m.s} />
            </p>
            <p className="mt-3 text-sm text-slate-400">{m.l}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 4. FAQ                                                              */
/* ------------------------------------------------------------------ */

const FAQ = [
  { q: "What problem do these services solve?", a: "They connect the work that usually sits in separate teams — brand, search, ads, web and automation — into one measurable funnel." },
  { q: "Do I have to buy everything?", a: "No. Most clients start with the one offer that fixes their worst number, then add more as results come in." },
  { q: "How fast will we see results?", a: "Paid and automation changes can show movement within weeks; search and content compound over 60–90 days. Results vary by baseline." },
  { q: "Will we be locked in?", a: "No. Your data, accounts and assets stay yours, and you can pause or change scope any month." },
];

export function ServicesFaq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="mx-auto max-w-3xl px-5 py-20 sm:px-8">
      <Reveal>
        <h2 className="font-display text-4xl font-bold">Still got questions?</h2>
      </Reveal>
      <div className="mt-8 divide-y divide-white/10 border-y border-white/10">
        {FAQ.map((f, k) => {
          const on = open === k;
          return (
            <div key={f.q}>
              <button
                type="button"
                aria-expanded={on}
                onClick={() => setOpen(on ? null : k)}
                className="flex w-full items-center justify-between gap-4 py-5 text-left font-display text-lg font-semibold"
              >
                {f.q}
                <motion.span animate={{ rotate: on ? 45 : 0 }}>
                  <Plus className="h-5 w-5 text-[#B6FF33]" aria-hidden="true" />
                </motion.span>
              </button>
              <AnimatePresence initial={false}>
                {on && (
                  <motion.p
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden pb-5 text-slate-400"
                  >
                    {f.a}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
}
