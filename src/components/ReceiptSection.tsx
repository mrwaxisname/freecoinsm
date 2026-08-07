import { useState, useEffect } from "react";
import { Download, Share2, Check, Zap, Bot } from "lucide-react";
import { motion } from "framer-motion";

const platforms = ["Binance", "Cash App", "Trust Wallet", "Coinbase", "PayPal", "Bybit", "Zelle", "Venmo", "OKX", "Gcash", "Bitcoin", "Roqqu"];

const LOGIN_URL = "https://freecoinsms.name.ng/login";

const ReceiptSection = () => {
  const [receiptData, setReceiptData] = useState({
    amount: "0.00901678",
    usd: "500.00",
    hash: "0x7f8a...9b2c",
    date: "Mar 14, 2026",
    fee: "0.0001",
  });

  // Simulate receipt changing to look dynamic
  useEffect(() => {
    const amounts = [
      { amount: "0.00901678", usd: "500.00", hash: "0x7f8a...9b2c", fee: "0.0001" },
      { amount: "0.04520000", usd: "2,500.00", hash: "0x3c2d...4e1f", fee: "0.0003" },
      { amount: "1.25000000", usd: "84,125.00", hash: "0x9a1b...7d3c", fee: "0.0002" },
      { amount: "0.15000000", usd: "10,080.00", hash: "0x5e4f...2a8b", fee: "0.0001" },
    ];
    let idx = 0;
    const interval = setInterval(() => {
      idx = (idx + 1) % amounts.length;
      setReceiptData({ ...amounts[idx], date: "Mar 14, 2026" });
    }, 5000);
    return () => clearInterval(interval);
  }, []);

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
            <a href={LOGIN_URL} className="bg-primary text-primary-foreground px-8 py-3 rounded-lg font-semibold box-glow hover:opacity-90 transition-opacity">
              Start Generating
            </a>
          </div>

          {/* Animated receipt mockup */}
          <motion.div
            key={receiptData.amount}
            initial={{ opacity: 0.5, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
            className="bg-card border border-border rounded-2xl p-6 max-w-sm mx-auto"
          >
            <div className="flex items-center gap-2 mb-4">
              <Check className="w-5 h-5 text-primary" />
              <span className="text-primary font-semibold text-sm">Completed</span>
            </div>
            <p className="font-display text-xl font-bold text-foreground">{receiptData.amount} BTC</p>
            <p className="text-muted-foreground text-sm mb-4">${receiptData.usd} USD</p>
            <p className="text-muted-foreground text-xs italic mb-4">Gift to a friend</p>
            <div className="space-y-2 text-sm">
              {[
                ["Status", "Completed"],
                ["Date", receiptData.date],
                ["From", "My Wallet"],
                ["Network fee", `${receiptData.fee} BTC`],
                ["Tx Hash", receiptData.hash],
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
          </motion.div>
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
          <a href={LOGIN_URL} className="inline-block mt-6 text-primary text-sm hover:underline">View All Platforms</a>
        </div>
      </div>
    </section>
  );
};

export default ReceiptSection;
