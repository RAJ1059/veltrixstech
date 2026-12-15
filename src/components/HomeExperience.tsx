"use client";

import React, { useState } from "react";
import { SERVICES } from "@/data/site-data";
import { PageEffects } from "./PageEffects";
import { Navbar } from "./Navbar";
import { Hero } from "./Hero";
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


export function HomeExperience() {
  const [selectedService, setSelectedService] = useState<string>(
    SERVICES[0].title
  );

  return (
    <>
      <PageEffects />
      <Navbar />
      <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
        <Hero />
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
