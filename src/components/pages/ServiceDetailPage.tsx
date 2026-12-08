"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { Reveal } from "../MotionPrimitives";
import { SERVICE_PAGES, type ServicePageData } from "@/data/service-pages";

export function ServiceDetailPage({ page }: { page: ServicePageData }) {
  const others = SERVICE_PAGES.filter((s) => s.slug !== page.slug);
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-white/10">
        <div aria-hidden="true" className="pointer-events-none absolute -top-32 left-1/2 h-80 w-[40rem] -translate-x-1/2 rounded-full bg-[#38BDF8]/15 blur-3xl" />
        <div className="relative mx-auto max-w-5xl px-5 py-20 sm:px-8 sm:py-28">
          <nav aria-label="Breadcrumb" className="font-mono text-xs text-slate-400">
            <Link href="/" className="hover:text-white">Home</Link> /{" "}
            <Link href="/services" className="hover:text-white">Services</Link> /{" "}
            <span className="text-[#B6FF33]">{page.name}</span>
          </nav>
          <h1 className="mt-6 font-display text-4xl font-extrabold leading-tight sm:text-6xl">{page.headline}</h1>
          <p className="mt-5 max-w-3xl text-lg text-slate-300">{page.sub}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/contact" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#B6FF33] px-6 py-2.5 text-sm font-semibold text-[#07090E] hover:bg-[#c8ff61]">
              Start your project <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link href="/work" className="inline-flex min-h-11 items-center rounded-full border border-white/15 px-6 py-2.5 text-sm font-semibold text-white hover:bg-white/5">
              View our work
            </Link>
          </div>
        </div>
      </section>

      {/* Intro + included */}
      <section className="mx-auto grid max-w-5xl gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[1.4fr_1fr]">
        <Reveal>
          <h2 className="font-display text-3xl font-bold">What we do</h2>
          <p className="mt-4 text-slate-300">{page.intro}</p>
        </Reveal>
        <Reveal>
          <div className="rounded-2xl border border-white/10 bg-[#0E121B] p-6">
            <h3 className="font-display text-lg font-bold">Every project includes</h3>
            <ul className="mt-4 space-y-2.5">
              {page.included.map((i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm text-slate-200">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#B6FF33]" aria-hidden="true" />
                  {i}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </section>

      {/* Offerings */}
      <section className="mx-auto max-w-5xl px-5 pb-16 sm:px-8">
        <Reveal><h2 className="font-display text-3xl font-bold">Our {page.name} services</h2></Reveal>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {page.offerings.map((o) => (
            <Reveal key={o.title}>
              <div className="h-full rounded-2xl border border-white/10 bg-[#0E121B] p-6 transition-colors hover:border-[#B6FF33]/40">
                <h3 className="font-display text-lg font-bold">{o.title}</h3>
                <p className="mt-2 text-sm text-slate-300">{o.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Process */}
      <section className="border-y border-white/10 bg-[#0B0F17]">
        <div className="mx-auto max-w-5xl px-5 py-16 sm:px-8">
          <Reveal><h2 className="font-display text-3xl font-bold">How we work</h2></Reveal>
          <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {page.process.map((p, i) => (
              <li key={p.title} className="rounded-2xl border border-white/10 bg-[#0E121B] p-5">
                <span className="font-mono text-xs text-[#B6FF33]">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-1 font-display text-lg font-bold">{p.title}</h3>
                <p className="mt-1.5 text-sm text-slate-300">{p.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Tools */}
      <section className="mx-auto max-w-5xl px-5 py-16 sm:px-8">
        <Reveal><h2 className="font-display text-3xl font-bold">Technologies &amp; tools</h2></Reveal>
        <ul className="mt-6 flex flex-wrap gap-2.5">
          {page.tools.map((t) => (
            <li key={t} className="rounded-full border border-white/12 bg-white/[0.04] px-4 py-1.5 text-sm text-slate-200">{t}</li>
          ))}
        </ul>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-3xl px-5 pb-16 sm:px-8">
        <Reveal><h2 className="font-display text-3xl font-bold">Frequently asked questions</h2></Reveal>
        <div className="mt-6 space-y-3">
          {page.faqs.map((f) => (
            <details key={f.q} className="group rounded-xl border border-white/10 bg-[#0E121B] px-5 py-4">
              <summary className="cursor-pointer list-none font-semibold text-white">{f.q}</summary>
              <p className="mt-3 text-sm text-slate-300">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-5xl px-5 pb-16 sm:px-8">
        <div className="rounded-3xl border border-[#B6FF33]/30 bg-gradient-to-br from-[#0E121B] to-[#0B1410] p-8 text-center sm:p-12">
          <h2 className="font-display text-3xl font-bold">Ready to talk about {page.name.toLowerCase()}?</h2>
          <p className="mx-auto mt-3 max-w-xl text-slate-300">Book a free consultation and get a clear plan, timeline and quote.</p>
          <Link href="/contact" className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full bg-[#B6FF33] px-7 py-2.5 text-sm font-semibold text-[#07090E] hover:bg-[#c8ff61]">
            Get a free quote <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* Other services */}
      <section className="mx-auto max-w-5xl px-5 pb-20 sm:px-8">
        <h2 className="font-display text-xl font-bold">Explore other services</h2>
        <ul className="mt-4 flex flex-wrap gap-2.5">
          {others.map((s) => (
            <li key={s.slug}>
              <Link href={`/services/${s.slug}`} className="inline-flex rounded-full border border-white/12 px-4 py-1.5 text-sm text-slate-200 hover:border-[#B6FF33]/50 hover:text-[#B6FF33]">
                {s.name}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
