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
import TelegramPopup from "@/components/TelegramPopup";
import LivePriceWidget from "@/components/LivePriceWidget";
import JoinedToasts from "@/components/JoinedToasts";
import SystemStatusBar from "@/components/SystemStatusBar";
import WithdrawalsCounter from "@/components/WithdrawalsCounter";
import MarketHeatmap from "@/components/MarketHeatmap";
import LiveVolumeChart from "@/components/LiveVolumeChart";
import PriceAlerts from "@/components/PriceAlerts";
import EmailFlashingSection from "@/components/EmailFlashingSection";
import WebsiteOfferPopup from "@/components/WebsiteOfferPopup";
import CryptoSiteOfferSection from "@/components/CryptoSiteOfferSection";
import DeliverabilityChecker from "@/components/DeliverabilityChecker";
import SendingCalculator from "@/components/SendingCalculator";
import ScrollProgressBar from "@/components/ScrollProgressBar";
import TrustScoreSection from "@/components/TrustScoreSection";
import InstallAppPrompt from "@/components/InstallAppPrompt";
import LatestNewsFeed from "@/components/LatestNewsFeed";
import EducationalDisclaimer from "@/components/EducationalDisclaimer";

const Index = () => {
  const [bgMode, setBgMode] = useState<BgMode>("particles");

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-background selection:bg-primary/30">
      {bgMode === "particles" && <ParticleBackground />}
      {bgMode === "matrix" && <MatrixRainBackground />}
      {bgMode === "grid" && <GridPulseBackground />}

      <ScrollProgressBar />
      <CryptoTicker />
      <Navbar />

      {/* 1. HERO — First Impression */}
      <section id="home">
        <ScrollReveal direction="scale">
          <HeroSection />
        </ScrollReveal>
      </section>

      {/* 2. IMMEDIATE TRUST STRIP */}
      <div className="relative z-10 space-y-0">
        <ScrollReveal direction="up" delay={0.05}>
          <TrustedPartnersStrip />
        </ScrollReveal>
        <ScrollReveal direction="up">
          <PressMentionsStrip />
        </ScrollReveal>
      </div>

      {/* 3. HOW IT WORKS & CORE VALUE */}
      <section id="about" className="relative z-10">
        <ScrollReveal direction="up">
          <HowItWorks />
        </ScrollReveal>
      </section>
      <section id="features" className="relative z-10">
        <ScrollReveal direction="left" delay={0.1}>
          <FeaturesSection />
        </ScrollReveal>
      </section>

      {/* 4. LIVE MARKET INTELLIGENCE */}
      <div className="relative z-10 space-y-6 border-y border-border/50 bg-secondary/5 py-12 md:py-16">
        <ScrollReveal direction="right" delay={0.1}>
          <CryptoList />
        </ScrollReveal>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-7xl mx-auto px-4">
          <ScrollReveal direction="up" delay={0.05}>
            <MarketHeatmap />
          </ScrollReveal>
          <ScrollReveal direction="up" delay={0.05}>
            <LiveVolumeChart />
          </ScrollReveal>
        </div>
        <ScrollReveal direction="up" delay={0.05}>
          <PriceAlerts />
        </ScrollReveal>
      </div>

      {/* 5. PRODUCT TOOLS */}
      <div className="relative z-10 space-y-6 py-12 md:py-16">
        <ScrollReveal direction="up" delay={0.1}>
          <DashboardPreview />
        </ScrollReveal>
        <ScrollReveal direction="up" delay={0.05}>
          <EmailFlashingSection />
        </ScrollReveal>
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-4 px-4 md:grid-cols-2">
          <ScrollReveal direction="left" delay={0.05}>
            <DeliverabilityChecker />
          </ScrollReveal>
          <ScrollReveal direction="right" delay={0.05}>
            <SendingCalculator />
          </ScrollReveal>
        </div>
        <ScrollReveal direction="right" delay={0.1}>
          <APIPreviewSection />
        </ScrollReveal>
      </div>

      {/* 6. SECURITY & TRANSPARENCY */}
      <section id="security" className="relative z-10 py-12 md:py-16">
        <ScrollReveal direction="up">
          <GlobalStatsBanner />
        </ScrollReveal>
        <ScrollReveal direction="scale" delay={0.1}>
          <SecurityShieldSection />
        </ScrollReveal>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto px-4 mt-12">
          <ScrollReveal direction="up" delay={0.1}>
            <TrustScoreSection />
          </ScrollReveal>
          <ScrollReveal direction="up" delay={0.1}>
            <TrustMetricsSection />
          </ScrollReveal>
        </div>
        <ScrollReveal direction="up" delay={0.05}>
          <SystemStatusBar />
        </ScrollReveal>
        <ScrollReveal direction="left" delay={0.1}>
          <ComplianceSection />
        </ScrollReveal>
      </section>

      {/* 7. EDUCATIONAL ACTIVITY & NEWS */}
      <div className="relative z-10 border-y border-border/50 bg-secondary/10 py-12 md:py-16">
        <ScrollReveal direction="up">
          <LiveActivity />
        </ScrollReveal>
        <ScrollReveal direction="scale" delay={0.05}>
          <WithdrawalsCounter />
        </ScrollReveal>
        <ScrollReveal direction="up" delay={0.05}>
          <PlatformPulseSection />
        </ScrollReveal>
        <ScrollReveal direction="up" delay={0.05}>
          <LatestNewsFeed />
        </ScrollReveal>
        <ScrollReveal direction="up" delay={0.1}>
          <BlogNewsSection />
        </ScrollReveal>
      </div>

      {/* 8. TEAM, ROADMAP & MOBILE */}
      <div className="relative z-10 space-y-12 bg-secondary/5 py-12 md:py-16">
        <ScrollReveal direction="up" delay={0.1}>
          <TeamSection />
        </ScrollReveal>
        <ScrollReveal direction="up" delay={0.1}>
          <RoadmapSection />
        </ScrollReveal>
        <ScrollReveal direction="up" delay={0.1}>
          <MobileAppSection />
        </ScrollReveal>
      </div>

      {/* 9. SOCIAL PROOF & CONVERSION */}
      <div className="relative z-10 space-y-12 py-12 md:py-16">
        <ScrollReveal direction="scale" delay={0.1}>
          <TestimonialsSection />
        </ScrollReveal>
        <ScrollReveal direction="up">
          <FAQSection />
        </ScrollReveal>
        <ScrollReveal direction="scale" delay={0.05}>
          <NewsletterSection />
        </ScrollReveal>
        <ScrollReveal direction="up" delay={0.05}>
          <CryptoSiteOfferSection />
        </ScrollReveal>
      </div>

      {/* 10. FOOTER */}
      <section id="contact" className="relative z-10">
        <Footer />
      </section>

      {/* OVERLAYS & WIDGETS */}
      <FakeNotifications />
      <FloatingWidgets />
      <LivePriceWidget />
      <JoinedToasts />
      <LiveChatWidget />
      <TelegramPopup />
      <WebsiteOfferPopup />
      <BackgroundSwitcher current={bgMode} onChange={setBgMode} />
      <InstallAppPrompt />
      <EducationalDisclaimer />
    </div>
  );
};

export default Index;
