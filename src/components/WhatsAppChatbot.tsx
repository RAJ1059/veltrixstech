"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import { ArrowUpRight, CheckCheck, Send, X } from "lucide-react";

const WHATSAPP_DISPLAY = "9516981528";
const WHATSAPP_E164 = "919516981528";

interface ChatMessage {
  id: string;
  sender: "bot" | "user";
  text: string;
  time: string;
}

interface QuickTopic {
  id: string;
  label: string;
  reply: string;
  prefill: string;
}

const QUICK_TOPICS: QuickTopic[] = [
  {
    id: "growth",
    label: "Performance & Ads",
    reply:
      "Great choice. Our performance team builds full-funnel paid search & social campaigns engineered for measurable ROI. Tap below to chat directly with our strategist on WhatsApp.",
    prefill:
      "Hi VeltrixsTech! I'd like to discuss Performance Marketing & Paid Ads for my brand.",
  },
  {
    id: "web",
    label: "Website & Design",
    reply:
      "We craft high-converting, ultra-fast websites and distinctive brand systems. Let's continue on WhatsApp so we can review your goals and timeline.",
    prefill:
      "Hi VeltrixsTech! I'm looking for Website Design & Development.",
  },
  {
    id: "seo",
    label: "SEO & Content",
    reply:
      "We pair technical SEO architecture with authority content to capture high-intent organic demand. Message us on WhatsApp to start a site & growth audit.",
    prefill:
      "Hi VeltrixsTech! I want to improve our SEO and organic growth.",
  },
  {
    id: "ai",
    label: "AI Automation",
    reply:
      "We build intelligent CRM routing, lead scoring, and marketing automation workflows. Hop onto WhatsApp to explore what we can automate for your team.",
    prefill:
      "Hi VeltrixsTech! I'm interested in AI & Marketing Automation.",
  },
];

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: "welcome-1",
    sender: "bot",
    text: "Welcome to VeltrixsTech. Ask a question or pick a focus below to connect with our growth team on WhatsApp.",
    time: "Online",
  },
];

function WhatsAppIcon({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2ZM17.85 16.06C17.61 16.74 16.44 17.36 15.88 17.45C15.38 17.52 14.74 17.55 14.04 17.33C13.61 17.19 13.06 17.01 12.36 16.71C9.42 15.44 7.5 12.48 7.35 12.28C7.2 12.08 6.15 10.69 6.15 9.25C6.15 7.81 6.9 7.11 7.17 6.82C7.44 6.53 7.75 6.46 7.95 6.46C8.14 6.46 8.34 6.46 8.51 6.47C8.69 6.48 8.93 6.4 9.17 6.97C9.42 7.56 10.01 9.01 10.08 9.16C10.16 9.31 10.21 9.48 10.11 9.68C10.01 9.88 9.96 10 9.81 10.17C9.66 10.34 9.5 10.55 9.37 10.68C9.22 10.83 9.07 10.99 9.24 11.28C9.41 11.58 10.01 12.55 10.89 13.34C12.03 14.35 12.99 14.66 13.29 14.81C13.59 14.96 13.76 14.94 13.94 14.74C14.12 14.54 14.7 13.86 14.9 13.56C15.1 13.26 15.3 13.31 15.58 13.41C15.86 13.51 17.33 14.23 17.63 14.38C17.93 14.53 18.13 14.6 18.2 14.73C18.27 14.86 18.27 15.38 17.85 16.06Z" />
    </svg>
  );
}

export function WhatsAppChatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [inputText, setInputText] = useState("");
  const [activePrefill, setActivePrefill] = useState(
    "Hi VeltrixsTech! I'd like to discuss growing my brand."
  );

  const panelId = useId();
  const inputId = useId();
  const prefersReduced = useReducedMotion();
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const scrollEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (open) {
      scrollEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const toggleOpen = () => {
    setOpen((prev) => {
      const next = !prev;
      if (next) {
        requestAnimationFrame(() => inputRef.current?.focus());
      }
      return next;
    });
  };

  const getCurrentTimeLabel = () => {
    const now = new Date();
    return now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  };

  const handleSelectTopic = (topic: QuickTopic) => {
    const timeLabel = getCurrentTimeLabel();
    setActivePrefill(topic.prefill);
    setMessages((prev) => [
      ...prev,
      {
        id: `user-${Date.now()}`,
        sender: "user",
        text: topic.label,
        time: timeLabel,
      },
      {
        id: `bot-${Date.now() + 1}`,
        sender: "bot",
        text: topic.reply,
        time: timeLabel,
      },
    ]);
  };

  const handleSend = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = inputText.trim();
    if (!trimmed) return;

    const timeLabel = getCurrentTimeLabel();
    setActivePrefill(trimmed);
    setInputText("");
    setMessages((prev) => [
      ...prev,
      {
        id: `user-${Date.now()}`,
        sender: "user",
        text: trimmed,
        time: timeLabel,
      },
      {
        id: `bot-${Date.now() + 1}`,
        sender: "bot",
        text: `Got it! Click "Chat on WhatsApp" below to send "${trimmed}" directly to our team (${WHATSAPP_DISPLAY}).`,
        time: timeLabel,
      },
    ]);
  };

  const whatsappUrl = `https://wa.me/${WHATSAPP_E164}?text=${encodeURIComponent(
    activePrefill
  )}`;

  return (
    <div className="fixed right-4 bottom-4 z-50 flex flex-col items-end sm:right-7 sm:bottom-7">
      <AnimatePresence>
        {open && (
          <motion.section
            id={panelId}
            role="dialog"
            aria-label="VeltrixsTech WhatsApp Chatbot"
            initial={
              prefersReduced
                ? { opacity: 1 }
                : { opacity: 0, y: 16, scale: 0.96 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              prefersReduced
                ? { opacity: 0 }
                : { opacity: 0, y: 12, scale: 0.96 }
            }
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="mb-4 flex w-[min(92vw,23.5rem)] flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#0B141A] text-white shadow-[0_24px_80px_rgba(0,0,0,0.6)]"
          >
            {/* Chatbot Header (WhatsApp style) */}
            <div className="flex items-center justify-between gap-3 bg-[#202C33] px-4 py-3">
              <div className="flex items-center gap-3">
                <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full bg-white ring-1 ring-white/20">
                  <Image
                    src="/images/veltrixs-icon.png"
                    alt="VeltrixsTech logo"
                    fill
                    sizes="44px"
                    className="object-contain p-1.5"
                  />
                </div>
                <div className="leading-tight">
                  <p className="flex items-center gap-1.5 text-[15px] font-semibold text-[#E9EDEF]">
                    VeltrixsTech
                    <svg viewBox="0 0 24 24" className="h-4 w-4 text-[#25D366]" fill="currentColor" aria-label="Verified business">
                      <path d="M12 2l2.4 1.8 3-.2 1 2.8 2.5 1.7-.9 2.9.9 2.9-2.5 1.7-1 2.8-3-.2L12 22l-2.4-1.8-3 .2-1-2.8-2.5-1.7.9-2.9-.9-2.9 2.5-1.7 1-2.8 3 .2L12 2zm-1.2 13.4l5.1-5.1-1.2-1.2-3.9 3.9-1.8-1.8-1.2 1.2 3 3z" />
                    </svg>
                  </p>
                  <p className="text-xs text-[#8696A0]">online · {WHATSAPP_DISPLAY}</p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  triggerRef.current?.focus();
                }}
                aria-label="Close WhatsApp chat"
                className="inline-flex min-h-9 min-w-9 items-center justify-center rounded-full text-[#AEBAC1] transition-colors hover:bg-white/10 hover:text-white"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Chat Conversation Feed */}
            <div
              aria-live="polite"
              className="whatsapp-wallpaper max-h-72 min-h-48 space-y-2 overflow-y-auto bg-[#0B141A] p-3"
            >
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${
                    msg.sender === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`relative max-w-[85%] rounded-lg px-2.5 pt-1.5 pb-1 text-[13px] leading-snug text-[#E9EDEF] shadow-sm ${
                      msg.sender === "user"
                        ? "rounded-tr-none bg-[#005C4B]"
                        : "rounded-tl-none bg-[#202C33]"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute top-0 h-2 w-2 ${
                        msg.sender === "user"
                          ? "-right-1.5 bg-[#005C4B] [clip-path:polygon(0_0,100%_0,0_100%)]"
                          : "-left-1.5 bg-[#202C33] [clip-path:polygon(0_0,100%_0,100%_100%)]"
                      }`}
                    />
                    {msg.text}
                    <span className="ml-3 inline-flex translate-y-1 items-center gap-0.5 float-right text-[10px] text-[#8696A0]">
                      {msg.time}
                      {msg.sender === "user" && (
                        <CheckCheck className="h-3.5 w-3.5 text-[#53BDEB]" aria-hidden="true" />
                      )}
                    </span>
                  </div>
                </div>
              ))}
              <div ref={scrollEndRef} />
            </div>

            {/* Quick Reply Chips */}
            <div className="border-t border-white/[0.06] bg-[#111B21] px-4 pt-3 pb-2">
              <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                Quick Topics
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {QUICK_TOPICS.map((topic) => (
                  <button
                    key={topic.id}
                    type="button"
                    onClick={() => handleSelectTopic(topic)}
                    className="rounded-full border border-[#25D366]/40 bg-[#202C33] px-3 py-1.5 text-[11px] font-medium text-[#25D366] transition-colors hover:border-[#25D366]/60 hover:bg-[#25D366]/15 hover:text-white"
                  >
                    {topic.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Message Input Form */}
            <form
              onSubmit={handleSend}
              className="flex items-center gap-2 bg-[#202C33] px-3 py-2.5"
            >
              <label htmlFor={inputId} className="visually-hidden">
                Type a message for WhatsApp
              </label>
              <input
                ref={inputRef}
                id={inputId}
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Type your message..."
                className="min-h-10 flex-1 rounded-full border border-transparent bg-[#2A3942] px-4 py-2 text-base text-[#E9EDEF] placeholder:text-[#8696A0] focus:border-[#25D366]"
              />
              <button
                type="submit"
                aria-label="Send message to assistant"
                className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-full bg-[#00A884] text-white transition-colors hover:bg-[#06CF9C]"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
              </button>
            </form>

            {/* Launch Live WhatsApp CTA */}
            <div className="bg-[#111B21] p-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-sm font-bold text-[#07090E] shadow-[0_0_24px_rgba(37,211,102,0.38)] transition-all hover:bg-[#2fe372] hover:shadow-[0_0_32px_rgba(37,211,102,0.6)]"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>Chat on WhatsApp ({WHATSAPP_DISPLAY})</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Glowing Floating Trigger Button */}
      <div className="relative flex items-center gap-3">
        {!open && (
          <span
            aria-hidden="true"
            className="hidden sm:inline-flex items-center gap-2 rounded-full border border-[#25D366]/35 bg-[#0E121B]/95 px-3.5 py-1.5 text-xs font-semibold text-white shadow-lg backdrop-blur-md"
          >
            <span className="h-2 w-2 rounded-full bg-[#25D366] shadow-[0_0_8px_#25D366]" />
            Chat with us · {WHATSAPP_DISPLAY}
          </span>
        )}

        <div className="relative">
          {/* Glowing Aura Ring */}
          <span
            aria-hidden="true"
            className="whatsapp-glow-ring pointer-events-none absolute -inset-1.5 rounded-full bg-[#25D366]/40 blur-md"
          />
          <button
            ref={triggerRef}
            type="button"
            onClick={toggleOpen}
            aria-expanded={open}
            aria-controls={panelId}
            aria-label={
              open ? "Close WhatsApp chatbot" : "Open WhatsApp chatbot"
            }
            className="relative flex h-14 w-14 items-center justify-center rounded-full border border-[#B6FF33]/50 bg-gradient-to-br from-[#25D366] to-[#16A34A] text-[#07090E] shadow-[0_0_28px_rgba(37,211,102,0.6)] transition-transform duration-200 hover:scale-105 active:scale-95"
          >
            {open ? (
              <X className="h-6 w-6" aria-hidden="true" />
            ) : (
              <WhatsAppIcon className="h-7 w-7" />
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
