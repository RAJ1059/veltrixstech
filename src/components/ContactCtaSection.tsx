"use client";

import React, { useId, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { SERVICES } from "@/data/site-data";
import { FORM_ENDPOINT, SUBMISSION_KEY } from "@/lib/form";
import { MagneticButton } from "./MagneticButton";
import { Reveal } from "./MotionPrimitives";

interface ContactCtaSectionProps {
  selectedService: string;
  onServiceChange: (serviceTitle: string) => void;
}

interface FormValues {
  name: string;
  email: string;
  company: string;
  phone: string;
  service: string;
  message: string;
}

type FieldKey = keyof FormValues;

const INITIAL_VALUES: FormValues = {
  name: "",
  email: "",
  company: "",
  phone: "",
  service: SERVICES[0].title,
  message: "",
};

function validateField(key: FieldKey, value: string): string {
  const trimmed = value.trim();
  switch (key) {
    case "name":
      if (!trimmed) return "Please enter your full name.";
      if (trimmed.length < 2) return "Name must be at least 2 characters.";
      return "";
    case "email":
      if (!trimmed) return "Please enter your work email address.";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed)) {
        return "Enter an email address in the format name@company.com.";
      }
      return "";
    case "company":
      if (!trimmed) return "Please enter your company or brand name.";
      return "";
    case "phone":
      if (trimmed && !/^[+\d\s().-]{7,20}$/.test(trimmed)) {
        return "Enter a valid phone number or leave this field blank.";
      }
      return "";
    case "service":
      if (!trimmed) return "Please select a primary focus area.";
      return "";
    case "message":
      if (!trimmed) return "Please share a brief overview of your goals.";
      if (trimmed.length < 15) {
        return "Please include at least 15 characters about your project.";
      }
      return "";
  }
}

export function ContactCtaSection({
  selectedService,
  onServiceChange,
}: ContactCtaSectionProps) {
  const baseId = useId();
  const router = useRouter();
  const nameInputRef = useRef<HTMLInputElement | null>(null);
  const formRef = useRef<HTMLFormElement | null>(null);

  const [values, setValues] = useState<Omit<FormValues, "service">>({
    name: INITIAL_VALUES.name,
    email: INITIAL_VALUES.email,
    company: INITIAL_VALUES.company,
    phone: INITIAL_VALUES.phone,
    message: INITIAL_VALUES.message,
  });
  const [touched, setTouched] = useState<Partial<Record<FieldKey, boolean>>>({});
  const [errors, setErrors] = useState<Partial<Record<FieldKey, string>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const fullValues: FormValues = { ...values, service: selectedService };

  const handleStartConversation = () => {
    nameInputRef.current?.focus();
    nameInputRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  const handleChange = (key: FieldKey, nextVal: string) => {
    if (key === "service") {
      onServiceChange(nextVal);
    } else {
      setValues((prev) => ({ ...prev, [key]: nextVal }));
    }
    if (submitted) setSubmitted(false);
    // Clear existing error as soon as the field becomes valid while typing
    if (errors[key]) {
      const nextErr = validateField(key, nextVal);
      if (!nextErr) {
        setErrors((prev) => ({ ...prev, [key]: "" }));
      }
    }
  };

  const handleBlur = (key: FieldKey) => {
    setTouched((prev) => ({ ...prev, [key]: true }));
    const err = validateField(key, fullValues[key]);
    setErrors((prev) => ({ ...prev, [key]: err }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const fieldOrder: FieldKey[] = [
      "name",
      "email",
      "company",
      "phone",
      "service",
      "message",
    ];
    const nextErrors: Partial<Record<FieldKey, string>> = {};
    const nextTouched: Partial<Record<FieldKey, boolean>> = {};

    let firstInvalidKey: FieldKey | null = null;
    for (const key of fieldOrder) {
      nextTouched[key] = true;
      const err = validateField(key, fullValues[key]);
      if (err) {
        nextErrors[key] = err;
        if (!firstInvalidKey) firstInvalidKey = key;
      }
    }

    setTouched(nextTouched);
    setErrors(nextErrors);

    if (firstInvalidKey) {
      const target = formRef.current?.querySelector<HTMLElement>(
        `[name="${firstInvalidKey}"]`
      );
      target?.focus();
      setStatusMessage("Please review the highlighted fields before submitting.");
      return;
    }

    if (sending) return;
    setSending(true);
    setSubmitError("");
    setStatusMessage("Sending your inquiry…");

    // Honeypot: real visitors never fill this hidden field.
    const gotcha = formRef.current
      ? String(new FormData(formRef.current).get("_gotcha") ?? "")
      : "";

    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          ...fullValues,
          _subject: `New inquiry: ${fullValues.service} — ${fullValues.company}`,
          _gotcha: gotcha,
        }),
      });

      if (!res.ok) {
        const data = (await res.json().catch(() => null)) as {
          errors?: { field?: string; message?: string }[];
        } | null;
        const fieldErrors: Partial<Record<FieldKey, string>> = {};
        data?.errors?.forEach((er) => {
          if (er.field && er.field in INITIAL_VALUES && er.message) {
            fieldErrors[er.field as FieldKey] = er.message;
          }
        });
        if (Object.keys(fieldErrors).length) {
          setErrors((prev) => ({ ...prev, ...fieldErrors }));
          setTouched((prev) => ({ ...prev, ...Object.fromEntries(Object.keys(fieldErrors).map((k) => [k, true])) }));
        }
        throw new Error(data?.errors?.[0]?.message || "Submission failed");
      }

      // Hand a small summary to the thank-you page (kept out of the URL).
      try {
        sessionStorage.setItem(
          SUBMISSION_KEY,
          JSON.stringify({ name: fullValues.name.trim(), service: fullValues.service })
        );
      } catch {
        /* storage unavailable: thank-you page falls back to generic copy */
      }
      setSubmitted(true);
      setStatusMessage("Your inquiry has been sent. Redirecting to the confirmation page.");
      router.push("/thank-you");
    } catch {
      setSubmitError(
        "We couldn't send your inquiry just now. Please try again, or email us directly at veltrixstech6@gmail.com."
      );
      setStatusMessage("Your inquiry could not be sent. Please try again.");
    } finally {
      setSending(false);
    }
  };

  const handleReset = () => {
    setValues({
      name: INITIAL_VALUES.name,
      email: INITIAL_VALUES.email,
      company: INITIAL_VALUES.company,
      phone: INITIAL_VALUES.phone,
      message: INITIAL_VALUES.message,
    });
    onServiceChange(SERVICES[0].title);
    setTouched({});
    setErrors({});
    setSubmitted(false);
    setStatusMessage("");
  };

  const fieldId = (name: FieldKey) => `${baseId}-${name}`;
  const errorId = (name: FieldKey) => `${baseId}-${name}-error`;
  const hintId = (name: FieldKey) => `${baseId}-${name}-hint`;

  const showError = (key: FieldKey) => Boolean(touched[key] && errors[key]);

  return (
    <section
      id="contact"
      aria-labelledby="cta-heading"
      className="relative overflow-hidden bg-[#07090E] py-20 text-white sm:py-28"
    >
      {/* Premium subtle animated gradient backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_55%_at_20%_15%,rgba(37,99,235,0.22),transparent_65%),radial-gradient(ellipse_60%_50%_at_85%_80%,rgba(182,255,51,0.12),transparent_60%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-tech-grid-dark opacity-45"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Final CTA Column */}
          <div className="lg:col-span-5">
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/14 bg-white/[0.05] px-3.5 py-1.5 font-mono text-xs uppercase tracking-[0.16em] text-[#B6FF33]">
                Start With VeltrixsTech
              </span>

              <h2
                id="cta-heading"
                className="mt-6 font-display text-3xl font-extrabold leading-[1.06] tracking-[-0.03em] text-white sm:text-4xl lg:text-[3rem]"
              >
                READY TO TAKE YOUR BRAND TO THE NEXT LEVEL?
              </h2>

              <p className="mt-5 max-w-md text-base leading-relaxed text-slate-300 sm:text-lg">
                Let&apos;s turn your next big idea into something extraordinary.
              </p>

              <div className="mt-8">
                <MagneticButton
                  type="button"
                  onClick={handleStartConversation}
                  className="group inline-flex min-h-12 items-center gap-2.5 rounded-full bg-[#B6FF33] px-7 py-3.5 text-sm font-bold text-[#07090E] shadow-[0_0_32px_rgba(182,255,51,0.25)] transition-all hover:bg-[#c8ff61] sm:text-base"
                >
                  <span>Start a Conversation</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </MagneticButton>
              </div>

              {/* Direct Placeholder Contact Details */}
              <div className="mt-12 space-y-4 border-t border-white/10 pt-8">
                <div className="flex items-center gap-3.5 text-sm text-slate-300">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/12 bg-white/[0.04] text-[#38BDF8]">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                      Email Address
                    </p>
                    <a
                      href="mailto:veltrixstech6@gmail.com"
                      className="font-medium text-white hover:text-[#B6FF33]"
                    >
                      veltrixstech6@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3.5 text-sm text-slate-300">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/12 bg-white/[0.04] text-[#B6FF33]">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                      Mobile / WhatsApp
                    </p>
                    <a
                      href="tel:+919516981528"
                      className="font-medium text-white hover:text-[#B6FF33]"
                    >
                      +91 95169 81528
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3.5 text-sm text-slate-300">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/12 bg-white/[0.04] text-[#3B82F6]">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                      Studio Presence
                    </p>
                    <p className="font-medium text-white">
                      Global Remote &amp; International Hubs
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Interactive Contact Form Card */}
          <div className="lg:col-span-7">
            <Reveal delay={0.1}>
              <div className="rounded-3xl border border-white/12 bg-[#0E121B]/95 p-6 shadow-[0_32px_90px_rgba(0,0,0,0.55)] backdrop-blur-xl sm:p-9">
                <div className="border-b border-white/10 pb-5">
                  <h3 className="font-display text-2xl font-bold text-white">
                    Project &amp; Growth Inquiry
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-400">
                    Share your goals and primary focus. Required fields are marked
                    with <span aria-hidden="true">*</span>.
                  </p>
                </div>

                {submitted ? (
                  <div
                    role="status"
                    aria-live="polite"
                    className="v8-pop-in mt-8 rounded-2xl border border-[#B6FF33]/35 bg-[#B6FF33]/10 p-6"
                  >
                    <div className="flex items-start gap-3">
                      <CheckCircle2
                        className="mt-0.5 h-6 w-6 shrink-0 text-[#B6FF33]"
                        aria-hidden="true"
                      />
                      <div>
                        <h4 className="font-display text-lg font-bold text-white">
                          Brief Received — Thank You, {values.name}.
                        </h4>
                        <p className="mt-2 text-sm leading-relaxed text-slate-200">
                          Your inquiry for{" "}
                          <span className="font-semibold text-[#B6FF33]">
                            {selectedService}
                          </span>{" "}
                          ({values.company}) has been sent to our team. Taking you
                          to your confirmation now…
                        </p>
                        <button
                          type="button"
                          onClick={handleReset}
                          className="mt-5 inline-flex min-h-10 items-center rounded-full border border-white/20 bg-white/10 px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/20"
                        >
                          Send Another Inquiry
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <form
                    ref={formRef}
                    noValidate
                    onSubmit={handleSubmit}
                    aria-labelledby="cta-heading"
                    className="mt-6 space-y-5"
                  >
                    {/* spam honeypot — hidden from people and assistive tech */}
                    <input
                      type="text"
                      name="_gotcha"
                      tabIndex={-1}
                      autoComplete="off"
                      aria-hidden="true"
                      className="absolute -left-[9999px] h-0 w-0 opacity-0"
                    />
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      {/* Full Name */}
                      <div>
                        <label
                          htmlFor={fieldId("name")}
                          className="block text-sm font-semibold text-slate-100"
                        >
                          Full Name <span aria-hidden="true">*</span>
                        </label>
                        <input
                          ref={nameInputRef}
                          id={fieldId("name")}
                          name="name"
                          type="text"
                          required
                          autoComplete="name"
                          value={values.name}
                          onChange={(e) => handleChange("name", e.target.value)}
                          onBlur={() => handleBlur("name")}
                          aria-invalid={showError("name") ? "true" : "false"}
                          aria-describedby={
                            showError("name") ? errorId("name") : undefined
                          }
                          placeholder="Alex Morgan"
                          className={`v8-input mt-2 w-full rounded-xl border bg-[#07090E] px-4 py-3 text-white placeholder:text-slate-500 transition-colors ${
                            showError("name")
                              ? "user-invalid-fallback border-red-500"
                              : "border-white/14 focus:border-[#3B82F6]"
                          }`}
                        />
                        {showError("name") && (
                          <p
                            id={errorId("name")}
                            className="v8-pop-in mt-1.5 flex items-center gap-1.5 text-xs text-red-400"
                          >
                            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            <span>{errors.name}</span>
                          </p>
                        )}
                      </div>

                      {/* Work Email */}
                      <div>
                        <label
                          htmlFor={fieldId("email")}
                          className="block text-sm font-semibold text-slate-100"
                        >
                          Work Email <span aria-hidden="true">*</span>
                        </label>
                        <span
                          id={hintId("email")}
                          className="mt-0.5 block text-xs text-slate-400"
                        >
                          Format: name@company.com
                        </span>
                        <input
                          id={fieldId("email")}
                          name="email"
                          type="email"
                          inputMode="email"
                          required
                          autoComplete="email"
                          autoCorrect="off"
                          autoCapitalize="none"
                          spellCheck={false}
                          value={values.email}
                          onChange={(e) => handleChange("email", e.target.value)}
                          onBlur={() => handleBlur("email")}
                          aria-invalid={showError("email") ? "true" : "false"}
                          aria-describedby={
                            showError("email")
                              ? `${hintId("email")} ${errorId("email")}`
                              : hintId("email")
                          }
                          placeholder="alex@company.com"
                          className={`v8-input mt-2 w-full rounded-xl border bg-[#07090E] px-4 py-3 text-white placeholder:text-slate-500 transition-colors ${
                            showError("email")
                              ? "user-invalid-fallback border-red-500"
                              : "border-white/14 focus:border-[#3B82F6]"
                          }`}
                        />
                        {showError("email") && (
                          <p
                            id={errorId("email")}
                            className="v8-pop-in mt-1.5 flex items-center gap-1.5 text-xs text-red-400"
                          >
                            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            <span>{errors.email}</span>
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      {/* Company */}
                      <div>
                        <label
                          htmlFor={fieldId("company")}
                          className="block text-sm font-semibold text-slate-100"
                        >
                          Company / Brand <span aria-hidden="true">*</span>
                        </label>
                        <input
                          id={fieldId("company")}
                          name="company"
                          type="text"
                          required
                          autoComplete="organization"
                          value={values.company}
                          onChange={(e) => handleChange("company", e.target.value)}
                          onBlur={() => handleBlur("company")}
                          aria-invalid={showError("company") ? "true" : "false"}
                          aria-describedby={
                            showError("company") ? errorId("company") : undefined
                          }
                          placeholder="Your Company"
                          className={`v8-input mt-2 w-full rounded-xl border bg-[#07090E] px-4 py-3 text-white placeholder:text-slate-500 transition-colors ${
                            showError("company")
                              ? "user-invalid-fallback border-red-500"
                              : "border-white/14 focus:border-[#3B82F6]"
                          }`}
                        />
                        {showError("company") && (
                          <p
                            id={errorId("company")}
                            className="v8-pop-in mt-1.5 flex items-center gap-1.5 text-xs text-red-400"
                          >
                            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            <span>{errors.company}</span>
                          </p>
                        )}
                      </div>

                      {/* Phone (Optional) */}
                      <div>
                        <label
                          htmlFor={fieldId("phone")}
                          className="block text-sm font-semibold text-slate-100"
                        >
                          Phone Number{" "}
                          <span className="font-normal text-slate-400">
                            (Optional)
                          </span>
                        </label>
                        <input
                          id={fieldId("phone")}
                          name="phone"
                          type="tel"
                          inputMode="tel"
                          autoComplete="tel"
                          value={values.phone}
                          onChange={(e) => handleChange("phone", e.target.value)}
                          onBlur={() => handleBlur("phone")}
                          aria-invalid={showError("phone") ? "true" : "false"}
                          aria-describedby={
                            showError("phone") ? errorId("phone") : undefined
                          }
                          placeholder="+1 (555) 000-0000"
                          className={`v8-input mt-2 w-full rounded-xl border bg-[#07090E] px-4 py-3 text-white placeholder:text-slate-500 transition-colors ${
                            showError("phone")
                              ? "user-invalid-fallback border-red-500"
                              : "border-white/14 focus:border-[#3B82F6]"
                          }`}
                        />
                        {showError("phone") && (
                          <p
                            id={errorId("phone")}
                            className="v8-pop-in mt-1.5 flex items-center gap-1.5 text-xs text-red-400"
                          >
                            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            <span>{errors.phone}</span>
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Primary Service Focus */}
                    <div>
                      <label
                        htmlFor={fieldId("service")}
                        className="block text-sm font-semibold text-slate-100"
                      >
                        Primary Focus <span aria-hidden="true">*</span>
                      </label>
                      <select
                        id={fieldId("service")}
                        name="service"
                        required
                        value={selectedService}
                        onChange={(e) => handleChange("service", e.target.value)}
                        onBlur={() => handleBlur("service")}
                        aria-invalid={showError("service") ? "true" : "false"}
                        className="v8-input mt-2 w-full rounded-xl border border-white/14 bg-[#07090E] px-4 py-3 text-white transition-colors focus:border-[#3B82F6]"
                      >
                        {SERVICES.map((svc) => (
                          <option key={svc.id} value={svc.title}>
                            {svc.title}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Project Brief */}
                    <div>
                      <label
                        htmlFor={fieldId("message")}
                        className="block text-sm font-semibold text-slate-100"
                      >
                        Project Goals &amp; Timeline{" "}
                        <span aria-hidden="true">*</span>
                      </label>
                      <span
                        id={hintId("message")}
                        className="mt-0.5 block text-xs text-slate-400"
                      >
                        Share your target outcomes, timeline, or challenges (min 15
                        characters).
                      </span>
                      <textarea
                        id={fieldId("message")}
                        name="message"
                        required
                        rows={4}
                        value={values.message}
                        onChange={(e) => handleChange("message", e.target.value)}
                        onBlur={() => handleBlur("message")}
                        aria-invalid={showError("message") ? "true" : "false"}
                        aria-describedby={
                          showError("message")
                            ? `${hintId("message")} ${errorId("message")}`
                            : hintId("message")
                        }
                        placeholder="Tell us what you are building and what success looks like..."
                        className={`v8-input mt-2 w-full rounded-xl border bg-[#07090E] px-4 py-3 text-white placeholder:text-slate-500 transition-colors ${
                          showError("message")
                            ? "user-invalid-fallback border-red-500"
                            : "border-white/14 focus:border-[#3B82F6]"
                        }`}
                      />
                      {showError("message") && (
                        <p
                          id={errorId("message")}
                          className="v8-pop-in mt-1.5 flex items-center gap-1.5 text-xs text-red-400"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.message}</span>
                        </p>
                      )}
                    </div>

                    {submitError && (
                      <p
                        role="alert"
                        className="v8-pop-in flex items-start gap-2 rounded-xl border border-red-400/30 bg-red-500/10 px-4 py-3 text-sm text-red-300"
                      >
                        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>{submitError}</span>
                      </p>
                    )}

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                      <p className="text-xs text-slate-400">
                        Direct response within 1 business day.
                      </p>
                      <button
                        type="submit"
                        disabled={sending}
                        aria-busy={sending}
                        className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#2563EB] px-7 py-3 text-sm font-semibold text-white shadow-[0_8px_28px_rgba(37,99,235,0.35)] transition-colors hover:bg-[#3B82F6] disabled:cursor-wait disabled:opacity-70"
                      >
                        <span>{sending ? "Sending…" : "Send Inquiry"}</span>
                        {sending ? (
                          <span aria-hidden="true" className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                        ) : (
                          <Send className="h-4 w-4" aria-hidden="true" />
                        )}
                      </button>
                    </div>
                  </form>
                )}

                <p className="visually-hidden" role="status" aria-live="polite">
                  {statusMessage}
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
