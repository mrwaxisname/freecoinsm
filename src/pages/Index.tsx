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
import ParticleBackground from "@/components/ParticleBackground";

const Index = () => {
  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-background">
      <ParticleBackground />
      <CryptoTicker />
      <Navbar />
      <section id="home">
        <ScrollReveal direction="scale">
          <HeroSection />
        </ScrollReveal>
      </section>
      <ScrollReveal direction="up" delay={0.05}>
        <TrustedPartnersStrip />
      </ScrollReveal>
      <ScrollReveal direction="up">
        <GlobalStatsBanner />
      </ScrollReveal>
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
      <ScrollReveal direction="up" delay={0.05}>
        <PlatformPulseSection />
      </ScrollReveal>
      <ScrollReveal direction="scale" delay={0.1}>
        <SecurityShieldSection />
      </ScrollReveal>
      <ScrollReveal direction="right" delay={0.1}>
        <CryptoList />
      </ScrollReveal>
      <ScrollReveal direction="up">
        <LiveActivity />
      </ScrollReveal>
      <ScrollReveal direction="up" delay={0.1}>
        <ReceiptSection />
      </ScrollReveal>
      <ScrollReveal direction="scale" delay={0.1}>
        <TestimonialsSection />
      </ScrollReveal>
      <ScrollReveal direction="up">
        <FAQSection />
      </ScrollReveal>
      <section id="contact">
        <Footer />
      </section>
      <FakeNotifications />
    </div>
  );
};

export default Index;
