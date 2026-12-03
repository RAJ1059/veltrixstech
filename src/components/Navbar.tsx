"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { motion } from "motion/react";
import { NAV_ITEMS } from "@/data/site-data";
import { BrandLogo } from "./BrandLogo";
import { MagneticButton } from "./MagneticButton";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>("home");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-35% 0px -50% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const openDrawer = () => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (!dialog.open) {
      dialog.showModal();
      setDrawerOpen(true);
    }
  };

  const closeDrawer = () => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (dialog.open) {
      dialog.close();
    }
    setDrawerOpen(false);
  };

  const handleDialogClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    if (e.target === dialogRef.current) {
      closeDrawer();
    }
  };

  return (
    <motion.header
      initial={{ y: -72, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, delay: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className={`sticky top-0 z-50 w-full transition-[background-color,border-color,padding] duration-300 ${
        scrolled
          ? "bg-[#07090E]/88 backdrop-blur-xl border-b border-white/10 py-3"
          : "bg-[#07090E]/70 backdrop-blur-md border-b border-white/[0.06] py-4"
      }`}
    >
      <a
        href="#main-content"
        className="visually-hidden focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-lg focus:bg-[#B6FF33] focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-[#07090E]"
      >
        Skip to main content
      </a>

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
        <a
          href="#home"
          aria-label="VeltrixsTech home"
          className="inline-flex items-center rounded-lg py-1 transition-opacity hover:opacity-90"
        >
          <BrandLogo variant="dark" />
        </a>

        <nav aria-label="Primary" className="hidden lg:flex items-center">
          <ul className="flex items-center gap-1 rounded-full border border-white/10 bg-[#0E121B]/80 p-1.5">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    aria-current={isActive ? "location" : undefined}
                    className={`group/nav relative inline-flex items-center px-3.5 py-2 text-sm font-medium rounded-full transition-colors duration-200 ${
                      isActive
                        ? "bg-white/10 text-white"
                        : "text-slate-300 hover:text-white hover:bg-white/[0.05]"
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-indicator"
                        aria-hidden="true"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        className="absolute bottom-1 left-1/2 h-0.5 w-4 -translate-x-1/2 rounded-full bg-[#B6FF33]"
                      />
                    )}
                    {!isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute bottom-1 left-1/2 h-0.5 w-4 -translate-x-1/2 origin-center scale-x-0 rounded-full bg-white/50 transition-transform duration-300 ease-out group-hover/nav:scale-x-100"
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden sm:inline-flex">
            <MagneticButton
              href="#contact"
              className="group inline-flex min-h-10 items-center gap-2 rounded-full bg-[#B6FF33] px-5 py-2 text-sm font-semibold text-[#07090E] shadow-[0_0_24px_rgba(182,255,51,0.22)] transition-all duration-200 hover:bg-[#c8ff61] hover:shadow-[0_0_32px_rgba(182,255,51,0.38)]"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </MagneticButton>
          </div>

          <button
            type="button"
            onClick={openDrawer}
            aria-label="Open navigation menu"
            aria-expanded={drawerOpen}
            aria-controls="v8-mobile-nav-dialog"
            className="inline-flex lg:hidden min-h-11 min-w-11 items-center justify-center rounded-xl border border-white/12 bg-white/[0.04] text-white transition-colors hover:bg-white/10"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Native top-layer modal drawer for responsive mobile navigation */}
      <dialog
        ref={dialogRef}
        id="v8-mobile-nav-dialog"
        aria-label="Mobile navigation"
        onClick={handleDialogClick}
        onClose={() => setDrawerOpen(false)}
        className="v8-mobile-drawer"
      >
        <div className="flex h-full flex-col justify-between p-6">
          <div>
            <div className="flex items-center justify-between border-b border-white/10 pb-5">
              <BrandLogo variant="dark" />
              <button
                type="button"
                autoFocus
                onClick={closeDrawer}
                aria-label="Close navigation menu"
                className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-xl border border-white/12 bg-white/[0.04] text-white transition-colors hover:bg-white/10"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile primary" className="mt-8">
              <ul className="flex flex-col gap-2">
                {NAV_ITEMS.map((item, idx) => {
                  const isActive = activeId === item.id;
                  return (
                    <li key={item.id}>
                      <a
                        href={item.href}
                        onClick={closeDrawer}
                        aria-current={isActive ? "location" : undefined}
                        className={`flex items-center justify-between rounded-xl px-4 py-3.5 text-lg font-medium transition-colors ${
                          isActive
                            ? "bg-white/10 text-white border border-white/15"
                            : "text-slate-300 hover:bg-white/[0.05] hover:text-white"
                        }`}
                      >
                        <span>{item.label}</span>
                        <span className="font-mono text-xs text-slate-500">
                          0{idx + 1}
                        </span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </div>

          <div className="border-t border-white/10 pt-6">
            <a
              href="#contact"
              onClick={closeDrawer}
              className="flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#B6FF33] px-6 py-3 text-base font-semibold text-[#07090E] transition-colors hover:bg-[#c8ff61]"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <p className="mt-4 text-center text-xs text-slate-400">
              veltrixstech6@gmail.com
            </p>
          </div>
        </div>
      </dialog>
    </motion.header>
  );
}
