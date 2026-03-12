import { Download, Share2, Check, Zap, Bot } from "lucide-react";

const platforms = ["Binance", "Cash App", "Trust Wallet", "Coinbase", "PayPal", "Bybit", "Zelle", "Venmo", "OKX", "Gcash", "Bitcoin", "Roqqu"];

const ReceiptSection = () => {
  return (
    <section className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-4">
          <p className="text-primary text-sm font-medium mb-2">Realistic Receipts</p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-2">Generate 100% Realistic Transaction Receipts</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-sm">
            Create authentic-looking transaction receipts for major crypto wallets and payment platforms.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 my-8">
          {["100% Realistic Design", "Explorer Integration", "12+ Platforms Supported", "Instant Download", "Shareable Links"].map((tag) => (
            <span key={tag} className="text-xs px-3 py-1 rounded-full gradient-border bg-secondary/30 text-muted-foreground">{tag}</span>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center mb-12">
          {/* Feature badges */}
          <div className="flex flex-col items-center gap-6">
            <div className="flex gap-4">
              {[
                { icon: Check, label: "Encrypted" },
                { icon: Zap, label: "Instant" },
                { icon: Bot, label: "Automated" },
              ].map((b) => (
                <div key={b.label} className="flex flex-col items-center gap-2 p-4 rounded-xl bg-card border border-border">
                  <b.icon className="w-6 h-6 text-primary" />
                  <span className="text-xs text-muted-foreground">{b.label}</span>
                </div>
              ))}
            </div>
            <button className="bg-primary text-primary-foreground px-8 py-3 rounded-lg font-semibold box-glow hover:opacity-90 transition-opacity">
              Start Generating
            </button>
          </div>

          {/* Receipt mockup */}
          <div className="bg-card border border-border rounded-2xl p-6 max-w-sm mx-auto">
            <div className="flex items-center gap-2 mb-4">
              <Check className="w-5 h-5 text-primary" />
              <span className="text-primary font-semibold text-sm">Completed</span>
            </div>
            <p className="font-display text-xl font-bold text-foreground">0.00901678 BTC</p>
            <p className="text-muted-foreground text-sm mb-4">$500.00 USD</p>
            <p className="text-muted-foreground text-xs italic mb-4">Gift to a friend</p>
            <div className="space-y-2 text-sm">
              {[
                ["Status", "Completed"],
                ["Date", "Mar 12, 2026"],
                ["From", "My Wallet"],
                ["Network fee", "0.0001 BTC"],
                ["Tx Hash", "0x7f8a...9b2c"],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between">
                  <span className="text-muted-foreground">{k}</span>
                  <span className="text-foreground">{v}</span>
                </div>
              ))}
            </div>
            <div className="flex gap-3 mt-6">
              <button className="flex-1 flex items-center justify-center gap-2 py-2 rounded-lg bg-secondary text-foreground text-sm">
                <Download className="w-4 h-4" /> Save
              </button>
              <button className="flex-1 flex items-center justify-center gap-2 py-2 rounded-lg bg-secondary text-foreground text-sm">
                <Share2 className="w-4 h-4" /> Share
              </button>
            </div>
          </div>
        </div>

        {/* Platforms */}
        <div className="text-center">
          <h3 className="text-foreground font-semibold mb-4">Supported Platforms</h3>
          <div className="flex flex-wrap items-center justify-center gap-3">
            {platforms.map((p) => (
              <span key={p} className="px-4 py-2 rounded-lg bg-card border border-border text-sm text-muted-foreground hover:border-primary/30 transition-colors">
                {p}
              </span>
            ))}
          </div>
          <button className="mt-6 text-primary text-sm hover:underline">View All Platforms</button>
        </div>
      </div>
    </section>
  );
};

export default ReceiptSection;
