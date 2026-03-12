import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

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
    <section id="about" className="py-20 px-4">
      <div className="container mx-auto max-w-3xl">
        <div className="text-center mb-12">
          <p className="text-primary text-sm font-medium mb-2">Help Center</p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-2">Frequently Asked Questions</h2>
          <p className="text-muted-foreground">Everything you need to know about FREECOINSMS.</p>
        </div>

        <Accordion type="single" collapsible className="space-y-3">
          {faqs.map((faq, i) => (
            <AccordionItem key={i} value={`item-${i}`} className="bg-card border border-border rounded-xl px-5">
              <AccordionTrigger className="text-foreground text-sm font-medium hover:no-underline">
                {faq.q}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground text-sm">
                {faq.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};

export default FAQSection;
