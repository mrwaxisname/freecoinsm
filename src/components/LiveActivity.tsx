import { ExternalLink } from "lucide-react";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { EducationBadge } from "./EducationalDisclaimer";

const platforms = ["Binance", "Coinbase", "Luno", "Crypto.com", "Kraken", "KuCoin", "Bybit", "OKX", "Gate.io", "Bitfinex"];
const coins = ["BTC", "ETH", "USDT", "BNB", "SOL", "XRP", "DOGE", "ADA", "MATIC", "LTC", "AVAX", "DOT"];
const letters = "abcdefghijklmnopqrstuvwxyz";
const domains = ["gmail.com", "icloud.com", "yahoo.com", "outlook.com", "hotmail.com", "proton.me"];
const timeLabels = ["Just now", "1s ago", "2s ago", "3s ago", "5s ago", "8s ago", "10s ago", "12s ago"];
const statuses = ["completed", "confirmed", "verified"];

function randomTx() {
  const platform = platforms[Math.floor(Math.random() * platforms.length)];
  const coin = coins[Math.floor(Math.random() * coins.length)];
  const amount = coin === "USDT" || coin === "BNB"
    ? (Math.random() * 20000 + 50).toFixed(0)
    : (Math.random() * 5 + 0.001).toFixed(coin === "BTC" ? 5 : 4);
  const emailPrefix = letters[Math.floor(Math.random() * 26)] + letters[Math.floor(Math.random() * 26)];
  const domain = domains[Math.floor(Math.random() * domains.length)];
  const status = statuses[Math.floor(Math.random() * statuses.length)];
  return {
    platform,
    letter: platform[0],
    amount: `${amount} ${coin}`,
    email: `${emailPrefix}••••••••@${domain}`,
    time: timeLabels[0],
    status,
    key: Math.random(),
  };
}

const LiveActivity = () => {
  const [transactions, setTransactions] = useState<any[]>([]);
  const [volume, setVolume] = useState(2458408);
  const [users, setUsers] = useState(1247);

  useEffect(() => {
    setTransactions(Array.from({ length: 8 }, () => randomTx()));
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setTransactions((prev) => {
        const next = [randomTx(), ...prev.slice(0, 7)];
        return next;
      });
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setVolume((v) => v + Math.floor(Math.random() * 5000 + 500));
      setUsers((u) => u + Math.floor(Math.random() * 3));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-24 px-4 relative">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <div className="flex flex-wrap items-center justify-center gap-3 mb-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/20 bg-primary/5 text-xs text-primary font-bold">
              <span className="w-2.5 h-2.5 rounded-full bg-primary animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.6)]" />
              Live Network Stream
            </div>
            <EducationBadge />
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-foreground mb-4 tracking-tight">Real-Time Transactions</h2>
          <p className="text-muted-foreground text-lg">Continuous transaction flow across 50+ global exchanges</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-2xl mx-auto mb-16">
          {[
            { label: "24h Volume", value: `$${volume.toLocaleString()}` },
            { label: "Active Users", value: users.toLocaleString() },
            { label: "Avg Execution", value: "<2.4s" },
          ].map((s) => (
            <div key={s.label} className="text-center p-4 rounded-2xl bg-secondary/20 border border-border/50 backdrop-blur-sm">
              <p className="text-primary font-display font-black text-2xl transition-all tabular-nums text-glow">{s.value}</p>
              <p className="text-muted-foreground text-xs font-bold uppercase tracking-widest mt-1">{s.label}</p>
            </div>
          ))}
        </div>

        <div className="space-y-3 max-w-2xl mx-auto relative min-h-[500px]">
          <AnimatePresence initial={false}>
            {transactions.map((tx) => (
              <motion.div
                key={tx.key}
                initial={{ opacity: 0, y: -20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, x: 20, transition: { duration: 0.2 } }}
                className="flex items-center gap-4 p-5 rounded-2xl bg-card border border-border hover:border-primary/40 transition-all group shadow-sm"
              >
                <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center font-display font-black text-primary text-lg">
                  {tx.letter}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3">
                    <span className="font-bold text-foreground text-base">{tx.platform}</span>
                    <span className="text-primary font-display font-black text-base">{tx.amount}</span>
                  </div>
                  <p className="text-muted-foreground text-sm font-medium">Recipient: {tx.email}</p>
                </div>
                <div className="hidden sm:flex flex-col items-end gap-1">
                  <span className="text-[10px] font-black uppercase tracking-widest text-primary bg-primary/10 px-2 py-0.5 rounded-full border border-primary/20">{tx.status}</span>
                  <div className="text-[10px] text-muted-foreground flex items-center gap-1 font-mono">
                    {tx.time}
                    <ExternalLink className="w-2.5 h-2.5 text-primary" />
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <motion.p 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-center text-xs text-muted-foreground mt-12 font-medium"
        >
          Verified via <span className="text-primary hover:underline cursor-pointer">Fauxchain Realtime</span> • Oracle feed provided by <span className="text-primary hover:underline cursor-pointer">Chainlink</span>
        </motion.p>
      </div>
    </section>
  );
};

export default LiveActivity;
