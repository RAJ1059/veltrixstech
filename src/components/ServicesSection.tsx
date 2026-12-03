"use client";

import React from "react";
import {
  ArrowUpRight,
  Bot,
  Code2,
  FileText,
  Megaphone,
  Palette,
  Search,
  Share2,
  Target,
} from "lucide-react";
import { SERVICES, ServiceItem } from "@/data/site-data";
import { Reveal } from "./MotionPrimitives";

interface ServicesSectionProps {
  onSelectService?: (serviceTitle: string) => void;
}

const SERVICE_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  "digital-marketing": Megaphone,
  seo: Search,
  "social-media": Share2,
  "performance-marketing": Target,
  "web-design-dev": Code2,
  "branding-creative": Palette,
  "content-marketing": FileText,
  "ai-automation": Bot,
};

function ServiceMicroVisual({ service }: { service: ServiceItem }) {
  // Unique subtle interactive visual motif per card accent/discipline
  if (service.id === "digital-marketing") {
    return (
      <div
        aria-hidden="true"
        className="mt-5 flex items-center justify-between rounded-xl border border-white/[0.08] bg-[#07090E]/80 px-3.5 py-2.5"
      >
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[#3B82F6]" />
          <span className="font-mono text-[11px] text-slate-300">
            Acquisition + Retention Sync
          </span>
        </div>
        <span className="font-mono text-[11px] text-[#B6FF33]">ACTIVE</span>
      </div>
    );
  }

  if (service.id === "web-design-dev") {
    return (
      <div
        aria-hidden="true"
        className="mt-5 grid grid-cols-3 gap-2 rounded-xl border border-white/[0.08] bg-[#07090E]/80 p-3"
      >
        <div className="h-2 rounded-full bg-[#2563EB]/70 transition-all duration-300 group-hover:bg-[#3B82F6]" />
        <div className="h-2 rounded-full bg-white/15" />
        <div className="h-2 rounded-full bg-[#B6FF33]/70 transition-all duration-300 group-hover:bg-[#B6FF33]" />
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="mt-5 flex items-center gap-1.5 opacity-75 transition-opacity duration-200 group-hover:opacity-100"
    >
      <span
        className={`h-1 w-8 rounded-full transition-all duration-300 group-hover:w-14 ${
          service.accent === "lime"
            ? "bg-[#B6FF33]"
            : service.accent === "cyan"
            ? "bg-[#38BDF8]"
            : "bg-[#3B82F6]"
        }`}
      />
      <span className="h-1 w-3 rounded-full bg-white/15" />
      <span className="h-1 w-2 rounded-full bg-white/10" />
    </div>
  );
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative bg-[#07090E] py-20 text-white sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-tech-grid-dark opacity-50 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_40%,#000_55%,transparent_100%)]"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-10 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#B6FF33]">
                Capabilities &amp; Craft
              </p>
              <h2
                id="services-heading"
                className="mt-3 font-display text-3xl font-extrabold tracking-[-0.03em] text-white sm:text-4xl lg:text-[2.85rem]"
              >
                Everything Your Brand Needs to Grow.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-slate-300 sm:text-base">
              Eight interconnected disciplines engineered to attract high-intent
              audiences, elevate brand authority, and convert attention into
              durable revenue.
            </p>
          </div>
        </Reveal>

        {/* Bento-inspired asymmetric responsive grid */}
        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-6">
          {SERVICES.map((service, index) => {
            const Icon = SERVICE_ICONS[service.id] ?? Megaphone;
            const spanClass = service.featured
              ? "lg:col-span-3"
              : "lg:col-span-2";

            const accentBadge =
              service.accent === "lime"
                ? "text-[#B6FF33] border-[#B6FF33]/25 bg-[#B6FF33]/10"
                : service.accent === "cyan"
                ? "text-[#38BDF8] border-[#38BDF8]/25 bg-[#38BDF8]/10"
                : "text-[#60A5FA] border-[#3B82F6]/30 bg-[#2563EB]/15";

            return (
              <Reveal
                key={service.id}
                delay={Math.min(index * 0.04, 0.24)}
                className={spanClass}
              >
                <article className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#0E121B] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-white/25 hover:bg-[#131926] sm:p-7">
                  {/* Subtle hover spotlight */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-20 -right-20 h-44 w-44 rounded-full bg-[#2563EB]/15 opacity-0 blur-3xl transition-opacity duration-300 group-hover:opacity-100"
                  />

                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/12 bg-white/[0.04] text-white transition-colors duration-200 group-hover:border-[#3B82F6]/40 group-hover:bg-[#2563EB]/15">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <span
                        className={`rounded-full border px-2.5 py-1 font-mono text-[10px] font-semibold tracking-wider ${accentBadge}`}
                      >
                        {service.number} · {service.metricTag}
                      </span>
                    </div>

                    <h3 className="mt-6 font-display text-xl font-bold tracking-tight text-white">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                      {service.description}
                    </p>

                    <ul className="mt-5 flex flex-wrap gap-2">
                      {service.deliverables.map((tag) => (
                        <li
                          key={tag}
                          className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 text-xs text-slate-300"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>

                    <ServiceMicroVisual service={service} />
                  </div>

                  <div className="mt-6 border-t border-white/[0.08] pt-4">
                    <a
                      href="#contact"
                      onClick={() => onSelectService?.(service.title)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-200 transition-colors hover:text-[#B6FF33]"
                    >
                      <span>Discuss {service.title}</span>
                      <ArrowUpRight
                        className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </a>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
