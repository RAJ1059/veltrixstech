"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { Reveal } from "../MotionPrimitives";
import { SERVICE_PAGES } from "@/data/service-pages";
import {
  FAQ_GROUPS, INDUSTRIES, PERKS, PLANS, PRIVACY, ROLES, TERMS,
  type Industry, type LegalSection,
} from "@/data/info-pages";

const CARD = "rounded-2xl border border-white/10 bg-[#0E121B] p-6";
const BTN = "inline-flex min-h-11 items-center gap-2 rounded-full bg-[#B6FF33] px-6 py-2.5 text-sm font-semibold text-[#07090E] hover:bg-[#c8ff61]";

function Hero({ crumb, title, sub }: { crumb: string; title: string; sub: string }) {
  return (
    <section className="relative overflow-hidden border-b border-white/10">
      <div aria-hidden="true" className="pointer-events-none absolute -top-32 left-1/2 h-80 w-[40rem] -translate-x-1/2 rounded-full bg-[#38BDF8]/15 blur-3xl" />
      <div className="relative mx-auto max-w-5xl px-5 py-20 sm:px-8 sm:py-24">
        <nav aria-label="Breadcrumb" className="font-mono text-xs text-slate-400">
          <Link href="/" className="hover:text-white">Home</Link> / <span className="text-[#B6FF33]">{crumb}</span>
        </nav>
        <h1 className="mt-6 font-display text-4xl font-extrabold leading-tight sm:text-6xl">{title}</h1>
        <p className="mt-5 max-w-3xl text-lg text-slate-300">{sub}</p>
      </div>
    </section>
  );
}

function CtaBand({ title = "Ready to start?", text = "Book a free consultation and get a clear plan, timeline and quote." }: { title?: string; text?: string }) {
  return (
    <section className="mx-auto max-w-5xl px-5 pb-20 sm:px-8">
      <div className="rounded-3xl border border-[#B6FF33]/30 bg-gradient-to-br from-[#0E121B] to-[#0B1410] p-8 text-center sm:p-12">
        <h2 className="font-display text-3xl font-bold">{title}</h2>
        <p className="mx-auto mt-3 max-w-xl text-slate-300">{text}</p>
        <Link href="/contact" className={`mt-6 ${BTN}`}>Get a free quote <ArrowUpRight className="h-4 w-4" aria-hidden="true" /></Link>
      </div>
    </section>
  );
}

export function PricingPage() {
  return (
    <>
      <Hero crumb="Plans" title="Plans built around your growth" sub="Every business is different, so each plan is scoped to your goals and priced after a free discovery call." />
      <section className="mx-auto grid max-w-5xl gap-5 px-5 py-16 sm:px-8 md:grid-cols-3">
        {PLANS.map((p) => (
          <Reveal key={p.name}>
            <div className={`flex h-full flex-col ${CARD} ${p.highlight ? "border-[#B6FF33]/50 shadow-[0_0_40px_rgba(182,255,51,0.12)]" : ""}`}>
              <p className="font-mono text-[11px] uppercase tracking-widest text-[#B6FF33]">{p.tag}</p>
              <h2 className="mt-2 font-display text-2xl font-bold">{p.name}</h2>
              <p className="mt-1 text-sm text-slate-400">Custom quote</p>
              <ul className="mt-5 flex-1 space-y-2.5">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm text-slate-200"><Check className="mt-0.5 h-4 w-4 shrink-0 text-[#B6FF33]" aria-hidden="true" />{f}</li>
                ))}
              </ul>
              <Link href="/contact" className={`mt-6 justify-center ${p.highlight ? BTN : "inline-flex min-h-11 items-center justify-center rounded-full border border-white/15 text-sm font-semibold hover:bg-white/5"}`}>Request a quote</Link>
            </div>
          </Reveal>
        ))}
      </section>
      <CtaBand title="Not sure which plan fits?" />
    </>
  );
}

export function FaqPage() {
  return (
    <>
      <Hero crumb="FAQ" title="Frequently asked questions" sub="Quick answers about working with VeltrixsTech. Can't find yours? Just ask." />
      <section className="mx-auto max-w-3xl space-y-10 px-5 py-16 sm:px-8">
        {FAQ_GROUPS.map((g) => (
          <div key={g.title}>
            <h2 className="font-display text-2xl font-bold">{g.title}</h2>
            <div className="mt-4 space-y-3">
              {g.items.map((f) => (
                <details key={f.q} className="rounded-xl border border-white/10 bg-[#0E121B] px-5 py-4">
                  <summary className="cursor-pointer list-none font-semibold">{f.q}</summary>
                  <p className="mt-3 text-sm text-slate-300">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        ))}
      </section>
      <CtaBand title="Still have questions?" text="Talk to our team. We usually reply within one business day." />
    </>
  );
}

export function CareersPage() {
  return (
    <>
      <Hero crumb="Careers" title="Build the future with us" sub="Join a small, ambitious team shipping websites, apps and growth programmes for brands around the world." />
      <section className="mx-auto max-w-5xl px-5 py-16 sm:px-8">
        <h2 className="font-display text-3xl font-bold">Why VeltrixsTech</h2>
        <ul className="mt-6 flex flex-wrap gap-2.5">
          {PERKS.map((p) => <li key={p} className="rounded-full border border-white/12 bg-white/[0.04] px-4 py-1.5 text-sm text-slate-200">{p}</li>)}
        </ul>
        <h2 className="mt-14 font-display text-3xl font-bold">Open roles</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {ROLES.map((r) => (
            <div key={r.title} className={CARD}>
              <h3 className="font-display text-lg font-bold">{r.title}</h3>
              <p className="mt-1 font-mono text-xs text-[#B6FF33]">{r.type}</p>
              <p className="mt-3 text-sm text-slate-300">{r.desc}</p>
              <a href={`mailto:veltrixstech6@gmail.com?subject=${encodeURIComponent("Application: " + r.title)}`} className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#B6FF33] hover:underline">Apply by email <ArrowUpRight className="h-4 w-4" aria-hidden="true" /></a>
            </div>
          ))}
        </div>
      </section>
      <CtaBand title="Don't see your role?" text="Send us your portfolio or CV anyway. We're always keen to meet great people." />
    </>
  );
}

export function LegalPage({ title, updated, sections }: { title: string; updated: string; sections: LegalSection[] }) {
  return (
    <>
      <Hero crumb={title} title={title} sub={`Last updated ${updated}.`} />
      <article className="mx-auto max-w-3xl space-y-8 px-5 py-16 sm:px-8">
        {sections.map((s, i) => (
          <section key={s.h}>
            <h2 className="font-display text-xl font-bold">{i + 1}. {s.h}</h2>
            <p className="mt-2 text-slate-300">{s.p}</p>
          </section>
        ))}
      </article>
    </>
  );
}

export const PrivacyPage = () => <LegalPage title="Privacy Policy" updated="December 2026" sections={PRIVACY} />;
export const TermsPage = () => <LegalPage title="Terms & Conditions" updated="December 2026" sections={TERMS} />;

const SITE_LINKS: { group: string; links: [string, string][] }[] = [
  { group: "Main", links: [["Home", "/"], ["About", "/about"], ["Our Work", "/work"], ["Insights", "/insights"], ["Contact", "/contact"]] },
  { group: "Services", links: [["All services", "/services"], ...SERVICE_PAGES.map((s): [string, string] => [s.name, `/services/${s.slug}`])] },
  { group: "Industries", links: [["All industries", "/industries"], ...INDUSTRIES.map((i): [string, string] => [i.name, `/industries/${i.slug}`])] },
  { group: "Company", links: [["Plans", "/pricing"], ["FAQ", "/faq"], ["Careers", "/careers"], ["Privacy Policy", "/privacy-policy"], ["Terms & Conditions", "/terms"]] },
];

export function SitemapPage() {
  return (
    <>
      <Hero crumb="Sitemap" title="Sitemap" sub="Every page on the VeltrixsTech website in one place." />
      <section className="mx-auto grid max-w-5xl gap-8 px-5 py-16 sm:grid-cols-2 sm:px-8">
        {SITE_LINKS.map((g) => (
          <div key={g.group}>
            <h2 className="font-display text-xl font-bold">{g.group}</h2>
            <ul className="mt-3 space-y-2">
              {g.links.map(([l, h]) => <li key={h}><Link href={h} className="text-slate-300 hover:text-[#B6FF33]">{l}</Link></li>)}
            </ul>
          </div>
        ))}
      </section>
    </>
  );
}

export function IndustriesIndexPage() {
  return (
    <>
      <Hero crumb="Industries" title="Industries we serve" sub="Sector-aware strategy, design and engineering for the markets we know best." />
      <section className="mx-auto grid max-w-5xl gap-4 px-5 py-16 sm:grid-cols-2 sm:px-8">
        {INDUSTRIES.map((i) => (
          <Reveal key={i.slug}>
            <Link href={`/industries/${i.slug}`} className={`block h-full transition-colors hover:border-[#B6FF33]/40 ${CARD}`}>
              <h2 className="font-display text-lg font-bold">{i.name}</h2>
              <p className="mt-2 text-sm text-slate-300">{i.blurb}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-[#B6FF33]">Learn more <ArrowUpRight className="h-4 w-4" aria-hidden="true" /></span>
            </Link>
          </Reveal>
        ))}
      </section>
      <CtaBand />
    </>
  );
}

export function IndustryPage({ industry }: { industry: Industry }) {
  return (
    <>
      <Hero crumb={industry.name} title={`Digital growth for ${industry.name}`} sub={industry.blurb} />
      <section className="mx-auto grid max-w-5xl gap-5 px-5 py-16 sm:px-8 md:grid-cols-2">
        <div className={CARD}>
          <h2 className="font-display text-xl font-bold">Common challenges</h2>
          <ul className="mt-4 space-y-2.5">{industry.challenges.map((c) => <li key={c} className="text-sm text-slate-300">• {c}</li>)}</ul>
        </div>
        <div className={CARD}>
          <h2 className="font-display text-xl font-bold">How we help</h2>
          <ul className="mt-4 space-y-2.5">{industry.solutions.map((c) => <li key={c} className="flex items-start gap-2.5 text-sm text-slate-200"><Check className="mt-0.5 h-4 w-4 shrink-0 text-[#B6FF33]" aria-hidden="true" />{c}</li>)}</ul>
        </div>
      </section>
      <section className="mx-auto max-w-5xl px-5 pb-16 sm:px-8">
        <h2 className="font-display text-xl font-bold">Relevant services</h2>
        <ul className="mt-4 flex flex-wrap gap-2.5">
          {SERVICE_PAGES.map((s) => <li key={s.slug}><Link href={`/services/${s.slug}`} className="inline-flex rounded-full border border-white/12 px-4 py-1.5 text-sm text-slate-200 hover:border-[#B6FF33]/50 hover:text-[#B6FF33]">{s.name}</Link></li>)}
        </ul>
      </section>
      <CtaBand title={`Let's grow your ${industry.name.toLowerCase()} business`} />
    </>
  );
}
