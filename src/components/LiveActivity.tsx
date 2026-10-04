import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { EducationBadge } from "./EducationalDisclaimer";
import { DEMO_ACTIVITY_INTERVAL_MS, DEMO_ACTIVITY_VISIBLE_COUNT } from "@/lib/demo-activity";

const platforms = ["Binance", "Coinbase", "Luno", "Crypto.com", "Kraken", "KuCoin", "Bybit", "OKX", "Gate.io", "Bitfinex"];
const coins = ["BTC", "ETH", "USDT", "BNB", "SOL", "XRP", "DOGE", "ADA", "MATIC", "LTC", "AVAX", "DOT"];
const letters = "abcdefghijklmnopqrstuvwxyz";
const domains = ["gmail.com", "icloud.com", "yahoo.com", "outlook.com", "hotmail.com", "proton.me"];
type DemoEntry = ReturnType<typeof randomTx>;

function randomTx() {
  const platform = platforms[Math.floor(Math.random() * platforms.length)];
  const coin = coins[Math.floor(Math.random() * coins.length)];
  const amount = coin === "USDT" || coin === "BNB"
    ? (Math.random() * 20000 + 50).toFixed(0)
    : (Math.random() * 5 + 0.001).toFixed(coin === "BTC" ? 5 : 4);
  const emailPrefix = letters[Math.floor(Math.random() * 26)] + letters[Math.floor(Math.random() * 26)];
  const domain = domains[Math.floor(Math.random() * domains.length)];
  return {
    platform,
    letter: platform[0],
    amount: `${amount} ${coin}`,
    email: `${emailPrefix}••••••••@${domain}`,
    key: Math.random(),
  };
}

const LiveActivity = () => {
  const [transactions, setTransactions] = useState<DemoEntry[]>([]);

  useEffect(() => {
    setTransactions(Array.from({ length: DEMO_ACTIVITY_VISIBLE_COUNT }, () => randomTx()));
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setTransactions((prev) => {
        const next = [randomTx(), ...prev.slice(0, DEMO_ACTIVITY_VISIBLE_COUNT - 1)];
        return next;
      });
    }, DEMO_ACTIVITY_INTERVAL_MS);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-24 px-4 relative">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <div className="flex flex-wrap items-center justify-center gap-3 mb-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/20 bg-primary/5 text-xs text-primary font-bold">
              <span className="w-2.5 h-2.5 rounded-full bg-primary animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.6)]" />
              Activity simulation
            </div>
            <EducationBadge />
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-foreground mb-4">Transaction activity demo</h2>
          <p className="text-muted-foreground text-lg">Illustrative entries update every 1.2 seconds. These are not actual transfers or confirmations.</p>
        </div>

        <div className="space-y-3 max-w-2xl mx-auto relative" aria-label="Simulated transaction examples">
          <AnimatePresence initial={false}>
            {transactions.map((tx) => (
              <motion.div
                key={tx.key}
                initial={{ opacity: 0, y: -20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, x: 20, transition: { duration: 0.2 } }}
                className="flex items-center gap-3 sm:gap-4 p-4 sm:p-5 rounded-lg bg-card border border-border hover:border-primary/40 transition-all shadow-sm"
              >
                <div className="w-10 h-10 sm:w-12 sm:h-12 shrink-0 rounded-lg bg-secondary flex items-center justify-center font-display font-black text-primary text-lg">
                  {tx.letter}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <span className="font-bold text-foreground text-sm sm:text-base">{tx.platform} example</span>
                    <span className="text-primary font-display font-black text-sm sm:text-base break-all">{tx.amount}</span>
                  </div>
                  <p className="text-muted-foreground text-xs sm:text-sm font-medium">Example recipient: {tx.email}</p>
                </div>
                <span className="hidden sm:block text-[10px] uppercase text-muted-foreground">Demo</span>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <motion.p 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-center text-xs text-muted-foreground mt-12 font-medium"
        >
          Simulated examples only. Do not use this feed as evidence of a payment.
        </motion.p>
      </div>
    </section>
  );
};

export default LiveActivity;
