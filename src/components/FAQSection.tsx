import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { HelpCircle } from "lucide-react";
import { motion } from "framer-motion";

const faqs = [
  { q: "Do I need multiple subscriptions to use all features?", a: "No, a single subscription gives you access to all features including wallet mailing, receipt generation, and AI tools." },
  { q: "Is FREECOINSMS safe and private to use?", a: "Yes, we use military-grade 256-bit encryption and maintain a strict no-logs policy. All transactions are completely anonymous." },
  { q: "Can I generate receipts for any wallet platform?", a: "Yes, we support 12+ major platforms including Binance, Coinbase, Trust Wallet, Cash App, PayPal, and more." },
  { q: "Is there a limit to how many emails I can send?", a: "Limits depend on your subscription plan. Our premium plans offer unlimited sending capabilities." },
  { q: "What if I don't see the wallet or coin I need?", a: "We continuously add new wallets and coins. Contact our support team and we'll add it for you." },
  { q: "What payment methods do you accept?", a: "We accept all major cryptocurrencies as well as traditional payment methods." },
  { q: "Can I get a refund if I'm not satisfied?", a: "Yes, we offer a satisfaction guarantee. Contact our support team for refund requests." },
];

const FAQSection = () => {
  return (
    <section id="faq" className="py-24 px-4 bg-secondary/5">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-16">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/20 bg-primary/5 text-xs text-primary font-bold mb-6"
          >
            <HelpCircle className="w-4 h-4" />
            Help Center
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-black text-foreground mb-4 tracking-tight">Frequently Asked <span className="text-primary">Questions</span></h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">Everything you need to know about the FREECOINSMS ecosystem.</p>
        </div>

        <div className="grid grid-cols-1 gap-4">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, i) => (
              <AccordionItem 
                key={i} 
                value={`item-${i}`} 
                className="bg-card border border-border/60 rounded-2xl px-6 py-2 transition-all hover:border-primary/30 shadow-sm"
              >
                <AccordionTrigger className="text-foreground text-lg font-bold hover:no-underline text-left py-4">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-base leading-relaxed pb-6">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
