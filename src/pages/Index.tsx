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

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <CryptoTicker />
      <Navbar />
      <HeroSection />
      <LiveActivity />
      <FeaturesSection />
      <CryptoList />
      <ReceiptSection />
      <TestimonialsSection />
      <FAQSection />
      <Footer />
      <FakeNotifications />
    </div>
  );
};

export default Index;
