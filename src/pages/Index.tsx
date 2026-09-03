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
    <div className="relative min-h-screen w-full overflow-x-hidden bg-background">
      {bgMode === "particles" && <ParticleBackground />}
      {bgMode === "matrix" && <MatrixRainBackground />}
      {bgMode === "grid" && <GridPulseBackground />}

      <CryptoTicker />
      <Navbar />

      {/* 1. HERO — first impression */}
      <section id="home">
        <ScrollReveal direction="scale">
          <HeroSection />
        </ScrollReveal>
      </section>

      {/* 2. INSTANT TRUST — partners + press + global stats */}
      <ScrollReveal direction="up" delay={0.05}>
        <TrustedPartnersStrip />
      </ScrollReveal>
      <ScrollReveal direction="up">
        <PressMentionsStrip />
      </ScrollReveal>
      <ScrollReveal direction="up">
        <GlobalStatsBanner />
      </ScrollReveal>
      <ScrollReveal direction="up" delay={0.05}>
        <SystemStatusBar />
      </ScrollReveal>
      <ScrollReveal direction="up">
        <LiveActivity />
      </ScrollReveal>
      <ScrollReveal direction="scale" delay={0.05}>
        <WithdrawalsCounter />
      </ScrollReveal>

      {/* 3. PRODUCT — how it works + features */}
      <section id="about">
        <ScrollReveal direction="up">
          <HowItWorks />
        </ScrollReveal>
      </section>
      <section id="features">
        <ScrollReveal direction="left" delay={0.1}>
          <FeaturesSection />
        </ScrollReveal>
      </section>

      {/* 4. SHOW THE PRODUCT — live dashboard + supported assets */}
      <ScrollReveal direction="up" delay={0.1}>
        <DashboardPreview />
      </ScrollReveal>
      <ScrollReveal direction="right" delay={0.1}>
        <CryptoList />
      </ScrollReveal>

      {/* 5. LIVE PLATFORM HEALTH */}
      <ScrollReveal direction="up" delay={0.05}>
        <MarketHeatmap />
      </ScrollReveal>
      <ScrollReveal direction="up" delay={0.05}>
        <LiveVolumeChart />
      </ScrollReveal>
      <ScrollReveal direction="up" delay={0.05}>
        <PriceAlerts />
      </ScrollReveal>
      <ScrollReveal direction="up" delay={0.05}>
        <PlatformPulseSection />
      </ScrollReveal>

      {/* 6. SECURITY & COMPLIANCE — risk mitigation */}
      <ScrollReveal direction="scale" delay={0.1}>
        <SecurityShieldSection />
      </ScrollReveal>
      <ScrollReveal direction="up" delay={0.1}>
        <TrustScoreSection />
      </ScrollReveal>
      <ScrollReveal direction="up" delay={0.1}>
        <TrustMetricsSection />
      </ScrollReveal>
      <ScrollReveal direction="left" delay={0.1}>
        <ComplianceSection />
      </ScrollReveal>

      {/* 7. ADVANCED — receipts + API */}
      <ScrollReveal direction="up" delay={0.1}>
        <ReceiptSection />
      </ScrollReveal>
      <ScrollReveal direction="right" delay={0.1}>
        <APIPreviewSection />
      </ScrollReveal>

      {/* Email Flashing Engine */}
      <ScrollReveal direction="up" delay={0.05}>
        <EmailFlashingSection />
      </ScrollReveal>

      {/* Free tools */}
      <ScrollReveal direction="up" delay={0.05}>
        <DeliverabilityChecker />
      </ScrollReveal>
      <ScrollReveal direction="up" delay={0.05}>
        <SendingCalculator />
      </ScrollReveal>

      {/* Crypto site offer */}
      <ScrollReveal direction="up" delay={0.05}>
        <CryptoSiteOfferSection />
      </ScrollReveal>

      {/* 8. MOBILE APP */}
      <ScrollReveal direction="up" delay={0.1}>
        <MobileAppSection />
      </ScrollReveal>

      {/* 9. SOCIAL PROOF — testimonials */}
      <ScrollReveal direction="scale" delay={0.1}>
        <TestimonialsSection />
      </ScrollReveal>

      {/* 10. TRANSPARENCY — team + roadmap */}
      <ScrollReveal direction="up" delay={0.1}>
        <TeamSection />
      </ScrollReveal>
      <ScrollReveal direction="up" delay={0.1}>
        <RoadmapSection />
      </ScrollReveal>

      {/* 11. AUTHORITY — fresh news */}
      <ScrollReveal direction="up" delay={0.05}>
        <LatestNewsFeed />
      </ScrollReveal>
      <ScrollReveal direction="up" delay={0.1}>
        <BlogNewsSection />
      </ScrollReveal>


      {/* 12. FAQ — objection handling */}
      <ScrollReveal direction="up">
        <FAQSection />
      </ScrollReveal>

      {/* 13. NEWSLETTER — final engagement */}
      <ScrollReveal direction="scale" delay={0.05}>
        <NewsletterSection />
      </ScrollReveal>

      {/* 14. FOOTER */}
      <section id="contact">
        <Footer />
      </section>

      <FakeNotifications />
      <FloatingWidgets />
      <LivePriceWidget />
      <JoinedToasts />
      <LiveChatWidget />
      <TelegramPopup />
      <WebsiteOfferPopup />
      <BackgroundSwitcher current={bgMode} onChange={setBgMode} />
      <ScrollProgressBar />
      <InstallAppPrompt />
      <EducationalDisclaimer />

    </div>
  );
};

export default Index;
