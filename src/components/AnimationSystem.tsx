"use client";

import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";
import { setLenis } from "@/lib/lenis";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

const EASE = "power4.out";

/**
 * Single, global GSAP + Lenis system. Renders nothing.
 * - One Lenis instance driven by the GSAP ticker (no duplicate rAF loops).
 * - Scroll animations target existing DOM (headings, images, cards) so no
 *   section markup or content had to change.
 * - Everything lives in gsap.matchMedia() so it reverts cleanly and adapts
 *   to desktop / mobile / reduced-motion.
 */
export default function AnimationSystem() {
  useGSAP(() => {
    const mm = gsap.matchMedia();

    mm.add(
      {
        motionOK: "(prefers-reduced-motion: no-preference)",
        desktop: "(min-width: 1024px)",
        finePointer: "(pointer: fine)",
      },
      (ctx) => {
        const { motionOK, desktop, finePointer } = ctx.conditions as {
          motionOK: boolean;
          desktop: boolean;
          finePointer: boolean;
        };
        if (!motionOK) return;

        /* ---------- Lenis (desktop pointer devices only; touch stays native) ---------- */
        let lenis: Lenis | null = null;
        let tick: ((t: number) => void) | null = null;
        if (finePointer) {
          lenis = new Lenis({
            lerp: 0.12,
            wheelMultiplier: 1,
            anchors: true, // honours the page's scroll-padding-top
            autoRaf: false,
            // Native dialogs (project / article / legal modals) keep their own scroll.
            prevent: (node) => Boolean(node.closest("dialog")),
          });
          lenis.on("scroll", ScrollTrigger.update);
          tick = (t: number) => lenis!.raf(t * 1000);
          gsap.ticker.add(tick);
          gsap.ticker.lagSmoothing(0);
          setLenis(lenis);
        }

        /* ---------- Section headings: masked line reveal ---------- */
        gsap.utils.toArray<HTMLElement>("main section h2").forEach((h) => {
          SplitText.create(h, {
            type: "lines",
            mask: "lines",
            autoSplit: true,
            onSplit: (self) =>
              gsap.from(self.lines, {
                yPercent: 110,
                duration: 1,
                ease: EASE,
                stagger: 0.09,
                scrollTrigger: { trigger: h, start: "top 88%", once: true },
              }),
          });
        });

        /* ---------- Images: clip-path unveil + settle zoom ---------- */
        gsap.utils.toArray<HTMLImageElement>("main section img").forEach((img) => {
          if (img.closest(".rounded-full")) return; // avatars
          const frame = img.parentElement as HTMLElement | null;
          if (!frame) return;
          const tl = gsap.timeline({
            scrollTrigger: { trigger: frame, start: "top 88%", once: true },
          });
          tl.from(frame, {
            clipPath: "inset(0 0 100% 0)",
            duration: 1.2,
            ease: "power4.inOut",
            clearProps: "clipPath",
          });
          // The About image owns its transform for parallax; skip the settle-zoom there.
          if (!img.src.includes("about-visual")) {
            tl.from(
              img,
              { scale: 1.18, duration: 1.6, ease: "power3.out", clearProps: "transform" },
              0
            );
          }
        });

        /* ---------- About image parallax (desktop only) ---------- */
        if (desktop) {
          const about = document.querySelector<HTMLImageElement>(
            'img[src*="about-visual"]'
          );
          if (about?.parentElement) {
            // Wait for the unveil to hand back its transform before scrubbing.
            gsap.fromTo(
              about,
              { yPercent: -6, scale: 1.14 },
              {
                yPercent: 6,
                ease: "none",
                scrollTrigger: {
                  trigger: about.parentElement,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: 0.6,
                },
              }
            );
          }

          /* Hero content drifts + softens as you scroll away. */
          const heroInner = document.querySelector<HTMLElement>("#home > div.relative");
          if (heroInner) {
            gsap.to(heroInner, {
              yPercent: 8,
              opacity: 0.35,
              ease: "none",
              scrollTrigger: {
                trigger: "#home",
                start: "top top",
                end: "bottom top",
                scrub: true,
              },
            });
          }
        }

        /* ---------- Testimonial slides: staggered entrance ---------- */
        const slides = gsap.utils.toArray<HTMLElement>('[aria-roledescription="slide"]');
        if (slides.length) {
          gsap.from(slides, {
            y: 40,
            opacity: 0,
            duration: 0.9,
            ease: EASE,
            stagger: 0.12,
            clearProps: "transform,opacity",
            scrollTrigger: { trigger: slides[0].parentElement, start: "top 85%", once: true },
          });
        }

        /* ---------- Footer reveal ---------- */
        const cols = gsap.utils.toArray<HTMLElement>("footer .grid > div");
        if (cols.length) {
          gsap.from(cols, {
            y: 36,
            opacity: 0,
            duration: 0.9,
            ease: EASE,
            stagger: 0.1,
            clearProps: "transform,opacity",
            scrollTrigger: { trigger: "footer", start: "top 88%", once: true },
          });
        }

        // Layout shifts after fonts/images load would misplace triggers.
        const refresh = () => ScrollTrigger.refresh();
        window.addEventListener("load", refresh);
        document.fonts?.ready.then(refresh);

        return () => {
          window.removeEventListener("load", refresh);
          if (tick) gsap.ticker.remove(tick);
          gsap.ticker.lagSmoothing(500, 33);
          lenis?.destroy();
          setLenis(null);
        };
      }
    );

    return () => mm.revert();
  });

  return null;
}
