"use client";

import React from "react";
import { Navbar } from "../Navbar";
import { Footer } from "../Footer";
import { WhatsAppChatbot } from "../WhatsAppChatbot";

export function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
        {children}
      </main>
      <Footer />
      <WhatsAppChatbot />
    </>
  );
}
