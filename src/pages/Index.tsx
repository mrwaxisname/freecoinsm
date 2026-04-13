import { useState } from "react";
import CryptoTicker from "@/components/CryptoTicker";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import TrustedPartnersStrip from "@/components/TrustedPartnersStrip";
import HowItWorks from "@/components/HowItWorks";
import FeaturesSection from "@/components/FeaturesSection";
import CryptoList from "@/components/CryptoList";
import LiveActivity from "@/components/LiveActivity";
import PlatformPulseSection from "@/components/PlatformPulseSection";
import SecurityShieldSection from "@/components/SecurityShieldSection";
import GlobalStatsBanner from "@/components/GlobalStatsBanner";
import ReceiptSection from "@/components/ReceiptSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import PricingSection from "@/components/PricingSection";
import FAQSection from "@/components/FAQSection";
import Footer from "@/components/Footer";
import FakeNotifications from "@/components/FakeNotifications";
import ScrollReveal from "@/components/ScrollReveal";
import ComplianceSection from "@/components/ComplianceSection";
import APIPreviewSection from "@/components/APIPreviewSection";
import DashboardPreview from "@/components/DashboardPreview";
import ParticleBackground from "@/components/ParticleBackground";
import MatrixRainBackground from "@/components/MatrixRainBackground";
import GridPulseBackground from "@/components/GridPulseBackground";
import BackgroundSwitcher, { type BgMode } from "@/components/BackgroundSwitcher";
import FloatingWidgets from "@/components/FloatingWidgets";
import RoadmapSection from "@/components/RoadmapSection";
import NewsletterSection from "@/components/NewsletterSection";
import TeamSection from "@/components/TeamSection";
import PressMentionsStrip from "@/components/PressMentionsStrip";
import LiveChatWidget from "@/components/LiveChatWidget";
import TrustMetricsSection from "@/components/TrustMetricsSection";
import MobileAppSection from "@/components/MobileAppSection";
import BlogNewsSection from "@/components/BlogNewsSection";

const Index = () => {
  const [bgMode, setBgMode] = useState<BgMode>("particles");

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-background">
      {bgMode === "particles" && <ParticleBackground />}
      {bgMode === "matrix" && <MatrixRainBackground />}
      {bgMode === "grid" && <GridPulseBackground />}

      <CryptoTicker />
      <Navbar />

      {/* 1. Hero — first impression */}
      <section id="home">
        <ScrollReveal direction="scale">
          <HeroSection />
        </ScrollReveal>
      </section>

      {/* 2. Social proof strip — immediate credibility */}
      <ScrollReveal direction="up" delay={0.05}>
        <TrustedPartnersStrip />
      </ScrollReveal>
      <ScrollReveal direction="up">
        <PressMentionsStrip />
      </ScrollReveal>
      <ScrollReveal direction="up">
        <GlobalStatsBanner />
      </ScrollReveal>

      {/* 3. How it works — explain the product */}
      <section id="about">
        <ScrollReveal direction="up">
          <HowItWorks />
        </ScrollReveal>
      </section>

      {/* 4. Features — what you get */}
      <section id="features">
        <ScrollReveal direction="left" delay={0.1}>
          <FeaturesSection />
        </ScrollReveal>
      </section>

      {/* 5. Live dashboard preview — show the product */}
      <ScrollReveal direction="up" delay={0.1}>
        <DashboardPreview />
      </ScrollReveal>

      {/* 6. Supported assets — depth of offering */}
      <ScrollReveal direction="right" delay={0.1}>
        <CryptoList />
      </ScrollReveal>

      {/* 7. Platform health & live activity — real-time trust */}
      <ScrollReveal direction="up" delay={0.05}>
        <PlatformPulseSection />
      </ScrollReveal>
      <ScrollReveal direction="up">
        <LiveActivity />
      </ScrollReveal>

      {/* 8. Security & compliance — risk mitigation */}
      <ScrollReveal direction="scale" delay={0.1}>
        <SecurityShieldSection />
      </ScrollReveal>
      <ScrollReveal direction="up" delay={0.1}>
        <TrustMetricsSection />
      </ScrollReveal>
      <ScrollReveal direction="left" delay={0.1}>
        <ComplianceSection />
      </ScrollReveal>

      {/* 9. Receipts & API — advanced capabilities */}
      <ScrollReveal direction="up" delay={0.1}>
        <ReceiptSection />
      </ScrollReveal>
      <ScrollReveal direction="right" delay={0.1}>
        <APIPreviewSection />
      </ScrollReveal>

      {/* 10. Mobile app — cross-platform reach */}
      <ScrollReveal direction="up" delay={0.1}>
        <MobileAppSection />
      </ScrollReveal>

      {/* 11. Testimonials — user validation */}
      <ScrollReveal direction="scale" delay={0.1}>
        <TestimonialsSection />
      </ScrollReveal>

      {/* 12. Pricing — conversion point */}
      <section id="pricing">
        <ScrollReveal direction="up" delay={0.1}>
          <PricingSection />
        </ScrollReveal>
      </section>

      {/* 13. Team & Roadmap — transparency */}
      <ScrollReveal direction="up" delay={0.1}>
        <TeamSection />
      </ScrollReveal>
      <ScrollReveal direction="up" delay={0.1}>
        <RoadmapSection />
      </ScrollReveal>

      {/* 14. Blog/News — freshness & authority */}
      <ScrollReveal direction="up" delay={0.1}>
        <BlogNewsSection />
      </ScrollReveal>

      {/* 15. FAQ — objection handling */}
      <ScrollReveal direction="up">
        <FAQSection />
      </ScrollReveal>

      {/* 16. Newsletter & Footer — final engagement */}
      <ScrollReveal direction="scale" delay={0.05}>
        <NewsletterSection />
      </ScrollReveal>
      <section id="contact">
        <Footer />
      </section>

      <FakeNotifications />
      <FloatingWidgets />
      <LiveChatWidget />
      <BackgroundSwitcher current={bgMode} onChange={setBgMode} />
    </div>
  );
};

export default Index;
