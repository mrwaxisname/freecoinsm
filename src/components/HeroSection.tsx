import { ArrowRight, Shield, Zap, Globe, Eye } from "lucide-react";

const LOGIN_URL = "https://freecoinsms.site/login";

const HeroSection = () => {
  return (
    <section id="home" className="relative min-h-screen flex flex-col items-center justify-center text-center px-4 pt-32 pb-20 overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,hsl(152_100%_50%/0.05)_0%,transparent_70%)]" />
      <div className="absolute top-1/4 left-20 w-20 h-20 border border-primary/20 rounded-2xl animate-float opacity-30">
        <Shield className="w-8 h-8 text-primary m-auto mt-5" />
      </div>
      <div className="absolute top-1/3 right-20 w-20 h-20 border border-primary/20 rounded-2xl animate-float opacity-30" style={{ animationDelay: "2s" }}>
        <Zap className="w-8 h-8 text-primary m-auto mt-5" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full gradient-border bg-secondary/50 mb-8">
          <Globe className="w-4 h-4 text-primary" />
          <span className="text-sm text-muted-foreground">DEMO PLATFORM ONLY • NO REAL TRANSACTIONS</span>
        </div>

        <h1 className="font-display text-5xl md:text-7xl font-black tracking-wider mb-2 text-foreground">
          FREECOINSMS
        </h1>
        <p className="font-display text-4xl md:text-6xl font-black text-primary text-glow-strong mb-6">
          V2.0
        </p>
        <h2 className="text-xl md:text-2xl text-muted-foreground mb-6">
          Advanced Crypto Wallet Control
        </h2>
        <p className="text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
          Explore the power of FREECOINSMS — your ultimate AI-powered tool for mailing and flashing crypto wallets. Send any amount of coin or currency with our easy-to-use platform.
        </p>

        <div className="flex items-center justify-center gap-4 mb-16">
          <a href={LOGIN_URL} className="bg-primary text-primary-foreground px-8 py-3 rounded-lg font-semibold flex items-center gap-2 hover:opacity-90 transition-opacity box-glow">
            Get Started <ArrowRight className="w-4 h-4" />
          </a>
          <a href={LOGIN_URL} className="text-foreground px-8 py-3 rounded-lg font-semibold border border-border hover:border-primary/50 transition-colors">
            Login
          </a>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          {[
            { value: "10,000+", label: "Recent Transactions" },
            { value: "100%", label: "Success Rate" },
            { value: "24/7", label: "Availability" },
            { value: "2s", label: "Avg Response" },
          ].map((stat) => (
            <div key={stat.label}>
              <p className="font-display text-2xl md:text-3xl font-bold text-primary text-glow">{stat.value}</p>
              <p className="text-muted-foreground text-sm mt-1">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Badges */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          {[
            { icon: Shield, label: "256-bit Encryption" },
            { icon: Zap, label: "Instant Delivery" },
            { icon: Eye, label: "No Logs Policy" },
            { icon: Globe, label: "Anonymous" },
          ].map((badge) => (
            <div key={badge.label} className="flex items-center gap-2 px-4 py-2 rounded-full gradient-border bg-secondary/30 text-sm text-muted-foreground">
              <badge.icon className="w-4 h-4 text-primary" />
              {badge.label}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
