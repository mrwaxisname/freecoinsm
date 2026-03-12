import { Eye, Target, Bot, Wallet, Shield, Globe, Cpu, Fingerprint, RefreshCw, Server } from "lucide-react";

const stats = [
  { icon: Eye, value: "100%", label: "Anonymous", title: "Total Privacy", desc: "Unique and intriguing security features for those considering privacy and complete anonymity." },
  { icon: Target, value: "99.9%", label: "Success Rate", title: "Results Guaranteed", desc: "For professionals chasing results and wallet deliverability success with proven track record." },
  { icon: Bot, value: "50+", label: "AI Tools", title: "Advanced Tools", desc: "Representing a transformative journey through advanced email delivery technology." },
  { icon: Wallet, value: "100+", label: "Wallets", title: "All Wallets Supported", desc: "Flash any crypto wallet including Trust, MetaMask, Coinbase, and 100+ other platforms." },
];

const features = [
  { icon: Shield, title: "Stealth Mode", desc: "Completely invisible transactions with no traceability." },
  { icon: Fingerprint, title: "Biometric Auth", desc: "Advanced fingerprint and face recognition security." },
  { icon: RefreshCw, title: "Real-Time Sync", desc: "Instant synchronization across all devices." },
  { icon: Server, title: "Decentralized", desc: "No central servers, fully distributed network." },
];

const FeaturesSection = () => {
  return (
    <section id="features" className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        {/* Stat cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {stats.map((s) => (
            <div key={s.title} className="p-6 rounded-2xl bg-card border border-border hover:border-primary/30 transition-all group">
              <div className="flex items-center gap-3 mb-4">
                <p className="font-display text-3xl font-bold text-primary text-glow">{s.value}</p>
                <span className="text-xs text-muted-foreground">{s.label}</span>
              </div>
              <h3 className="text-foreground font-semibold mb-2">{s.title}</h3>
              <p className="text-muted-foreground text-sm">{s.desc}</p>
            </div>
          ))}
        </div>

        {/* About section */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">FREECOINSMS – The Crypto Wallet Mailer</h2>
          <p className="text-muted-foreground max-w-3xl mx-auto">
            Launched in 2023, FREECOINSMS is the first AI-powered platform built for mailing and flashing all types of crypto wallets with complete privacy and security.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {[
            { icon: Shield, title: "Military-Grade Security", desc: "All wallet mails are encrypted and fully hidden from third parties." },
            { icon: Globe, title: "Global Coverage", desc: "Support for all major cryptocurrencies and tokens worldwide." },
            { icon: Cpu, title: "AI-Powered", desc: "Activate keys, track mails, and manage everything with intelligent automation." },
          ].map((f) => (
            <div key={f.title} className="p-6 rounded-2xl bg-card border border-border text-center">
              <f.icon className="w-10 h-10 text-primary mx-auto mb-4" />
              <h3 className="text-foreground font-semibold mb-2">{f.title}</h3>
              <p className="text-muted-foreground text-sm">{f.desc}</p>
            </div>
          ))}
        </div>

        {/* Advanced features grid */}
        <div className="text-center mb-8">
          <h3 className="text-2xl font-bold text-foreground mb-2">Advanced Crypto Features</h3>
          <p className="text-muted-foreground text-sm">Industry-leading technology for secure and anonymous transactions</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {features.map((f) => (
            <div key={f.title} className="p-5 rounded-xl bg-card border border-border hover:border-primary/30 transition-all">
              <f.icon className="w-8 h-8 text-primary mb-3" />
              <h4 className="text-foreground font-semibold text-sm mb-1">{f.title}</h4>
              <p className="text-muted-foreground text-xs">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
