"use client";

import Link from "next/link";
import React, { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowDown, ArrowUpRight, Eye, RefreshCcw, ShieldCheck, Unplug } from "lucide-react";
import { AnimatedCounter, Reveal } from "../MotionPrimitives";
import { Ticker } from "./Ticker";
import { GrowthLoopSection, ImpactSection, ServicesFaq, StackSection } from "./ServicesExtras";

type Cat = "Strategy & Brand" | "SEO & Content" | "Social & Community" | "Paid Media" | "Web & Product" | "AI Automation" | "Analytics & Ops";

interface Offer {
  code: string;
  name: string;
  desc: string;
  outcome: string;
  cat: Cat;
}

const CATS: Cat[] = ["Strategy & Brand", "SEO & Content", "Social & Community", "Paid Media", "Web & Product", "AI Automation", "Analytics & Ops"];

const OFFERS: Offer[] = [
  { code: "PS", name: "Positioning Sprint", desc: "A two-week sprint that sharpens who you are for and why you win.", outcome: "Message clarity up 2–3×", cat: "Strategy & Brand" },
  { code: "BS", name: "Brand System", desc: "Identity, tone and a design kit built to be tested at speed.", outcome: "Creative output 40% faster", cat: "Strategy & Brand" },
  { code: "GM", name: "Go-To-Market Map", desc: "Channels, offers and a 90-day plan tied to revenue targets.", outcome: "Launch time cut by 30%", cat: "Strategy & Brand" },
  { code: "TA", name: "Technical Audit", desc: "Crawl, index and speed issues found and ranked by impact.", outcome: "Organic traffic up 35–80%", cat: "SEO & Content" },
  { code: "IM", name: "Intent Mapper", desc: "Keyword and topic architecture built around buyer intent.", outcome: "High-intent visits up 2×", cat: "SEO & Content" },
  { code: "AC", name: "Authority Content", desc: "Expert-led articles and pages that earn links and rankings.", outcome: "Top-10 rankings in 90 days", cat: "SEO & Content" },
  { code: "LB", name: "Link Builder", desc: "Digital PR and partnerships that raise domain authority.", outcome: "Referring domains up 60%", cat: "SEO & Content" },
  { code: "ES", name: "Editorial System", desc: "A repeatable content calendar across every social channel.", outcome: "Engagement up 3×", cat: "Social & Community" },
  { code: "CP", name: "Creator Partnerships", desc: "Vetted creators matched to your audience and budget.", outcome: "CPM down 45%", cat: "Social & Community" },
  { code: "CL", name: "Community Loop", desc: "Always-on moderation, replies and member programs.", outcome: "Repeat engagement up 50%", cat: "Social & Community" },
  { code: "SC", name: "Search Campaigns", desc: "Structured Google and Bing accounts built to scale profitably.", outcome: "Cost per lead down 30–50%", cat: "Paid Media" },
  { code: "PM", name: "Paid Social Studio", desc: "Weekly creative testing across Meta, LinkedIn and TikTok.", outcome: "ROAS up 1.8×", cat: "Paid Media" },
  { code: "RT", name: "Retargeting Engine", desc: "Sequenced follow-up that brings visitors back to convert.", outcome: "Conversion rate up 25%", cat: "Paid Media" },
  { code: "WD", name: "Website Design", desc: "Premium, conversion-led sites built on modern frameworks.", outcome: "Sub-second load times", cat: "Web & Product" },
  { code: "LP", name: "Landing Lab", desc: "Rapid landing pages with built-in A/B testing.", outcome: "Conversion up 20–40%", cat: "Web & Product" },
  { code: "CR", name: "CRO Sprint", desc: "Research-backed fixes for your worst-performing funnel steps.", outcome: "Revenue per visit up 18%", cat: "Web & Product" },
  { code: "CB", name: "Chat Concierge", desc: "An AI assistant that answers, qualifies and books meetings.", outcome: "First response under 60s", cat: "AI Automation" },
  { code: "FU", name: "Follow-up Flows", desc: "Email, WhatsApp and SMS sequences that never drop a lead.", outcome: "Contact rate 18% → 90%+", cat: "AI Automation" },
  { code: "LS", name: "Lead Scorer", desc: "Scores every lead against your rubric so sales calls the right ones.", outcome: "Sales cycle 25% shorter", cat: "AI Automation" },
  { code: "CW", name: "Content Workflow", desc: "AI-assisted drafting with human review and brand guardrails.", outcome: "Saves 20+ hours a week", cat: "AI Automation" },
  { code: "DB", name: "Growth Dashboard", desc: "One live view of spend, pipeline and revenue.", outcome: "Reporting time down 80%", cat: "Analytics & Ops" },
  { code: "AT", name: "Attribution Model", desc: "See which channels actually create revenue.", outcome: "Wasted spend cut by 15–25%", cat: "Analytics & Ops" },
  { code: "TS", name: "Tracking Setup", desc: "Clean tags, events and consent for trustworthy data.", outcome: "Data accuracy above 95%", cat: "Analytics & Ops" },
  { code: "RV", name: "Revenue Ops Review", desc: "Quarterly audit of tools, process and handoffs.", outcome: "Lead leakage down 30%", cat: "Analytics & Ops" },
];

const INTENT: Record<Cat, string> = {
  "Strategy & Brand": "Stand out",
  "SEO & Content": "Get found",
  "Social & Community": "Build an audience",
  "Paid Media": "Scale demand",
  "Web & Product": "Convert visitors",
  "AI Automation": "Respond instantly",
  "Analytics & Ops": "Prove ROI",
};

const METRIC: Record<string, [string, string]> = {
  "Positioning Sprint": ["2–3×", "Message clarity"],
  "Brand System": ["40%", "Faster creative output"],
  "Go-To-Market Map": ["30%", "Shorter time to launch"],
  "Technical Audit": ["35–80%", "More organic traffic"],
  "Intent Mapper": ["2×", "High-intent visits"],
  "Authority Content": ["Top 10", "Rankings in 90 days"],
  "Link Builder": ["60%", "More referring domains"],
  "Editorial System": ["3×", "Engagement"],
  "Creator Partnerships": ["−45%", "Lower CPM"],
  "Community Loop": ["50%", "More repeat engagement"],
  "Search Campaigns": ["−30–50%", "Cost per lead"],
  "Paid Social Studio": ["1.8×", "Return on ad spend"],
  "Retargeting Engine": ["25%", "Higher conversion rate"],
  "Website Design": ["<1s", "Page load time"],
  "Landing Lab": ["20–40%", "Conversion lift"],
  "CRO Sprint": ["18%", "More revenue per visit"],
  "Chat Concierge": ["<60s", "First response time"],
  "Follow-up Flows": ["90%+", "Contact rate, up from 18%"],
  "Lead Scorer": ["25%", "Shorter sales cycle"],
  "Content Workflow": ["20h+", "Saved every week"],
  "Growth Dashboard": ["80%", "Less time on reporting"],
  "Attribution Model": ["15–25%", "Wasted spend cut"],
  "Tracking Setup": ["95%+", "Data accuracy"],
  "Revenue Ops Review": ["30%", "Less lead leakage"],
};

function spot(e: React.PointerEvent<HTMLElement>) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
}

const STATS = [
  { v: 24, s: "", l: "Offers", p: "" },
  { v: 7, s: "", l: "Disciplines", p: "" },
  { v: 60, s: "s", l: "First response", p: "<" },
  { v: 12, s: " wk", l: "Avg. to first win", p: "" },
];

const PAINS = [
  { q: "Leads arrive and go cold.", d: "Nobody replies fast enough.", pick: "Speed to first contact", items: ["Chat Concierge", "Follow-up Flows", "Lead Scorer"], text: "Instant replies and automated follow-up lifted one client's contact rate from 18% to 94%.", live: "Typically live in two weeks" },
  { q: "Nobody finds us online.", d: "Great product, invisible in search.", pick: "Own your search results", items: ["Technical Audit", "Intent Mapper", "Authority Content"], text: "Fix the technical base, map real intent, then publish content that earns rankings.", live: "First gains in 60–90 days" },
  { q: "Traffic comes but won't convert.", d: "Visitors bounce before they act.", pick: "Fix the funnel", items: ["Landing Lab", "CRO Sprint", "Website Design"], text: "Test faster pages and clearer offers against your current baseline.", live: "First test live in 10 days" },
  { q: "We're spending and can't say why.", d: "Reports disagree with each other.", pick: "See what really works", items: ["Attribution Model", "Tracking Setup", "Growth Dashboard"], text: "One trusted set of numbers, so budget moves to what drives revenue.", live: "Dashboard live in three weeks" },
];

const TRUST = [
  { i: Eye, t: "Auditable", d: "Every action and report is open to your team." },
  { i: ShieldCheck, t: "Compliant", d: "Consent, privacy and brand rules built in." },
  { i: Unplug, t: "Portable", d: "Your data and assets stay yours, no lock-in." },
  { i: RefreshCcw, t: "Reversible", d: "Pause or change course any month." },
];

export function ServicesPage() {
  const [cat, setCat] = useState<Cat | "All">("All");
  const [showAll, setShowAll] = useState(false);
  const [pain, setPain] = useState(0);

  const filtered = useMemo(() => OFFERS.filter((o) => cat === "All" || o.cat === cat), [cat]);
  const visible = showAll || cat !== "All" ? filtered : filtered.slice(0, 12);
  const rec = PAINS[pain];

  return (
    <>
      {/* 1. Hero */}
      <section className="relative overflow-hidden border-b border-white/10 px-5 pb-16 pt-20 sm:px-8 lg:pt-28">
        <div className="p-aurora absolute left-1/2 top-0 h-96 w-[40rem] -translate-x-1/2 rounded-full bg-[#2563EB]/20 blur-[120px]" />
        <div className="relative mx-auto max-w-7xl">
          <h1 className="font-display text-[clamp(3rem,9vw,7.5rem)] font-extrabold leading-[0.95] tracking-tighter">
            <motion.span initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="block">
              24 offers.
            </motion.span>
            <motion.span initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.12 }} className="p-shimmer-text block">
              One growth engine.
            </motion.span>
          </h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.35 }} className="mt-8 max-w-2xl text-lg text-slate-300">
            Strategy, search, social, paid media, web and AI — working from one brief, one dashboard and one number they answer to.
          </motion.p>
          <motion.a
            href="#roster"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#B6FF33] px-7 py-3.5 font-semibold text-[#07090E] transition hover:bg-[#c8ff61]"
          >
            See the roster <ArrowDown className="h-4 w-4" aria-hidden="true" />
          </motion.a>

          <div className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 lg:grid-cols-4">
            {STATS.map((s) => (
              <div key={s.l} className="bg-[#0A0D14] p-7">
                <p className="font-display text-4xl font-extrabold sm:text-5xl">
                  {s.p}
                  <AnimatedCounter target={s.v} suffix={s.s} />
                </p>
                <p className="mt-2 text-sm text-slate-400">{s.l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Ticker words={["PS", "TA", "IM", "SC", "WD", "CB", "FU", "AT", "DB"]} />

      {/* 2. Roster */}
      <section id="roster" className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <Reveal>
          <h2 className="font-display text-4xl font-bold sm:text-6xl">The roster</h2>
          <p className="mt-3 text-lg text-slate-300">Pick the part of the funnel you&apos;re fixing.</p>
          <p className="mt-2 text-xs italic text-slate-500">
            Demo figures shown as typical ranges, measured against each client&apos;s own baseline.
          </p>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-[250px_minmax(0,1fr)]">
          {/* Left sidebar: intent-led filter */}
          <aside className="min-w-0 lg:sticky lg:top-28 lg:self-start">
            <p className="mb-3 hidden font-mono text-xs uppercase tracking-widest text-slate-500 lg:block">
              <span className="text-[#B6FF33]">&gt;</span> I want to…
            </p>
            <div
              role="group"
              aria-label="Filter offers by what you want to achieve"
              className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 sm:-mx-8 sm:px-8 lg:mx-0 lg:flex-col lg:gap-1.5 lg:overflow-visible lg:px-0 lg:pb-0"
            >
              {(["All", ...CATS] as const).map((c) => {
                const count = c === "All" ? OFFERS.length : OFFERS.filter((o) => o.cat === c).length;
                const on = cat === c;
                return (
                  <button
                    key={c}
                    type="button"
                    aria-pressed={on}
                    onClick={() => {
                      setCat(c);
                      setShowAll(false);
                    }}
                    className={`group relative flex shrink-0 items-center gap-3 overflow-hidden rounded-xl border px-4 py-3 text-left transition ${
                      on
                        ? "border-[#B6FF33]/60 bg-[#B6FF33]/10"
                        : "border-white/10 hover:border-white/30 hover:bg-white/[0.04]"
                    }`}
                  >
                    <span className={`absolute inset-y-2 left-0 w-0.5 rounded-full transition ${on ? "bg-[#B6FF33]" : "bg-transparent group-hover:bg-white/30"}`} />
                    <span className="min-w-0 flex-1">
                      <span className={`block text-sm font-semibold ${on ? "text-white" : "text-slate-200"}`}>
                        {c === "All" ? "See everything" : INTENT[c]}
                      </span>
                      <span className="block font-mono text-[11px] text-slate-500">{c === "All" ? "All disciplines" : c}</span>
                    </span>
                    <span className={`font-mono text-xs ${on ? "text-[#B6FF33]" : "text-slate-500"}`}>{String(count).padStart(2, "0")}</span>
                  </button>
                );
              })}
            </div>
          </aside>

          <div className="min-w-0">
            <motion.div layout className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              <AnimatePresence mode="popLayout">
                {visible.map((o) => {
                  const [metric, label] = METRIC[o.name] ?? [o.outcome, ""];
                  return (
                    <motion.article
                      layout
                      key={o.name}
                      initial={{ opacity: 0, scale: 0.94 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.94 }}
                      transition={{ duration: 0.35 }}
                      onPointerMove={spot}
                      className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0A0D14] p-5 transition-colors duration-300 hover:border-[#B6FF33]/40"
                    >
                      {/* tech grid + cursor spotlight */}
                      <div aria-hidden="true" className="bg-tech-grid-dark pointer-events-none absolute inset-0 opacity-40 [mask-image:linear-gradient(to_bottom,black,transparent_70%)]" />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                        style={{ background: "radial-gradient(260px circle at var(--mx,50%) var(--my,0%), rgba(182,255,51,0.14), transparent 70%)" }}
                      />

                      <div className="relative flex items-center justify-between">
                        <span className="rounded-md border border-white/15 bg-white/[0.04] px-2 py-1 font-mono text-[11px] font-bold tracking-wider text-[#38BDF8]">
                          {o.code}
                        </span>
                        <span className="flex items-center gap-1.5 rounded-full border border-white/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-slate-300">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#B6FF33] shadow-[0_0_8px_#B6FF33]" />
                          {INTENT[o.cat]}
                        </span>
                      </div>

                      <div className="relative mt-6">
                        <p className="bg-gradient-to-r from-[#B6FF33] to-[#38BDF8] bg-clip-text font-display text-5xl font-extrabold leading-none tracking-tight text-transparent">
                          {metric}
                        </p>
                        <p className="mt-1.5 font-mono text-xs text-slate-400">{label}</p>
                      </div>

                      <h3 className="relative mt-6 font-display text-lg font-semibold">{o.name}</h3>
                      <p className="relative mt-1.5 flex-1 text-sm leading-relaxed text-slate-400">{o.desc}</p>

                      <Link
                        href="/contact"
                        className="relative mt-5 flex items-center justify-between border-t border-white/10 pt-4 text-sm font-semibold text-slate-300 transition-colors group-hover:text-[#B6FF33]"
                      >
                        Start with this
                        <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                      </Link>
                      <span aria-hidden="true" className="absolute bottom-0 left-0 h-0.5 w-0 bg-gradient-to-r from-[#B6FF33] to-[#38BDF8] transition-all duration-500 group-hover:w-full" />
                    </motion.article>
                  );
                })}
              </AnimatePresence>
            </motion.div>

            {cat === "All" && !showAll && filtered.length > 12 && (
              <div className="mt-10 text-center">
                <button
                  type="button"
                  onClick={() => setShowAll(true)}
                  className="rounded-full border border-white/20 px-7 py-3 text-sm font-semibold transition hover:border-[#B6FF33] hover:text-[#B6FF33]"
                >
                  Show more offers
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      <GrowthLoopSection />

      {/* 3. Where to start */}
      <section className="border-y border-white/10 bg-[#0A0D14] py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <h2 className="font-display text-4xl font-bold sm:text-6xl">Where to start</h2>
            <p className="mt-3 text-lg text-slate-300">Buy the one that fixes your worst number.</p>
          </Reveal>

          <div className="mt-10 grid gap-8 lg:grid-cols-2">
            <div role="radiogroup" aria-label="Pick the sentence that sounds most like you" className="space-y-3">
              {PAINS.map((p, i) => (
                <button
                  key={p.q}
                  type="button"
                  role="radio"
                  aria-checked={pain === i}
                  onClick={() => setPain(i)}
                  className={`flex w-full items-start gap-5 rounded-2xl border p-5 text-left transition ${
                    pain === i ? "border-[#B6FF33] bg-[#B6FF33]/10" : "border-white/10 hover:border-white/30"
                  }`}
                >
                  <span className="font-mono text-sm text-[#B6FF33]">0{i + 1}</span>
                  <span>
                    <span className="block font-display text-xl font-semibold">&ldquo;{p.q}&rdquo;</span>
                    <span className="mt-1 block text-sm text-slate-400">{p.d}</span>
                  </span>
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={pain}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.3 }}
                className="rounded-3xl border border-white/10 bg-gradient-to-br from-[#2563EB]/25 via-[#0E121B] to-[#0E121B] p-8"
              >
                <p className="font-mono text-xs uppercase tracking-widest text-[#B6FF33]">Start here</p>
                <h3 className="mt-3 font-display text-3xl font-bold">{rec.pick}</h3>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {rec.items.map((it) => (
                    <li key={it} className="rounded-full bg-white/10 px-4 py-1.5 text-sm">
                      {it}
                    </li>
                  ))}
                </ul>
                <p className="mt-5 leading-relaxed text-slate-300">{rec.text}</p>
                <Link href="/contact" className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#B6FF33] px-6 py-3 font-semibold text-[#07090E] transition hover:bg-[#c8ff61]">
                  Talk to us about this <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <p className="mt-4 text-xs text-slate-500">{rec.live} · no tool lock-in</p>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {TRUST.map((t, i) => (
              <Reveal key={t.t} delay={i * 0.07}>
                <div className="h-full rounded-2xl border border-white/10 p-6">
                  <t.i className="h-6 w-6 text-[#B6FF33]" aria-hidden="true" />
                  <h3 className="mt-4 font-display text-lg font-semibold">{t.t}</h3>
                  <p className="mt-1 text-sm text-slate-400">{t.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <StackSection />
      <ImpactSection />
      <ServicesFaq />

      {/* 4. Closing CTA */}
      <section className="px-5 py-24 text-center sm:px-8">
        <Reveal>
          <h2 className="mx-auto max-w-3xl font-display text-4xl font-extrabold sm:text-6xl">
            Ready to see VeltrixTech <span className="p-shimmer-text">in action?</span>
          </h2>
          <Link href="/contact" className="mt-9 inline-flex items-center gap-2 rounded-full bg-[#B6FF33] px-8 py-4 font-semibold text-[#07090E] transition hover:bg-[#c8ff61]">
            Book a demo <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </Reveal>
      </section>
    </>
  );
}
