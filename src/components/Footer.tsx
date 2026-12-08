"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Globe, Mail, Phone, X } from "lucide-react";
import { NAV_ITEMS, SERVICES } from "@/data/site-data";
import { BrandLogo } from "./BrandLogo";
import { FooterWordmark } from "./FooterWordmark";

interface FooterProps {
  onSelectService?: (serviceTitle: string) => void;
}

type LegalModal = "privacy" | "terms" | null;

export function Footer({ onSelectService }: FooterProps) {
  const [legalModal, setLegalModal] = useState<LegalModal>(null);
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  const openLegal = (type: Exclude<LegalModal, null>) => {
    setLegalModal(type);
    requestAnimationFrame(() => {
      if (dialogRef.current && !dialogRef.current.open) {
        dialogRef.current.showModal();
      }
    });
  };

  const closeLegal = () => {
    if (dialogRef.current?.open) {
      dialogRef.current.close();
    }
    setLegalModal(null);
  };

  return (
    <footer className="border-t border-white/10 bg-[#05070B] text-slate-300">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Brand Summary Column */}
          <div className="lg:col-span-4">
            <Link href="/" aria-label="VeltrixsTech home" className="inline-flex">
              <BrandLogo variant="dark" size="md" />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-slate-400">
              VeltrixsTech — Engineering Innovation. Empowering Tomorrow. A
              next-generation digital marketing and technology studio uniting
              brand craft, modern web engineering, performance media, and AI
              workflows.
            </p>

            {/* Social Media Links */}
            <div className="mt-6 flex items-center gap-3">
              <a
                href="https://www.linkedin.com/company/veltrixstech/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="VeltrixsTech on LinkedIn"
                className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-xl border border-white/12 bg-white/[0.04] text-slate-300 transition-colors hover:border-[#B6FF33]/50 hover:text-[#B6FF33]"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
                </svg>
              </a>
              <a
                href="https://www.instagram.com/veltrixs_tech/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="VeltrixsTech on Instagram"
                className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-xl border border-white/12 bg-white/[0.04] text-slate-300 transition-colors hover:border-[#B6FF33]/50 hover:text-[#B6FF33]"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
                </svg>
              </a>
              <Link
                href="/"
                aria-label="VeltrixsTech global web portal"
                className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-xl border border-white/12 bg-white/[0.04] text-slate-300 transition-colors hover:border-[#B6FF33]/50 hover:text-[#B6FF33]"
              >
                <Globe className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-white">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className="inline-block py-0.5 text-slate-400 transition-colors hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links */}
          <div className="lg:col-span-3">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-white">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SERVICES.map((svc) => (
                <li key={svc.id}>
                  <Link
                    href="/services"
                    onClick={() => onSelectService?.(svc.title)}
                    className="inline-block py-0.5 text-slate-400 transition-colors hover:text-[#B6FF33]"
                  >
                    {svc.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Placeholders */}
          <div className="lg:col-span-3">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-white">
              Direct Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href="mailto:veltrixstech6@gmail.com"
                  className="inline-flex items-center gap-2.5 text-slate-300 transition-colors hover:text-white"
                >
                  <Mail className="h-4 w-4 text-[#38BDF8]" aria-hidden="true" />
                  <span>veltrixstech6@gmail.com</span>
                </a>
              </li>
              <li>
                <a
                  href="tel:+919516981528"
                  className="inline-flex items-center gap-2.5 text-slate-300 transition-colors hover:text-white"
                >
                  <Phone className="h-4 w-4 text-[#B6FF33]" aria-hidden="true" />
                  <span>+91 95169 81528</span>
                </a>
              </li>
            </ul>

            <a
              href="/contact"
              className="mt-6 inline-flex min-h-10 items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-semibold text-white transition-colors hover:border-[#B6FF33] hover:text-[#B6FF33]"
            >
              <span>Start a Project</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        <FooterWordmark />

        {/* Bottom Legal Bar */}
        <div className="mt-6 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>© 2026 VeltrixsTech. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/industries" className="py-1 text-slate-400 transition-colors hover:text-white">Industries</Link>
            <Link href="/faq" className="py-1 text-slate-400 transition-colors hover:text-white">FAQ</Link>
            <Link href="/careers" className="py-1 text-slate-400 transition-colors hover:text-white">Careers</Link>
            <Link href="/privacy-policy" className="py-1 text-slate-400 transition-colors hover:text-white">Privacy Policy</Link>
            <Link href="/terms" className="py-1 text-slate-400 transition-colors hover:text-white">Terms &amp; Conditions</Link>
            <Link href="/sitemap" className="py-1 text-slate-400 transition-colors hover:text-white">Sitemap</Link>
          </div>
        </div>
      </div>

      {/* Legal Information Modal Dialog */}
      <dialog
        ref={dialogRef}
        aria-labelledby="legal-dialog-title"
        onClick={(e) => {
          if (e.target === dialogRef.current) closeLegal();
        }}
        onClose={() => setLegalModal(null)}
        className="v8-dialog"
      >
        {legalModal && (
          <div className="p-6 sm:p-8">
            <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
              <h3
                id="legal-dialog-title"
                className="font-display text-xl font-bold text-white"
              >
                {legalModal === "privacy"
                  ? "Privacy Policy — Placeholder Notice"
                  : "Terms & Conditions — Placeholder Notice"}
              </h3>
              <button
                type="button"
                autoFocus
                onClick={closeLegal}
                aria-label="Close legal dialog"
                className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-xl border border-white/15 bg-white/[0.04] text-white hover:bg-white/10"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <div className="mt-5 space-y-3 text-sm leading-relaxed text-slate-300">
              {legalModal === "privacy" ? (
                <>
                  <p>
                    This Privacy Policy placeholder outlines how VeltrixsTech handles
                    contact inquiry details submitted through this website.
                  </p>
                  <p>
                    Before deploying to production, update this text with your
                    official legal entity details, data retention practices,
                    cookie disclosures, and regional compliance notices (such as
                    GDPR or CCPA).
                  </p>
                </>
              ) : (
                <>
                  <p>
                    These Terms &amp; Conditions serve as a clean structural
                    placeholder for VeltrixsTech&apos;s digital marketing and web
                    engagement terms.
                  </p>
                  <p>
                    Replace this copy with your jurisdiction&apos;s governing
                    law, intellectual property provisions, and service agreement
                    disclaimers prior to public launch.
                  </p>
                </>
              )}
            </div>
          </div>
        )}
      </dialog>
    </footer>
  );
}
