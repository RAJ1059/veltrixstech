"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { SERVICE_PAGES } from "@/data/service-pages";

import { imageFor } from "@/data/service-images";

const number = (index: number) => String(index + 1).padStart(2, "0");

export function ServiceGallery() {
  const [index, setIndex] = useState(0);
  const current = SERVICE_PAGES[index];
  const total = SERVICE_PAGES.length;
  return (
    <>
      <section className="relative isolate overflow-hidden bg-black text-[#fafafa]">
        <div className="absolute inset-0 -z-10 lg:left-[32%]">
          <Image
            key={current.slug}
            src={imageFor(current.slug)}
            fill
            alt=""
            sizes="(min-width: 1024px) 68vw, 100vw"
            preload={index === 0}
            loading={index === 0 ? undefined : "eager"}
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/60 to-black/10 lg:via-black/20" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/15" />
        </div>
        <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:pt-20">
          <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-[.2em]">
            <span className="h-px w-9 bg-[#B6FF33]" />
            Our services
          </p>
          <h1 className="mt-7 font-display text-[clamp(2.8rem,8vw,7rem)] font-bold leading-[1.02] tracking-[-.065em]">
            Design. Build.
            <br />
            <span style={{ color: "#b6ff33" }}>Grow.</span>
          </h1>
          <p className="mt-6 max-w-md text-base leading-relaxed text-[#e1e5e7] sm:text-lg">
            From your first product sketch to your next campaign, our designers,
            developers and marketers work together to bring customers to your
            business.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-6 text-sm font-bold">
            <a
              className="inline-flex items-center gap-4 rounded-full bg-[#B6FF33] px-6 py-4 text-[#07090E] hover:bg-[#ceff75]"
              href="#services"
            >
              Explore services <ArrowDown size={17} />
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 hover:underline"
            >
              Start a project <ArrowUpRight size={17} />
            </Link>
          </div>
          <div className="mt-16 flex items-center gap-4 sm:gap-10 border-t border-white/25 pt-5 lg:mt-20">
            <Link
              href={`/services/${current.slug}`}
              className="flex flex-wrap items-center gap-x-5 gap-y-2"
              aria-live="polite"
            >
              <span className="font-mono text-xs tracking-widest">
                {number(index)} / {String(total).padStart(2, "0")}
              </span>
              <span className="inline-flex items-center gap-2 font-display font-semibold sm:text-xl">
                {current.name} <ArrowUpRight size={17} />
              </span>
            </Link>
            <div className="order-first flex shrink-0 gap-2">
              {[-1, 1].map((step) => (
                <button
                  type="button"
                  className="grid size-11 cursor-pointer place-items-center rounded-full border border-white/40 bg-black/40 transition hover:bg-white/20"
                  key={step}
                  aria-label={step < 0 ? "Previous service" : "Next service"}
                  onClick={() => setIndex((index + step + total) % total)}
                >
                  {step < 0 ? (
                    <ArrowLeft size={19} />
                  ) : (
                    <ArrowRight size={19} />
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section
        id="services"
        className="mx-auto max-w-7xl scroll-mt-28 px-5 py-16 sm:px-8 lg:py-24"
      >
        <div className="mb-9 flex flex-wrap items-end justify-between gap-5">
          <h2 className="font-display text-4xl font-bold tracking-tight sm:text-6xl">
            What we do
          </h2>
          <a
            href="#roster"
            className="inline-flex items-center gap-2 border-b border-current pb-1 text-sm"
          >
            Browse by business goal <ArrowDown size={15} />
          </a>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-12">
          {SERVICE_PAGES.map((service, i) => (
            <Link
              key={service.slug}
              href={`/services/${service.slug}`}
              className={`group relative isolate flex min-h-80 flex-col justify-between overflow-hidden rounded-3xl bg-black p-6 text-[#fafafa] sm:p-7 ${i === 0 || i === 1 ? "lg:col-span-6 lg:min-h-96" : "lg:col-span-4"}`}
            >
              <Image
                src={imageFor(service.slug)}
                alt=""
                fill
                sizes={
                  i < 2
                    ? "(min-width:640px) 50vw, 100vw"
                    : "(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
                }
                className="-z-20 object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-105"
              />
              <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black via-black/65 to-black/10" />
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-black/60 px-3 py-1 font-mono text-xs backdrop-blur">
                  {number(i)}
                </span>
                <span className="grid size-11 place-items-center rounded-full border border-white/30 bg-black/50 transition group-hover:bg-[#B6FF33] group-hover:text-black">
                  <ArrowUpRight size={20} />
                </span>
              </div>
              <div>
                <h3 className="font-display text-2xl font-bold tracking-tight lg:text-3xl">
                  {service.name}
                </h3>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-[#e6e9ed]">
                  {service.sub}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>
      <section className="border-y border-white/10 bg-[#0E121B]">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-14 sm:px-8 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-3xl font-bold tracking-tight">
              What makes a fast website?
            </h2>
            <p className="mt-4 max-w-lg leading-relaxed text-slate-300">
              Google’s Core Web Vitals track how quickly content appears, how
              soon a page responds and how much the layout shifts. These targets
              apply at the 75th percentile on mobile and desktop separately.
            </p>
            <a
              href="https://web.dev/articles/vitals"
              className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#B6FF33] hover:underline"
            >
              Read Google’s guidance <ArrowUpRight size={16} />
            </a>
          </div>
          <dl className="grid gap-4 sm:grid-cols-3">
            {[
              ["Loading", "LCP", "2.5 s"],
              ["Response", "INP", "200 ms"],
              ["Stability", "CLS", "0.1"],
            ].map(([title, code, target]) => (
              <div key={code} className="border-l border-white/20 pl-4">
                <dt className="text-sm text-slate-300">
                  {title} · {code}
                </dt>
                <dd className="mt-2 font-display text-2xl font-semibold">
                  ≤ {target}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
}
