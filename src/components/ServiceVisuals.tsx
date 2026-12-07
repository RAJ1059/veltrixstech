"use client";

import React from "react";
import { Heart, MessageCircle, Share2, Sparkles, ThumbsUp } from "lucide-react";
import { useReducedMotion } from "motion/react";

const LIME = "#B6FF33";
const CYAN = "#38BDF8";
const BLUE = "#3B82F6";

/** Shared frame: dark panel + faint grid, so every visual sits in the same world. */
function Frame({ children }: { children: React.ReactNode }) {
  return (
    <div
      aria-hidden="true"
      className="v-keep-dark bg-tech-grid-dark relative h-40 w-full overflow-hidden rounded-xl border border-white/[0.08] bg-[#07090E]/90 [background-size:28px_28px] sm:h-44"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,#07090E_100%)]" />
      {children}
    </div>
  );
}

const Svg = ({ children }: { children: React.ReactNode }) => (
  <svg viewBox="0 0 400 160" className="absolute inset-0 mx-auto h-full w-full" preserveAspectRatio="xMidYMid meet">
    {children}
  </svg>
);

/** 01 — channels flow into a hub, results rise out of it. */
function DigitalMarketing({ still }: { still: boolean }) {
  const sources = [
    { y: 30, c: LIME },
    { y: 80, c: CYAN },
    { y: 130, c: BLUE },
  ];
  return (
    <Frame>
      <Svg>
        {sources.map((s, i) => {
          const d = `M40 ${s.y} C 120 ${s.y}, 130 80, 190 80`;
          return (
            <g key={i}>
              <path d={d} fill="none" stroke={s.c} strokeOpacity="0.35" strokeDasharray="3 4" />
              <circle cx="40" cy={s.y} r="7" fill="#0E121B" stroke={s.c} strokeWidth="2" />
              {!still && (
                <circle r="3.5" fill={s.c}>
                  <animateMotion dur="2.6s" begin={`${i * 0.7}s`} repeatCount="indefinite" path={d} />
                </circle>
              )}
            </g>
          );
        })}
        <circle cx="200" cy="80" r="26" fill="none" stroke={LIME} strokeOpacity="0.5" className="sv-pulse" />
        <circle cx="200" cy="80" r="16" fill={LIME} fillOpacity="0.18" stroke={LIME} strokeWidth="2" />
        <circle cx="200" cy="80" r="5" fill={LIME} />
        <path d="M216 80 H 270" stroke={LIME} strokeOpacity="0.5" />
        {[0, 1, 2, 3].map((i) => (
          <rect key={i} x={282 + i * 24} y={110 - (i + 1) * 20} width="14" height={(i + 1) * 20} rx="3" fill={i === 3 ? LIME : CYAN} fillOpacity={i === 3 ? 1 : 0.55} className="sv-grow" style={{ animationDelay: `${i * 0.18}s`, transformOrigin: `${289 + i * 24}px 110px` }} />
        ))}
      </Svg>
    </Frame>
  );
}

/** 02 — a growth curve that draws itself, with a travelling marker. */
function Seo({ still }: { still: boolean }) {
  const d = "M20 130 C 70 125, 90 100, 130 96 S 190 70, 230 60 S 310 30, 380 18";
  return (
    <Frame>
      <Svg>
        <defs>
          <linearGradient id="sv-seo-a" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={LIME} stopOpacity="0.3" />
            <stop offset="1" stopColor={LIME} stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d={`${d} L380 150 L20 150 Z`} fill="url(#sv-seo-a)" className="sv-fade" />
        <path d={d} fill="none" stroke={LIME} strokeWidth="3" strokeLinecap="round" pathLength="1" className="sv-draw" />
        {!still && (
          <g>
            <circle r="10" fill={LIME} fillOpacity="0.25">
              <animateMotion dur="4s" repeatCount="indefinite" path={d} keyPoints="0;1;1" keyTimes="0;0.85;1" calcMode="linear" />
            </circle>
            <circle r="4.5" fill={LIME}>
              <animateMotion dur="4s" repeatCount="indefinite" path={d} keyPoints="0;1;1" keyTimes="0;0.85;1" calcMode="linear" />
            </circle>
          </g>
        )}
      </Svg>
    </Frame>
  );
}

/** 03 — reactions floating up. */
function Social() {
  const items = [
    { I: Heart, x: "14%", d: "0s", c: "#fb7185" },
    { I: MessageCircle, x: "32%", d: "0.9s", c: CYAN },
    { I: ThumbsUp, x: "50%", d: "1.7s", c: BLUE },
    { I: Share2, x: "68%", d: "0.4s", c: LIME },
    { I: Sparkles, x: "84%", d: "1.3s", c: "#fbbf24" },
  ];
  return (
    <Frame>
      {items.map(({ I, x, d, c }, i) => (
        <span key={i} className="sv-rise absolute bottom-0 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-[#0E121B]" style={{ left: x, animationDelay: d, color: c }}>
          <I className="h-4 w-4" />
        </span>
      ))}
    </Frame>
  );
}

/** 04 — radar sweep with blips. */
function Performance() {
  const blips = [
    { x: 250, y: 55, d: "0.3s" },
    { x: 165, y: 105, d: "1.4s" },
    { x: 228, y: 112, d: "2.2s" },
  ];
  return (
    <Frame>
      <Svg>
        <defs>
          <linearGradient id="sv-sweep" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor={LIME} stopOpacity="0" />
            <stop offset="1" stopColor={LIME} stopOpacity="0.5" />
          </linearGradient>
        </defs>
        {[28, 52, 76].map((r) => (
          <circle key={r} cx="200" cy="80" r={r} fill="none" stroke={CYAN} strokeOpacity="0.25" />
        ))}
        <path d="M120 80 H280 M200 4 V156" stroke={CYAN} strokeOpacity="0.2" />
        <g className="sv-spin" style={{ transformOrigin: "200px 80px" }}>
          <path d="M200 80 L 276 80 A76 76 0 0 0 253.7 26.3 Z" fill="url(#sv-sweep)" />
          <path d="M200 80 L 276 80" stroke={LIME} strokeWidth="2" />
        </g>
        {blips.map((b, i) => (
          <g key={i}>
            <circle cx={b.x} cy={b.y} r="3.5" fill={LIME} />
            <circle cx={b.x} cy={b.y} r="3.5" fill="none" stroke={LIME} className="sv-ping" style={{ animationDelay: b.d, transformOrigin: `${b.x}px ${b.y}px` }} />
          </g>
        ))}
      </Svg>
    </Frame>
  );
}

/** 05 — a page that builds itself, with a roaming cursor. */
function Web() {
  const block = "sv-build rounded bg-white/[0.12]";
  return (
    <Frame>
      <div className="absolute inset-x-[16%] inset-y-3 overflow-hidden rounded-lg border border-white/12 bg-[#0E121B]">
        <div className="flex items-center gap-1 border-b border-white/10 px-2.5 py-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-white/25" />
          <span className="h-1.5 w-1.5 rounded-full bg-white/25" />
          <span className="h-1.5 w-1.5 rounded-full" style={{ background: LIME }} />
          <span className="ml-2 h-1.5 w-24 rounded bg-white/10" />
        </div>
        <div className="space-y-2 p-2.5">
          <div className={`${block} h-9 !bg-gradient-to-r from-[#2563EB]/60 to-[#38BDF8]/30`} style={{ animationDelay: "0s" }} />
          <div className="grid grid-cols-3 gap-2">
            {[0.5, 0.8, 1.1].map((d) => (
              <div key={d} className={`${block} h-8`} style={{ animationDelay: `${d}s` }} />
            ))}
          </div>
          <div className={`${block} h-2 w-2/3`} style={{ animationDelay: "1.4s" }} />
          <div className="sv-build h-5 w-20 rounded-full" style={{ background: LIME, animationDelay: "1.7s" }} />
        </div>
        <svg className="sv-cursor absolute top-0 left-0 h-4 w-4" viewBox="0 0 16 16" fill="#fff">
          <path d="M2 1l11 6-5 1.5L6 14z" />
        </svg>
      </div>
    </Frame>
  );
}

/** 06 — brand shapes morphing and blending. */
function Branding() {
  return (
    <Frame>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="sv-morph absolute h-24 w-24 -translate-x-8 bg-[#B6FF33]/80 mix-blend-screen" />
        <span className="sv-morph absolute h-24 w-24 translate-x-8 bg-[#38BDF8]/80 mix-blend-screen" style={{ animationDelay: "-3s" }} />
        <span className="sv-morph absolute h-24 w-24 translate-y-6 bg-[#2563EB]/90 mix-blend-screen" style={{ animationDelay: "-6s" }} />
      </div>
      <div className="absolute inset-x-0 bottom-2 flex justify-center gap-1.5">
        {[LIME, CYAN, BLUE, "#ffffff", "#0E121B"].map((c, i) => (
          <span key={i} className="h-2.5 w-2.5 rounded-full border border-white/20" style={{ background: c }} />
        ))}
      </div>
    </Frame>
  );
}

/** 07 — copy that writes itself, caret blinking. */
function Content() {
  const lines = ["70%", "92%", "58%", "84%", "40%"];
  return (
    <Frame>
      <div className="absolute inset-x-[14%] inset-y-4 space-y-2.5">
        <div className="sv-write h-3 rounded bg-gradient-to-r from-[#B6FF33] to-[#38BDF8]" style={{ ["--w" as string]: "46%", animationDelay: "0s" }} />
        {lines.map((w, i) => (
          <div key={i} className="sv-write h-1.5 rounded bg-white/20" style={{ ["--w" as string]: w, animationDelay: `${0.5 + i * 0.45}s` }} />
        ))}
        <span className="sv-caret inline-block h-3 w-[2px] translate-y-0.5 bg-[#B6FF33]" />
      </div>
    </Frame>
  );
}

/** 08 — a small neural network passing signals. */
function Ai({ still }: { still: boolean }) {
  const cols = [
    [35, 80, 125],
    [25, 60, 100, 135],
    [55, 105],
  ];
  const xs = [60, 200, 340];
  const lines: { d: string; k: number }[] = [];
  cols.forEach((col, ci) => {
    if (ci === cols.length - 1) return;
    col.forEach((y1) =>
      cols[ci + 1].forEach((y2) => lines.push({ d: `M${xs[ci]} ${y1} L${xs[ci + 1]} ${y2}`, k: lines.length }))
    );
  });
  return (
    <Frame>
      <Svg>
        {lines.map((l) => (
          <g key={l.k}>
            <path d={l.d} stroke={CYAN} strokeOpacity="0.22" />
            {!still && l.k % 2 === 0 && (
              <circle r="2.6" fill={LIME}>
                <animateMotion dur="2.2s" begin={`${(l.k % 7) * 0.3}s`} repeatCount="indefinite" path={l.d} />
              </circle>
            )}
          </g>
        ))}
        {cols.map((col, ci) =>
          col.map((y, i) => (
            <circle key={`${ci}-${i}`} cx={xs[ci]} cy={y} r="8" fill="#0E121B" stroke={ci === 2 ? LIME : CYAN} strokeWidth="2" className="sv-node" style={{ animationDelay: `${(ci * 3 + i) * 0.22}s`, transformOrigin: `${xs[ci]}px ${y}px` }} />
          ))
        )}
      </Svg>
    </Frame>
  );
}

export function ServiceVisual({ id }: { id: string }) {
  const still = Boolean(useReducedMotion());
  switch (id) {
    case "digital-marketing":
      return <DigitalMarketing still={still} />;
    case "seo":
      return <Seo still={still} />;
    case "social-media":
      return <Social />;
    case "performance-marketing":
      return <Performance />;
    case "web-design-dev":
      return <Web />;
    case "branding-creative":
      return <Branding />;
    case "content-marketing":
      return <Content />;
    case "ai-automation":
      return <Ai still={still} />;
    default:
      return null;
  }
}
