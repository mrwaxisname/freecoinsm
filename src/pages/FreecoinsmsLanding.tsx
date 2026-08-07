import { Helmet } from "react-helmet-async";
import { Mail, MessageSquare, Zap, ShieldCheck, Globe2, Rocket, Check } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const LOGIN_URL = "https://freecoinsms.name.ng/login";
const SITE_URL = "https://freecoinsms.site";

const features = [
  { icon: Mail, title: "Unlimited Email Sender", desc: "Send unlimited bulk and transactional emails with industry-leading deliverability and inbox placement." },
  { icon: MessageSquare, title: "Bulk SMS Delivery", desc: "Reach global audiences instantly with high-throughput SMS routes and real-time delivery reports." },
  { icon: Zap, title: "Free Crypto SMS Alerts", desc: "Real-time wallet, price, and transaction alerts delivered straight to any phone, worldwide." },
  { icon: ShieldCheck, title: "Enterprise Email Marketing", desc: "Segmented campaigns, A/B testing, automation flows, and compliance-grade infrastructure." },
  { icon: Globe2, title: "Global Coverage", desc: "Reach inboxes and phones in 200+ countries with localized routing and carrier-grade uptime." },
  { icon: Rocket, title: "Lightning Fast API", desc: "REST and SMTP APIs built for scale — integrate in minutes and send millions per day." },
];

const testimonials = [
  { name: "Adaeze O.", role: "Growth Lead", quote: "FREECOINSMS unlimited email sender doubled our open rates in two weeks. Best email marketing tool we've used." },
  { name: "Daniel K.", role: "SaaS Founder", quote: "The bulk SMS API is rock solid. Free crypto SMS alerts keep our community engaged 24/7." },
  { name: "Mei L.", role: "Marketing Director", quote: "Finally, an unlimited email and SMS sender that actually delivers. Inbox placement is unmatched." },
];

const faqs = [
  { q: "What is FREECOINSMS?", a: "FREECOINSMS is an unlimited email and SMS sender platform offering bulk SMS, free crypto SMS alerts, and enterprise email marketing tools for businesses of every size." },
  { q: "Is the email sender truly unlimited?", a: "Yes. Paid plans include unlimited email sending volume with high-deliverability infrastructure and dedicated IPs available on higher tiers." },
  { q: "Can I send bulk SMS globally?", a: "Yes. Our bulk SMS network covers 200+ countries with direct carrier connections and real-time delivery receipts." },
  { q: "Do you offer free crypto SMS alerts?", a: "Yes. FREECOINSMS provides free crypto SMS alerts for price movements, wallet activity, and transaction confirmations." },
  { q: "Is there an API for the email marketing tool?", a: "Yes. We provide REST and SMTP APIs with SDKs, webhooks, and detailed analytics for full programmatic control." },
];

const FreecoinsmsLanding = () => {
  const orgSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "FREECOINSMS",
    url: SITE_URL,
    logo: `${SITE_URL}/favicon.jpg`,
    sameAs: ["https://t.me/freecoinsms"],
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "FREECOINSMS",
    url: SITE_URL,
    potentialAction: {
      "@type": "SearchAction",
      target: `${SITE_URL}/?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };

  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: "FREECOINSMS Unlimited Email & SMS Sender",
    description: "Unlimited email sender, bulk SMS, free crypto SMS, and enterprise email marketing tool.",
    brand: { "@type": "Brand", name: "FREECOINSMS" },
    aggregateRating: { "@type": "AggregateRating", ratingValue: "4.9", reviewCount: "1284" },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <>
      <Helmet>
        <title>FREECOINSMS — Unlimited Email Sender, Bulk SMS & Email Marketing Tool</title>
        <meta name="description" content="FREECOINSMS is the leading unlimited email sender, bulk SMS, and free crypto SMS platform. Power your email marketing with global delivery and a fast API." />
        <link rel="canonical" href={`${SITE_URL}/freecoinsms`} />
        <meta property="og:title" content="FREECOINSMS — Unlimited Email & SMS Sender" />
        <meta property="og:description" content="Unlimited email sender, bulk SMS, free crypto SMS, and enterprise email marketing tool." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={`${SITE_URL}/freecoinsms`} />
        <meta property="og:image" content={`${SITE_URL}/favicon.jpg`} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="FREECOINSMS — Unlimited Email & SMS Sender" />
        <meta name="twitter:description" content="Unlimited email sender, bulk SMS, free crypto SMS, and email marketing tool." />
        <script type="application/ld+json">{JSON.stringify(orgSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(websiteSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(productSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
      </Helmet>

      <Navbar />

      <main className="pt-24">
        {/* HERO */}
        <section aria-labelledby="hero-heading" className="container mx-auto px-4 py-16 md:py-24 text-center">
          <p className="text-primary text-sm font-display tracking-widest uppercase mb-4">Unlimited Email & SMS Sender</p>
          <h1 id="hero-heading" className="font-display text-4xl md:text-6xl font-black text-foreground leading-tight mb-6">
            Send Unlimited Emails, Bulk SMS & Free Crypto SMS — Worldwide
          </h1>
          <p className="text-muted-foreground text-base md:text-lg max-w-2xl mx-auto mb-8">
            FREECOINSMS is the all-in-one email marketing tool and bulk SMS platform built for unlimited deliverability, real-time crypto SMS alerts, and enterprise-grade scale.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a href={LOGIN_URL} className="bg-primary text-primary-foreground px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity">
              Start Sending Free
            </a>
            <a href="#features" className="border border-border text-foreground px-6 py-3 rounded-lg font-semibold hover:border-primary hover:text-primary transition-colors">
              Explore Features
            </a>
          </div>
        </section>

        {/* FEATURES */}
        <section id="features" aria-labelledby="features-heading" className="container mx-auto px-4 py-16">
          <header className="text-center mb-12">
            <h2 id="features-heading" className="font-display text-3xl md:text-4xl font-bold text-foreground mb-3">
              Why FREECOINSMS Is the #1 Unlimited Email & Bulk SMS Tool
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Built for marketers, developers, and crypto teams who need reliable email marketing, bulk SMS, and free crypto SMS at any scale.
            </p>
          </header>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map(({ icon: Icon, title, desc }) => (
              <article key={title} className="bg-card border border-border rounded-xl p-6 hover:border-primary/60 transition-colors">
                <div className="w-11 h-11 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-display font-semibold text-foreground text-lg mb-2">{title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{desc}</p>
              </article>
            ))}
          </div>
        </section>

        {/* TESTIMONIALS */}
        <section aria-labelledby="testimonials-heading" className="container mx-auto px-4 py-16">
          <header className="text-center mb-12">
            <h2 id="testimonials-heading" className="font-display text-3xl md:text-4xl font-bold text-foreground mb-3">
              Trusted by Senders Worldwide
            </h2>
            <p className="text-muted-foreground">Real results from teams using our unlimited email and SMS platform.</p>
          </header>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <figure key={t.name} className="bg-card border border-border rounded-xl p-6">
                <blockquote className="text-foreground text-sm leading-relaxed mb-4">“{t.quote}”</blockquote>
                <figcaption className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-primary/20 flex items-center justify-center text-primary font-display font-bold text-sm">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <div className="text-foreground text-sm font-semibold">{t.name}</div>
                    <div className="text-muted-foreground text-xs">{t.role}</div>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section aria-labelledby="faq-heading" className="container mx-auto px-4 py-16">
          <header className="text-center mb-12">
            <h2 id="faq-heading" className="font-display text-3xl md:text-4xl font-bold text-foreground mb-3">
              Frequently Asked Questions
            </h2>
            <p className="text-muted-foreground">Everything you need to know about our unlimited email sender and bulk SMS tool.</p>
          </header>
          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((f) => (
              <details key={f.q} className="group bg-card border border-border rounded-xl p-5">
                <summary className="cursor-pointer font-display font-semibold text-foreground flex items-center justify-between">
                  {f.q}
                  <Check className="w-4 h-4 text-primary opacity-0 group-open:opacity-100 transition-opacity" />
                </summary>
                <p className="text-muted-foreground text-sm mt-3 leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section aria-labelledby="cta-heading" className="container mx-auto px-4 py-16 text-center">
          <h2 id="cta-heading" className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
            Start Sending Unlimited Emails & SMS Today
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto mb-6">
            Join thousands of teams using FREECOINSMS as their go-to email marketing tool and bulk SMS provider.
          </p>
          <a href={LOGIN_URL} className="inline-block bg-primary text-primary-foreground px-8 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity">
            Get Started Free
          </a>
        </section>
      </main>

      <Footer />
    </>
  );
};

export default FreecoinsmsLanding;
