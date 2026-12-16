"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowUpRight,
  ChevronDown,
  Cloud,
  Code2,
  LineChart,
  Menu,
  Palette,
  Search,
  ShoppingCart,
  Smartphone,
  Video,
  X,
  type LucideIcon,
} from "lucide-react";
import { motion, useScroll, useSpring } from "motion/react";
import { NAV_ITEMS } from "@/data/site-data";
import { BrandLogo } from "./BrandLogo";
import { MagneticButton } from "./MagneticButton";
import { SocialLinks } from "./SocialLinks";
import { ThemeToggle } from "./ThemeToggle";

const SERVICE_MENU: { label: string; slug: string; icon: LucideIcon }[] = [
  { label: "Web Development", slug: "web-development", icon: Code2 },
  { label: "App Development", slug: "app-development", icon: Smartphone },
  { label: "Digital Marketing", slug: "digital-marketing", icon: LineChart },
  { label: "SEO Services", slug: "seo-services", icon: Search },
  { label: "UI/UX Design", slug: "ui-ux-design", icon: Palette },
  { label: "E-Commerce", slug: "ecommerce", icon: ShoppingCart },
  { label: "SaaS Development", slug: "saas-development", icon: Cloud },
  { label: "Video Creation", slug: "video-creation", icon: Video },
];

const ANNOUNCEMENTS = [
  "Now booking projects for this quarter",
  "Web Â· Apps Â· AI Â· Growth â€” one team",
  "Free 30-minute strategy call",
  "Live work: Sushita Ventures Â· EmployeeOS Â· Business Direction",
  "Engineering innovation. Empowering tomorrow.",
];

function AnnouncementBar() {
  const items = [...ANNOUNCEMENTS, ...ANNOUNCEMENTS];
  return (
    <div
      className="relative overflow-hidden border-b border-white/[0.06] bg-[#0B0F17]"
      role="marquee"
      aria-label="Announcements"
    >
      <div className="p-ticker flex items-center py-1.5 hover:[animation-play-state:paused]">
        {items.map((t, i) => (
          <span
            key={i}
            aria-hidden={i >= ANNOUNCEMENTS.length}
            className="flex shrink-0 items-center gap-6 pr-6 font-mono text-[11px] uppercase tracking-[0.16em] text-slate-300"
          >
            <span>{t}</span>
            <span className="h-1.5 w-1.5 rounded-full bg-[#B6FF33]" />
          </span>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[#0B0F17] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-[#0B0F17] to-transparent" />
    </div>
  );
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 24,
    mass: 0.3,
  });
  const pathname = usePathname();
  const activeHref = pathname === "/" ? "/" : "/" + pathname.split("/")[1];
  const [drawerOpen, setDrawerOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  useEffect(() => {
    if (window.location.hash) {
      const target = document.getElementById(
        decodeURIComponent(window.location.hash.slice(1)),
      );
      if (target) target.scrollIntoView({ behavior: "instant" });
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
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
    <header
      className={`nav-in sticky top-0 z-50 w-full transition-[background-color,border-color,padding,box-shadow] duration-300 ${
        scrolled
          ? "bg-[#07090E]/88 backdrop-blur-xl border-b border-white/10 shadow-[0_12px_40px_-12px_rgba(0,0,0,0.7)]"
          : "bg-[#07090E]/70 backdrop-blur-md border-b border-white/[0.06]"
      }`}
    >
      <AnnouncementBar />

      <Link
        href="#main-content"
        className="visually-hidden focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-lg focus:bg-[#B6FF33] focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-[#07090E]"
      >
        Skip to main content
      </Link>

      <motion.div
        aria-hidden="true"
        style={{ scaleX: progress }}
        className="pointer-events-none absolute inset-x-0 bottom-[-1px] h-[2px] origin-left bg-gradient-to-r from-[#38BDF8] via-[#B6FF33] to-[#38BDF8] shadow-[0_0_12px_rgba(182,255,51,0.6)]"
      />

      <div
        className={`mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 transition-[padding] duration-300 sm:px-8 ${scrolled ? "py-3" : "py-4"}`}
      >
        <Link
          href="/"
          aria-label="VeltrixsTech home"
          className="inline-flex items-center rounded-lg py-1 transition-opacity hover:opacity-90"
        >
          <BrandLogo variant="dark" />
        </Link>

        <nav aria-label="Primary" className="hidden lg:flex items-center">
          <ul
            onMouseLeave={() => setHovered(null)}
            className="flex items-center gap-1 rounded-full border border-white/10 bg-[#0E121B]/80 p-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeHref === item.href;
              return (
                <li key={item.id} className="group/menu relative">
                  <Link
                    href={item.href}
                    aria-current={isActive ? "location" : undefined}
                    onMouseEnter={() => setHovered(item.id)}
                    onFocus={() => setHovered(item.id)}
                    className={`group/nav relative inline-flex items-center px-3.5 py-2 text-sm font-medium rounded-full transition-colors duration-200 ${
                      isActive
                        ? "bg-white/10 text-white"
                        : "text-slate-300 hover:text-white"
                    }`}
                  >
                    {hovered === item.id && !isActive && (
                      <motion.span
                        layoutId="nav-hover-pill"
                        aria-hidden="true"
                        transition={{
                          type: "spring",
                          stiffness: 420,
                          damping: 34,
                        }}
                        className="absolute inset-0 rounded-full bg-white/[0.08]"
                      />
                    )}
                    <span className="relative">{item.label}</span>
                    {item.id === "services" && (
                      <ChevronDown
                        className="relative ml-1 h-3.5 w-3.5 transition-transform duration-200 group-hover/menu:rotate-180"
                        aria-hidden="true"
                      />
                    )}
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-indicator"
                        aria-hidden="true"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 32,
                        }}
                        className="absolute bottom-1 left-1/2 h-0.5 w-4 -translate-x-1/2 rounded-full bg-[#B6FF33]"
                      />
                    )}
                    {!isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute bottom-1 left-1/2 h-0.5 w-4 -translate-x-1/2 origin-center scale-x-0 rounded-full bg-white/50 transition-transform duration-300 ease-out group-hover/nav:scale-x-100"
                      />
                    )}
                  </Link>
                  {item.id === "services" && (
                    <div className="invisible absolute top-full left-1/2 z-50 w-[32rem] -translate-x-1/2 pt-3 opacity-0 transition-all duration-200 group-hover/menu:visible group-hover/menu:opacity-100 group-focus-within/menu:visible group-focus-within/menu:opacity-100">
                      <ul className="grid grid-cols-2 gap-1 rounded-3xl border border-white/10 bg-[#0E121B] p-3 shadow-[0_24px_60px_rgba(0,0,0,0.6)]">
                        {SERVICE_MENU.map(({ label, slug, icon: Icon }) => (
                          <li key={label}>
                            <Link
                              href={`/services/${slug}`}
                              aria-current={pathname === `/services/${slug}` ? "page" : undefined}
                              className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-slate-200 aria-[current=page]:bg-[#B6FF33]/10 transition-colors hover:bg-[#B6FF33]/10 hover:text-[#B6FF33] focus-visible:bg-[#B6FF33]/10"
                            >
                              <span className="grid size-9 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-[#B6FF33]"><Icon className="size-[18px]" aria-hidden="true" /></span>
                              {label}
                            </Link>
                          </li>
                        ))}
                        <li className="col-span-2 mt-1 border-t border-white/10 pt-1">
                          <Link
                            href="/services"
                            className="flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-semibold text-[#B6FF33] transition-colors hover:bg-white/5"
                          >
                            View all services
                            <ArrowUpRight
                              className="h-4 w-4"
                              aria-hidden="true"
                            />
                          </Link>
                        </li>
                      </ul>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden sm:inline-flex">
            <MagneticButton
              href="/contact"
              className="group inline-flex min-h-10 items-center gap-2 rounded-full bg-[#B6FF33] px-5 py-2 text-sm font-semibold text-[#07090E] shadow-[0_0_24px_rgba(182,255,51,0.22)] transition-all duration-200 hover:bg-[#c8ff61] hover:shadow-[0_0_32px_rgba(182,255,51,0.38)]"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </MagneticButton>
          </div>

          <SocialLinks className="hidden xl:flex" />
          <ThemeToggle />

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
        <div className="flex min-h-full flex-col justify-between p-6">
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
                  const isActive = activeHref === item.href;
                  if (item.id === "services") {
                    return (
                      <li key={item.id}>
                        <details className="group rounded-xl" open={isActive}>
                          <summary
                            className={`flex cursor-pointer list-none items-center justify-between rounded-xl px-4 py-3.5 text-lg font-medium transition-colors ${
                              isActive
                                ? "bg-white/10 text-white border border-white/15"
                                : "text-slate-300 hover:bg-white/[0.05] hover:text-white"
                            }`}
                          >
                            <span>{item.label}</span>
                            <ChevronDown
                              className="h-5 w-5 transition-transform group-open:rotate-180"
                              aria-hidden="true"
                            />
                          </summary>
                          <ul className="mt-1 ml-3 flex flex-col gap-0.5 border-l border-white/10 pl-3">
                            {SERVICE_MENU.map(({ label, slug, icon: Icon }) => (
                              <li key={slug}>
                                <Link
                                  href={`/services/${slug}`}
                                  onClick={closeDrawer}
                                  className="flex min-h-11 items-center gap-3 rounded-lg px-3 text-base text-slate-300 hover:bg-white/[0.05] hover:text-[#B6FF33]"
                                >
                                  <Icon
                                    className="h-4 w-4"
                                    aria-hidden="true"
                                  />
                                  {label}
                                </Link>
                              </li>
                            ))}
                            <li>
                              <Link
                                href="/services"
                                onClick={closeDrawer}
                                className="flex min-h-11 items-center px-3 text-base font-semibold text-[#B6FF33]"
                              >
                                View all services
                              </Link>
                            </li>
                          </ul>
                        </details>
                      </li>
                    );
                  }
                  return (
                    <li key={item.id}>
                      <Link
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
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </div>

          <div className="border-t border-white/10 pt-6">
            <Link
              href="/contact"
              onClick={closeDrawer}
              className="flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#B6FF33] px-6 py-3 text-base font-semibold text-[#07090E] transition-colors hover:bg-[#c8ff61]"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <SocialLinks className="mt-5 justify-center" />
            <p className="mt-4 text-center text-xs text-slate-400">
              veltrixstech6@gmail.com
            </p>
          </div>
        </div>
      </dialog>
    </header>
  );
}
