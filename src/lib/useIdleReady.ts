"use client";

import { useEffect, useState } from "react";

/**
 * Becomes true once the page has fully loaded and the browser is idle (plus an
 * optional extra delay). Used to keep heavy visuals (three.js, GSAP) off the
 * critical path so Largest Contentful Paint and Total Blocking Time stay low.
 */
export function useIdleReady(extraDelayMs = 0): boolean {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    let timer: ReturnType<typeof setTimeout> | undefined;
    let idle: number | undefined;

    const schedule = () => {
      timer = setTimeout(() => {
        const go = () => {
          if (!cancelled) setReady(true);
        };
        if ("requestIdleCallback" in window) idle = window.requestIdleCallback(go, { timeout: 3000 });
        else go();
      }, extraDelayMs);
    };

    if (document.readyState === "complete") schedule();
    else window.addEventListener("load", schedule, { once: true });

    return () => {
      cancelled = true;
      window.removeEventListener("load", schedule);
      if (timer) clearTimeout(timer);
      if (idle !== undefined && "cancelIdleCallback" in window) window.cancelIdleCallback(idle);
    };
  }, [extraDelayMs]);

  return ready;
}
