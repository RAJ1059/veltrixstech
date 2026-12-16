"use client";
import { useId } from "react";
export function Chart({ alternate = false }: { alternate?: boolean }) {
  const id = useId();
  return (
    <svg
      className="lab-chart"
      viewBox="0 0 600 170"
      role="img"
      aria-label={
        alternate
          ? "Sample revenue for previous period"
          : "Sample revenue for current period"
      }
    >
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="currentColor" stopOpacity=".28" />
          <stop offset="1" stopColor="currentColor" stopOpacity="0" />
        </linearGradient>
      </defs>
      {[30, 70, 110, 150].map((y) => (
        <line
          key={y}
          x1="0"
          x2="600"
          y1={y}
          y2={y}
          stroke="currentColor"
          opacity=".1"
        />
      ))}
      <path
        d={
          alternate
            ? "M0 140 L50 120 L100 130 L150 90 L200 110 L250 70 L300 90 L350 60 L400 70 L450 40 L500 60 L550 30 L600 45"
            : "M0 140 L40 135 L80 145 L120 110 L160 120 L200 80 L240 95 L280 70 L320 85 L360 40 L400 60 L440 35 L480 45 L520 15 L560 25 L600 5"
        }
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path
        d={
          alternate
            ? "M0 140 L50 120 L100 130 L150 90 L200 110 L250 70 L300 90 L350 60 L400 70 L450 40 L500 60 L550 30 L600 45 V170 H0Z"
            : "M0 140 L40 135 L80 145 L120 110 L160 120 L200 80 L240 95 L280 70 L320 85 L360 40 L400 60 L440 35 L480 45 L520 15 L560 25 L600 5 V170 H0Z"
        }
        fill={`url(#${id})`}
      />
    </svg>
  );
}
