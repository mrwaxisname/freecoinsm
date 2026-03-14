import CryptoTicker from "@/components/CryptoTicker";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import LiveActivity from "@/components/LiveActivity";
import FeaturesSection from "@/components/FeaturesSection";
import CryptoList from "@/components/CryptoList";
import ReceiptSection from "@/components/ReceiptSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import FAQSection from "@/components/FAQSection";
import Footer from "@/components/Footer";
import FakeNotifications from "@/components/FakeNotifications";
import ScrollReveal from "@/components/ScrollReveal";
import ParticleBackground from "@/components/ParticleBackground";
import HowItWorks from "@/components/HowItWorks";

const Index = () => {
  return (
    <div className="min-h-screen w-full bg-background relative overflow-x-hidden">
      <ParticleBackground />
      <CryptoTicker />
      <Navbar />
      <ScrollReveal direction="scale">
        <HeroSection />
      </ScrollReveal>
      <ScrollReveal direction="up">
        <LiveActivity />
      </ScrollReveal>
      <ScrollReveal direction="left" delay={0.1}>
        <FeaturesSection />
      </ScrollReveal>
      <ScrollReveal direction="right" delay={0.1}>
        <CryptoList />
      </ScrollReveal>
      <ScrollReveal direction="up" delay={0.1}>
        <HowItWorks />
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
      <ScrollReveal direction="up">
        <Footer />
      </ScrollReveal>
      <FakeNotifications />
    </div>
  );
};

export default Index;
