import banner from "@/assets/website-promo-banner.png.asset.json";
import { Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

const PromoBanner = () => (
  <section aria-label="Website design offer" className="px-4">
    <div className="mx-auto max-w-5xl space-y-4">
      <img
        src={banner.url}
        alt="Website design promotion: 30% discount on broker, courier delivery, online banking, and other websites. Fast, reliable, professional."
        className="block w-full h-auto object-contain"
        loading="lazy"
        width="1044"
        height="670"
      />
      <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted-foreground">Interested in a website? Speak with us about your project.</p>
        <Button asChild className="w-full sm:w-auto shrink-0">
          <a href="tel:+2348165211547" aria-label="Call +234 816 521 1547 to ask about website design">
            <Phone aria-hidden="true" /> Call to discuss your website
          </a>
        </Button>
      </div>
    </div>
  </section>
);

export default PromoBanner;
