"use client";

import React, { useRef, useSyncExternalStore } from "react";
import dynamic from "next/dynamic";
import {
  MotionValue,
  motion,
  useInView,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "motion/react";
import { PROCESS_STEPS } from "@/data/site-data";
import { STAGES, easeProgress, pathY } from "@/lib/ascent";

// three.js is heavy: load only when this section is about to be seen.
const AscentScene = dynamic(() => import("./AscentScene"), { ssr: false });

/** True on desktop widths when the user has not asked for reduced motion. */
function useCinematic() {
  return useSyncExternalStore(
    (cb) => {
      const a = window.matchMedia("(min-width: 1024px)");
      const b = window.matchMedia("(prefers-reduced-motion: reduce)");
      a.addEventListener("change", cb);
      b.addEventListener("change", cb);
      return () => {
        a.removeEventListener("change", cb);
        b.removeEventListener("change", cb);
      };
    },
    () =>
      window.matchMedia("(min-width: 1024px)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false
  );
}

/** Writes a derived value straight into the DOM so scrolling never re-renders React. */
function Readout({ label, progress, format }: { label: string; progress: MotionValue<number>; format: (p: number) => string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useMotionValueEvent(progress, "change", (p) => {
    if (ref.current) ref.current.textContent = format(p);
  });
  return (
    <div className="flex items-baseline justify-between gap-6 border-b border-white/10 py-2">
      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-400">{label}</span>
      <span ref={ref} className="font-mono text-sm font-semibold tabular-nums text-[#B6FF33]">
        {format(0)}
      </span>
    </div>
  );
}

const pad = (n: number, l = 2) => String(n).padStart(l, "0");
const stageOf = (p: number) => Math.min(STAGES - 1, Math.floor(p * STAGES));

function StageOverlay({ index, progress }: { index: number; progress: MotionValue<number> }) {
  const s = PROCESS_STEPS[index];
  const a = index / STAGES;
  const b = (index + 1) / STAGES;
  const f = 0.045;
  const first = index === 0;
  const last = index === STAGES - 1;
  const inputs = first ? [0, b - f, b] : last ? [a, a + f, 1] : [a, a + f, b - f, b];
  const opacity = useTransform(progress, inputs, first ? [1, 1, 0] : last ? [0, 1, 1] : [0, 1, 1, 0]);
  const y = useTransform(progress, inputs, first ? [0, 0, -40] : last ? [48, 0, 0] : [48, 0, 0, -40]);
  const blur = useTransform(progress, inputs, first ? [0, 0, 8] : last ? [8, 0, 0] : [8, 0, 0, 8]);
  const filter = useTransform(blur, (v) => `blur(${v}px)`);

  return (
    <motion.div style={{ opacity, y, filter }} className="absolute bottom-[14svh] left-0 max-w-xl will-change-transform">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#38BDF8]">
        Phase {s.step} · {s.cadence}
      </p>
      <p className="mt-3 font-display text-6xl font-extrabold leading-none tracking-[-0.04em] text-white xl:text-7xl">
        {s.title}
      </p>
      <p className="mt-5 max-w-md text-base leading-relaxed text-slate-300">{s.summary}</p>
      <ul className="mt-5 flex flex-wrap gap-2">
        {s.outputs.map((o) => (
          <li key={o} className="rounded-md border border-white/12 bg-[#07090E]/70 px-2.5 py-1 text-xs text-slate-200">
            {o}
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

export function AscentSection() {
  const ref = useRef<HTMLElement>(null);
  const cinematic = useCinematic();
  const near = useInView(ref, { margin: "100% 0px 100% 0px", once: true });
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  // On mobile / reduced motion there is no pinning: show one fixed, still frame.
  const staticProgress = useMotionValue(0.5);
  const progress = cinematic ? scrollYProgress : staticProgress;

  const barScale = useTransform(scrollYProgress, [0, 0.05, 0.95, 1], [0, 1, 1, 0]);
  const hintOpacity = useTransform(scrollYProgress, [0, 0.04], [1, 0]);
  const railFill = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section
      ref={ref}
      id="ascent"
      aria-label="Our growth process, from discovery to scale"
      className={`relative bg-[#07090E] text-white ${cinematic ? "h-[520svh]" : ""}`}
    >
      <div className={`${cinematic ? "sticky top-0 h-svh" : "relative h-[72svh] min-h-[420px]"} overflow-hidden`}>
        {near && (
          <AscentScene progress={progress} fixed={cinematic ? undefined : 0.55} />
        )}

        {/* vignette keeps text legible over the terrain */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(7,9,14,0.75)_100%),linear-gradient(to_right,rgba(7,9,14,0.75),transparent_55%)]"
        />

        {cinematic ? (
          <>
            {/* letterbox bars */}
            <motion.div aria-hidden="true" style={{ scaleY: barScale }} className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[7svh] origin-top bg-[#05070B]" />
            <motion.div aria-hidden="true" style={{ scaleY: barScale }} className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[7svh] origin-bottom bg-[#05070B]" />

            <div className="absolute inset-0 z-10 mx-auto flex max-w-7xl flex-col justify-between px-8 py-[11svh]">
              {/* HUD */}
              <div className="flex items-start justify-between">
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#B6FF33]">Our Approach / Growth Process</p>
                  <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.16em] text-slate-400">VeltrixsTech · Ascent</p>
                </div>
                <div className="w-60 rounded-xl border border-white/12 bg-[#07090E]/70 px-4 py-2 backdrop-blur-sm">
                  <Readout label="Phase" progress={scrollYProgress} format={(p) => `${pad(stageOf(p) + 1)} / ${pad(STAGES)}`} />
                  <Readout label="Stage" progress={scrollYProgress} format={(p) => PROCESS_STEPS[stageOf(p)].title.toUpperCase()} />
                  <Readout label="Elevation" progress={scrollYProgress} format={(p) => `${Math.round(pathY(easeProgress(p)) * 100).toLocaleString("en-US")} M`} />
                  <Readout label="Progress" progress={scrollYProgress} format={(p) => `${pad(Math.round(p * 100), 3)} %`} />
                </div>
              </div>

              {/* stages */}
              <div className="relative h-0 flex-1">
                {PROCESS_STEPS.map((_, i) => (
                  <StageOverlay key={i} index={i} progress={scrollYProgress} />
                ))}
              </div>

              {/* rail + hint */}
              <div className="flex items-center gap-5">
                <div className="relative h-px flex-1 bg-white/15">
                  <motion.div style={{ width: railFill }} className="absolute inset-y-0 left-0 h-px bg-gradient-to-r from-[#38BDF8] to-[#B6FF33]" />
                  {PROCESS_STEPS.map((s, i) => (
                    <span key={s.step} className="absolute -top-1 h-2 w-px bg-white/40" style={{ left: `${((i + 0.5) / STAGES) * 100}%` }} />
                  ))}
                </div>
                <motion.span style={{ opacity: hintOpacity }} className="font-mono text-[11px] uppercase tracking-[0.2em] text-slate-300">
                  Scroll to climb ↓
                </motion.span>
              </div>
            </div>
          </>
        ) : (
          <div className="relative z-10 flex h-full flex-col justify-end px-5 pb-8 sm:px-8">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#B6FF33]">Our Approach / Growth Process</p>
            <p className="mt-2 font-display text-3xl font-extrabold tracking-[-0.03em]">Four phases. One ascent.</p>
          </div>
        )}
      </div>

      {!cinematic && (
        <ol className="mx-auto grid max-w-7xl gap-3 px-5 py-8 sm:grid-cols-2 sm:px-8">
          {PROCESS_STEPS.map((s) => (
            <li key={s.step} className="rounded-2xl border border-white/10 bg-[#0E121B] p-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#38BDF8]">
                Phase {s.step} · {s.cadence}
              </p>
              <p className="mt-2 font-display text-xl font-bold">{s.title}</p>
              <p className="mt-1.5 text-sm text-slate-300">{s.summary}</p>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}
