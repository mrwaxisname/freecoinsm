import { MessageCircle, Check, Rocket, Wallet, LineChart, Shield, Sparkles, Zap } from "lucide-react";

const WHATSAPP = "https://wa.me/16505604192?text=Hi%2C%20I%20want%20a%20crypto%20website%20for%20%2410";
const PHONE_DISPLAY = "+1 (650) 560-4192";

const kinds = [
  { icon: Wallet, title: "Crypto Wallet Sites", desc: "Multi-chain wallet UIs with connect buttons & balances." },
  { icon: LineChart, title: "Exchange & Trading", desc: "Live charts, order books, buy/sell flows." },
  { icon: Rocket, title: "Token Launch / ICO", desc: "Presale pages, tokenomics, roadmap, whitelist." },
  { icon: Shield, title: "Airdrop & Claim Pages", desc: "Task widgets, wallet claim, referral tracking." },
  { icon: Sparkles, title: "NFT Mint Sites", desc: "Countdown, mint button, rarity gallery." },
  { icon: Zap, title: "Crypto Landing Pages", desc: "High-converting landing pages ready in 24 hours." },
];

const included = [
  "Custom branded design",
  "Fully mobile responsive",
  "Wallet connect integration",
  "Live price / market data",
  "SEO-optimized & fast",
  "Delivered in 24–48 hours",
];

const CryptoSiteOfferSection = () => {
  return (
    <section id="crypto-sites" className="py-20 px-4 relative">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/30 text-xs text-primary mb-4">
            <Sparkles className="w-3 h-3" /> Limited-time offer
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-3">
            Any Crypto Website — <span className="text-primary text-glow">Only $10</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Wallet sites, exchanges, token launches, airdrops, NFT mint pages, crypto landing pages — professionally built and delivered fast. Pay only <span className="text-primary font-semibold">$10</span>.
          </p>
        </div>

        {/* Pricing highlight card */}
        <div className="max-w-2xl mx-auto mb-10 p-6 md:p-8 rounded-2xl bg-gradient-to-br from-primary/15 to-transparent border border-primary/40 box-glow-strong text-center">
          <p className="text-xs uppercase tracking-widest text-muted-foreground mb-2">Flat price — no hidden fees</p>
          <div className="flex items-baseline justify-center gap-2 mb-4">
            <span className="font-display text-6xl md:text-7xl font-bold text-primary">$10</span>
            <span className="text-muted-foreground text-sm">/ complete website</span>
          </div>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-left max-w-md mx-auto mb-6">
            {included.map((item) => (
              <li key={item} className="flex items-center gap-2 text-sm text-foreground">
                <Check className="w-4 h-4 text-primary shrink-0" />
                {item}
              </li>
            ))}
          </ul>
          <a
            href={WHATSAPP}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity box-glow"
          >
            <MessageCircle className="w-5 h-5" />
            Contact on WhatsApp: {PHONE_DISPLAY}
          </a>
          <p className="text-[11px] text-muted-foreground mt-3">Reply usually within minutes • 24/7</p>
        </div>

        {/* Site types grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {kinds.map((k) => (
            <div key={k.title} className="p-5 rounded-xl bg-card border border-border hover:border-primary/40 transition-all group">
              <k.icon className="w-8 h-8 text-primary mb-3 group-hover:scale-110 transition-transform" />
              <h4 className="text-foreground font-semibold mb-1">{k.title}</h4>
              <p className="text-muted-foreground text-sm">{k.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CryptoSiteOfferSection;
