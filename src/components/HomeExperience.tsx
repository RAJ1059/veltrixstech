"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import { SERVICES } from "@/data/site-data";
import { Preloader } from "./Preloader";
import { useIdleReady } from "@/lib/useIdleReady";
import { PageEffects } from "./PageEffects";
import { Navbar } from "./Navbar";
import { Hero } from "./Hero";
import { AscentSection } from "./AscentSection";
import { TrustMarquee } from "./TrustMarquee";
import { AboutSection } from "./AboutSection";
import { ServicesSection } from "./ServicesSection";
import { ProcessSection } from "./ProcessSection";
import { WhyChooseSection } from "./WhyChooseSection";
import { PortfolioSection } from "./PortfolioSection";
import { ResultsSection } from "./ResultsSection";
import { TestimonialsSection } from "./TestimonialsSection";
import { InsightsSection } from "./InsightsSection";
import { ContactCtaSection } from "./ContactCtaSection";
import { Footer } from "./Footer";
import { WhatsAppChatbot } from "./WhatsAppChatbot";

// GSAP + Lenis load after first paint, off the critical path.
const AnimationSystem = dynamic(() => import("./AnimationSystem"), { ssr: false });

export function HomeExperience() {
  const animationsReady = useIdleReady(300);
  const [selectedService, setSelectedService] = useState<string>(
    SERVICES[0].title
  );

  return (
    <>
      <Preloader />
      <PageEffects />
      {animationsReady && <AnimationSystem />}
      <Navbar />
      <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
        <Hero />
        <AscentSection />
        <TrustMarquee />
        <AboutSection />
        <ServicesSection onSelectService={setSelectedService} />
        <ProcessSection />
        <WhyChooseSection />
        <PortfolioSection />
        <ResultsSection />
        <TestimonialsSection />
        <InsightsSection />
        <ContactCtaSection
          selectedService={selectedService}
          onServiceChange={setSelectedService}
        />
      </main>
      <Footer onSelectService={setSelectedService} />
      <WhatsAppChatbot />
    </>
  );
}
