"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { TESTIMONIALS } from "@/data/site-data";
import { Reveal } from "./MotionPrimitives";

export function TestimonialsSection() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const [announcement, setAnnouncement] = useState("");
  const userInitiatedRef = useRef(false);

  const scrollToSlide = (index: number) => {
    const track = trackRef.current;
    if (!track) return;
    const bounded = (index + TESTIMONIALS.length) % TESTIMONIALS.length;
    const slideEl = track.children[bounded] as HTMLElement | undefined;
    if (!slideEl) return;

    userInitiatedRef.current = true;
    setActiveSlide(bounded);
    track.scrollTo({
      left: slideEl.offsetLeft,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
    setAnnouncement(`Showing testimonial ${bounded + 1} of ${TESTIMONIALS.length}`);
  };

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let rafId = 0;
    const handleScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const slides = Array.from(track.children) as HTMLElement[];
        if (!slides.length) return;
        const center = track.scrollLeft + track.clientWidth / 2;
        let nearestIdx = 0;
        let minDistance = Infinity;
        slides.forEach((slide, idx) => {
          const slideCenter = slide.offsetLeft + slide.offsetWidth / 2;
          const dist = Math.abs(center - slideCenter);
          if (dist < minDistance) {
            minDistance = dist;
            nearestIdx = idx;
          }
        });
        setActiveSlide((prev) => {
          if (prev !== nearestIdx && userInitiatedRef.current) {
            setAnnouncement(
              `Showing testimonial ${nearestIdx + 1} of ${TESTIMONIALS.length}`
            );
          }
          return nearestIdx;
        });
      });
    };

    const markUserTouch = () => {
      userInitiatedRef.current = true;
    };

    track.addEventListener("scroll", handleScroll, { passive: true });
    track.addEventListener("pointerdown", markUserTouch, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      track.removeEventListener("scroll", handleScroll);
      track.removeEventListener("pointerdown", markUserTouch);
    };
  }, []);

  return (
    <section
      aria-labelledby="testimonials-heading"
      aria-roledescription="carousel"
      className="bg-[#F7F8FA] py-20 text-[#0A0D14] sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#2563EB]">
                Client Partnerships
              </p>
              <h2
                id="testimonials-heading"
                className="mt-3 font-display text-3xl font-extrabold tracking-[-0.03em] text-[#0A0D14] sm:text-4xl lg:text-[2.75rem]"
              >
                Good Partnerships. Great Outcomes.
              </h2>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => scrollToSlide(activeSlide - 1)}
                aria-label="Previous testimonial"
                className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-[#D4DAE6] bg-white text-[#0A0D14] transition-colors hover:border-[#0A0D14] hover:bg-[#0A0D14] hover:text-white"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => scrollToSlide(activeSlide + 1)}
                aria-label="Next testimonial"
                className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-[#D4DAE6] bg-white text-[#0A0D14] transition-colors hover:border-[#0A0D14] hover:bg-[#0A0D14] hover:text-white"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </Reveal>

        {/* Scroll-snap slider track */}
        <div
          ref={trackRef}
          tabIndex={0}
          role="group"
          aria-label="Client testimonial slides"
          className="v8-carousel-track mt-10 gap-5 rounded-3xl"
        >
          {TESTIMONIALS.map((item, idx) => (
            <article
              key={item.id}
              role="group"
              aria-roledescription="slide"
              aria-label={`${idx + 1} of ${TESTIMONIALS.length}`}
              className="w-full shrink-0 snap-center rounded-3xl border border-[#E2E6EE] bg-white p-7 shadow-[0_14px_40px_rgba(10,13,20,0.04)] sm:p-10 lg:w-[calc(50%-0.625rem)] lg:snap-start"
            >
              <div className="flex items-center justify-between gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F7F8FA] text-[#2563EB]">
                  <Quote className="h-5 w-5" aria-hidden="true" />
                </div>
                <span className="rounded-full border border-[#E2E6EE] bg-[#F7F8FA] px-3 py-1 font-mono text-[11px] font-medium text-slate-600">
                  {item.focusTag}
                </span>
              </div>

              <blockquote className="mt-6 font-display text-lg font-semibold leading-relaxed text-[#0A0D14] sm:text-xl">
                {item.quote}
              </blockquote>

              <div className="mt-8 flex items-center gap-4 border-t border-[#E2E6EE] pt-6">
                <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border border-[#E2E6EE] bg-slate-100">
                  <Image
                    src={item.avatar}
                    alt={`${item.clientName} portrait placeholder`}
                    fill
                    sizes="48px"
                    className="object-cover"
                  />
                </div>
                <div>
                  <p className="text-sm font-bold text-[#0A0D14]">
                    {item.clientName}
                  </p>
                  <p className="text-xs text-slate-500">
                    {item.role} · {item.companyName}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Accessible slide marker controls (size + color + outline indicator) */}
        <nav
          aria-label="Choose a testimonial slide"
          className="mt-7 flex items-center justify-center gap-2.5"
        >
          {TESTIMONIALS.map((item, idx) => {
            const isCurrent = activeSlide === idx;
            return (
              <button
                key={item.id}
                type="button"
                aria-label={`Go to testimonial ${idx + 1}`}
                aria-current={isCurrent ? "true" : undefined}
                onClick={() => scrollToSlide(idx)}
                className="group relative flex min-h-7 min-w-7 items-center justify-center rounded-full"
              >
                <span
                  aria-hidden="true"
                  className={`block h-2.5 rounded-full transition-all duration-200 ${
                    isCurrent
                      ? "w-8 bg-[#2563EB] ring-2 ring-[#2563EB]/25"
                      : "w-2.5 bg-slate-300 group-hover:bg-slate-400"
                  }`}
                />
              </button>
            );
          })}
        </nav>

        <p className="visually-hidden" role="status" aria-live="polite">
          {announcement}
        </p>
      </div>
    </section>
  );
}
