"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Layers, X } from "lucide-react";
import { PORTFOLIO_PROJECTS, PortfolioProject } from "@/data/site-data";
import { Reveal } from "./MotionPrimitives";

export function PortfolioSection() {
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(
    null
  );
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  const openProjectModal = (project: PortfolioProject) => {
    setSelectedProject(project);
    requestAnimationFrame(() => {
      if (dialogRef.current && !dialogRef.current.open) {
        dialogRef.current.showModal();
      }
    });
  };

  const closeModal = () => {
    if (dialogRef.current?.open) {
      dialogRef.current.close();
    }
    setSelectedProject(null);
  };

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="bg-[#07090E] py-20 text-white sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-10 lg:flex-row lg:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#B6FF33]">
                Portfolio / Featured Work
              </p>
              <h2
                id="work-heading"
                className="mt-3 font-display text-3xl font-extrabold tracking-[-0.03em] text-white sm:text-4xl lg:text-[2.85rem]"
              >
                Ideas Into Impact.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-slate-300 sm:text-base">
              Curated showcase placeholders ready for live client case studies—
              spanning brand systems, conversion websites, and full-funnel
              launches.
            </p>
          </div>
        </Reveal>

        {/* Editorial Asymmetrical Bento Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {PORTFOLIO_PROJECTS.map((project, idx) => {
            const colSpan =
              project.span === "full"
                ? "lg:col-span-12"
                : project.span === "wide"
                  ? "lg:col-span-7"
                  : "lg:col-span-5";
            const imageAspect =
              project.span === "full"
                ? "aspect-[16/10] lg:aspect-[21/8]"
                : project.span === "wide"
                  ? "aspect-[16/10]"
                : "aspect-[16/10]";

            return (
              <Reveal
                key={project.id}
                delay={idx * 0.06}
                className={colSpan}
              >
                <article className="group flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-[#0E121B] p-4 transition-all duration-300 hover:border-white/25 sm:p-5">
                  <div>
                    <div
                      className={`relative w-full overflow-hidden rounded-2xl bg-[#07090E] ${imageAspect}`}
                    >
                      <Image
                        src={project.image}
                        alt={project.imageAlt}
                        fill
                        sizes={
                          project.span !== "narrow"
                            ? "(max-width: 1024px) 100vw, 58vw"
                            : "(max-width: 1024px) 100vw, 42vw"
                        }
                        className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07090E]/65 via-transparent to-transparent" />
                      <span className="absolute top-3.5 left-3.5 rounded-full border border-white/15 bg-[#07090E]/80 px-3 py-1 font-mono text-[11px] font-medium text-slate-200 backdrop-blur-md">
                        {project.industry}
                      </span>
                    </div>

                    <div className="px-1 pt-5">
                      <h3 className="font-display text-xl font-bold tracking-tight text-white sm:text-2xl">
                        {project.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                        {project.description}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] px-1 pt-4">
                    <div className="flex flex-wrap gap-2">
                      {project.scope.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-slate-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => openProjectModal(project)}
                      className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-semibold text-white transition-colors hover:border-[#B6FF33] hover:bg-[#B6FF33] hover:text-[#07090E]"
                    >
                      <span>View Project</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>

      {/* Native Accessible Case Study Preview Modal */}
      <dialog
        ref={dialogRef}
        aria-labelledby="project-dialog-title"
        onClick={(e) => {
          if (e.target === dialogRef.current) closeModal();
        }}
        onClose={() => setSelectedProject(null)}
        className="v8-dialog"
      >
        {selectedProject && (
          <div className="p-6 sm:p-8">
            <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
              <div>
                <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[#B6FF33]">
                  <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                  {selectedProject.industry} · Placeholder Case Study
                </span>
                <h3
                  id="project-dialog-title"
                  className="mt-2 font-display text-2xl font-bold text-white"
                >
                  {selectedProject.title}
                </h3>
              </div>
              <button
                type="button"
                autoFocus
                onClick={closeModal}
                aria-label="Close project preview"
                className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-xl border border-white/15 bg-white/[0.04] text-white transition-colors hover:bg-white/10"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative mt-6 aspect-[16/9] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#07090E]">
              <Image
                src={selectedProject.image}
                alt={selectedProject.imageAlt}
                fill
                sizes="(max-width: 768px) 92vw, 44rem"
                className="object-cover"
              />
            </div>

            <p className="mt-6 text-sm leading-relaxed text-slate-300 sm:text-base">
              {selectedProject.deliverableSummary}
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
              <div className="flex flex-wrap gap-2">
                {selectedProject.scope.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 font-mono text-xs text-slate-200"
                  >
                    {item}
                  </span>
                ))}
              </div>
              {selectedProject.url && (
                <a
                  href={selectedProject.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:border-[#B6FF33] hover:text-[#B6FF33]"
                >
                  <span>Visit live site</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
              <a
                href="/contact"
                onClick={closeModal}
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#B6FF33] px-5 py-2.5 text-sm font-semibold text-[#07090E] transition-colors hover:bg-[#c8ff61]"
              >
                <span>Start Similar Project</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
