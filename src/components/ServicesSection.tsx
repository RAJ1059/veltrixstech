"use client";

import React, { useRef } from "react";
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
import { motion, useInView, useReducedMotion, useScroll, useTransform } from "motion/react";
import { SERVICES, ServiceItem } from "@/data/site-data";
import { MagneticButton } from "./MagneticButton";
import { Reveal } from "./MotionPrimitives";
import { ServiceVisual } from "./ServiceVisuals";
import { TiltCard } from "./TiltCard";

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

/** Asymmetric bento: spans always add up to 6 columns per row. */
const SPAN: Record<string, string> = {
  "digital-marketing": "lg:col-span-4",
  seo: "lg:col-span-2",
  "social-media": "lg:col-span-2",
  "performance-marketing": "lg:col-span-4",
  "web-design-dev": "lg:col-span-4",
  "branding-creative": "lg:col-span-2",
  "content-marketing": "lg:col-span-3",
  "ai-automation": "lg:col-span-3",
};

const BADGE: Record<ServiceItem["accent"], string> = {
  lime: "text-[#B6FF33] border-[#B6FF33]/25 bg-[#B6FF33]/10",
  cyan: "text-[#38BDF8] border-[#38BDF8]/25 bg-[#38BDF8]/10",
  cobalt: "text-[#60A5FA] border-[#3B82F6]/30 bg-[#2563EB]/15",
};

function ServiceCard({
  service,
  index,
  onSelect,
}: {
  service: ServiceItem;
  index: number;
  onSelect?: (title: string) => void;
}) {
  const Icon = SERVICE_ICONS[service.id] ?? Megaphone;
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  // Looping visuals only run while the card is on screen.
  const visible = useInView(ref, { margin: "120px 0px" });

  return (
    <motion.div
      ref={ref}
      initial={reduced ? false : { opacity: 0, y: 70, rotateX: -14, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.85, delay: (index % 3) * 0.09, ease: [0.22, 1, 0.36, 1] }}
      style={{ transformPerspective: 1100 }}
      className={SPAN[service.id] ?? "lg:col-span-2"}
    >
      <TiltCard max={3.5} spotlight={false} className="h-full rounded-2xl">
        <article className="v8-spot group/card relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0E121B] p-5 transition-[background-color,transform,box-shadow] duration-300 hover:-translate-y-1 hover:bg-[#121827] hover:shadow-[0_24px_70px_rgba(37,99,235,0.18)] sm:p-6">
          {/* ghost numeral */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-3 right-4 font-display text-[7rem] leading-none font-extrabold text-transparent transition-all duration-500 [-webkit-text-stroke:1px_rgba(255,255,255,0.07)] group-hover/card:translate-y-1 group-hover/card:[-webkit-text-stroke:1px_rgba(182,255,51,0.35)]"
          >
            {service.number}
          </span>

          <div className="relative flex items-start justify-between gap-4">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/12 bg-white/[0.04] text-white transition-all duration-300 group-hover/card:-rotate-6 group-hover/card:scale-110 group-hover/card:border-[#B6FF33]/50 group-hover/card:bg-[#B6FF33]/10 group-hover/card:text-[#B6FF33]">
              <Icon className="h-5 w-5" aria-hidden="true" />
            </div>
            <span className={`rounded-full border px-2.5 py-1 font-mono text-[10px] font-semibold tracking-wider ${BADGE[service.accent]}`}>
              {service.number} · {service.metricTag}
            </span>
          </div>

          <div className="relative mt-5 transition-transform duration-500 group-hover/card:scale-[1.02]">
            {visible ? <ServiceVisual id={service.id} /> : <div className="h-40 sm:h-44" />}
          </div>

          <h3 className="relative mt-5 font-display text-xl font-bold tracking-tight text-white">
            {service.title}
          </h3>
          <p className="relative mt-2 text-sm leading-relaxed text-slate-300">{service.description}</p>

          <ul className="relative mt-4 flex flex-wrap gap-2">
            {service.deliverables.map((tag, i) => (
              <li
                key={tag}
                style={{ transitionDelay: `${i * 40}ms` }}
                className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 text-xs text-slate-300 transition-all duration-300 group-hover/card:border-white/20 group-hover/card:bg-white/[0.07] group-hover/card:text-white"
              >
                {tag}
              </li>
            ))}
          </ul>

          <div className="relative mt-auto border-t border-white/[0.08] pt-4">
            <div className="mt-2">
              <MagneticButton
                href="/contact"
                onClick={() => onSelect?.(service.title)}
                className="group/cta inline-flex items-center gap-1.5 text-xs font-semibold text-slate-200 transition-colors hover:text-[#B6FF33]"
              >
                <span className="relative">
                  Discuss {service.title}
                  <span className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-[#B6FF33] transition-transform duration-300 group-hover/cta:scale-x-100" />
                </span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 transition-transform duration-300 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5"
                  aria-hidden="true"
                />
              </MagneticButton>
            </div>
          </div>
        </article>
      </TiltCard>
    </motion.div>
  );
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end start"] });
  const orbA = useTransform(scrollYProgress, [0, 1], [-80, 120]);
  const orbB = useTransform(scrollYProgress, [0, 1], [100, -140]);

  // One pointer listener feeds every card its own local cursor position.
  const onGridMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduced || e.pointerType === "touch") return;
    gridRef.current?.querySelectorAll<HTMLElement>(".v8-spot").forEach((el) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - r.left}px`);
      el.style.setProperty("--my", `${e.clientY - r.top}px`);
    });
  };

  return (
    <section
      ref={sectionRef}
      id="services"
      aria-labelledby="services-heading"
      className="relative overflow-hidden bg-[#07090E] py-20 text-white sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-tech-grid-dark opacity-50 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_40%,#000_55%,transparent_100%)]"
      />
      <motion.div
        aria-hidden="true"
        style={{ y: reduced ? 0 : orbA }}
        className="pointer-events-none absolute -top-20 -left-32 h-[28rem] w-[28rem] rounded-full bg-[#2563EB]/20 blur-[120px]"
      />
      <motion.div
        aria-hidden="true"
        style={{ y: reduced ? 0 : orbB }}
        className="pointer-events-none absolute top-1/2 -right-32 h-[26rem] w-[26rem] rounded-full bg-[#B6FF33]/10 blur-[120px]"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 pb-10 lg:flex-row lg:items-end">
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
          {/* animated divider */}
          <motion.div
            aria-hidden="true"
            initial={reduced ? false : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="h-px origin-left bg-gradient-to-r from-[#B6FF33] via-[#38BDF8] to-transparent"
          />
        </Reveal>

        <div
          ref={gridRef}
          onPointerMove={onGridMove}
          className="v8-spot-grid mt-12 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-6"
        >
          {SERVICES.map((service, index) => (
            <ServiceCard key={service.id} service={service} index={index} onSelect={onSelectService} />
          ))}
        </div>
      </div>
    </section>
  );
}
