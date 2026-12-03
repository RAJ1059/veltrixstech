"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, BookOpen, X } from "lucide-react";
import { INSIGHTS, InsightArticle } from "@/data/site-data";
import { Reveal } from "./MotionPrimitives";

export function InsightsSection() {
  const [activeArticle, setActiveArticle] = useState<InsightArticle | null>(null);
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  const openArticle = (article: InsightArticle) => {
    setActiveArticle(article);
    requestAnimationFrame(() => {
      if (dialogRef.current && !dialogRef.current.open) {
        dialogRef.current.showModal();
      }
    });
  };

  const closeArticle = () => {
    if (dialogRef.current?.open) {
      dialogRef.current.close();
    }
    setActiveArticle(null);
  };

  return (
    <section
      id="insights"
      aria-labelledby="insights-heading"
      className="border-t border-[#E2E6EE] bg-white py-20 text-[#0A0D14] sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 border-b border-[#E2E6EE] pb-10 lg:flex-row lg:items-end">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#2563EB]">
                Insights &amp; Perspectives
              </p>
              <h2
                id="insights-heading"
                className="mt-3 font-display text-3xl font-extrabold tracking-[-0.03em] text-[#0A0D14] sm:text-4xl lg:text-[2.85rem]"
              >
                Fresh Perspectives for a Digital World.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-slate-600 sm:text-base">
              Field notes from our strategists, designers, and growth engineers
              on building durable digital momentum.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {INSIGHTS.map((article, idx) => (
            <Reveal key={article.id} delay={idx * 0.07}>
              <article className="group flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-[#E2E6EE] bg-[#F7F8FA] p-4 transition-all duration-300 hover:-translate-y-1 hover:border-[#2563EB]/35 hover:bg-white hover:shadow-[0_20px_50px_rgba(10,13,20,0.07)]">
                <div>
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-[#0E121B]">
                    <Image
                      src={article.image}
                      alt={article.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    />
                  </div>

                  <div className="px-2 pt-5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full border border-[#2563EB]/20 bg-[#2563EB]/10 px-3 py-1 font-mono text-[11px] font-semibold text-[#2563EB]">
                        {article.category}
                      </span>
                      <span className="font-mono text-[11px] text-slate-500">
                        {article.readTime}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-xl font-bold leading-snug tracking-tight text-[#0A0D14]">
                      {article.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                      {article.excerpt}
                    </p>
                  </div>
                </div>

                <div className="mt-6 border-t border-[#E2E6EE] px-2 pt-4">
                  <button
                    type="button"
                    onClick={() => openArticle(article)}
                    className="inline-flex min-h-10 items-center gap-1.5 text-sm font-bold text-[#0A0D14] transition-colors hover:text-[#2563EB]"
                  >
                    <span>Read More</span>
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Native Accessible Article Reader Modal */}
      <dialog
        ref={dialogRef}
        aria-labelledby="insight-dialog-title"
        onClick={(e) => {
          if (e.target === dialogRef.current) closeArticle();
        }}
        onClose={() => setActiveArticle(null)}
        className="v8-dialog"
      >
        {activeArticle && (
          <div className="p-6 sm:p-8">
            <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
              <div>
                <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[#38BDF8]">
                  <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                  {activeArticle.category} · {activeArticle.readTime}
                </span>
                <h3
                  id="insight-dialog-title"
                  className="mt-2 font-display text-2xl font-bold leading-snug text-white"
                >
                  {activeArticle.title}
                </h3>
              </div>
              <button
                type="button"
                autoFocus
                onClick={closeArticle}
                aria-label="Close article reader"
                className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-xl border border-white/15 bg-white/[0.04] text-white transition-colors hover:bg-white/10"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative mt-6 aspect-[16/9] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#07090E]">
              <Image
                src={activeArticle.image}
                alt={activeArticle.imageAlt}
                fill
                sizes="(max-width: 768px) 92vw, 44rem"
                className="object-cover"
              />
            </div>

            <div className="mt-6 space-y-4 text-sm leading-relaxed text-slate-300 sm:text-base">
              {activeArticle.fullBody.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
