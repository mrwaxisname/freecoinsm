import { ExternalLink } from "lucide-react";
import { useState, useEffect, useCallback } from "react";

const platforms = ["Binance", "Coinbase", "Luno", "Crypto.com", "Kraken", "KuCoin", "Bybit", "OKX"];
const coins = ["BTC", "ETH", "USDT", "BNB", "SOL", "XRP", "DOGE", "ADA", "MATIC", "LTC"];
const letters = "abcdefghijklmnopqrstuvwxyz";
const domains = ["gmail.com", "icloud.com", "yahoo.com", "outlook.com", "hotmail.com"];
const timeLabels = ["Just now", "2s ago", "5s ago", "8s ago", "12s ago", "15s ago", "20s ago", "30s ago"];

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
    time: timeLabels[Math.floor(Math.random() * timeLabels.length)],
  };
}

function generateBatch() {
  return Array.from({ length: 8 }, () => randomTx());
}

const LiveActivity = () => {
  const [transactions, setTransactions] = useState(generateBatch);

  useEffect(() => {
    const interval = setInterval(() => {
      setTransactions((prev) => {
        const next = [...prev];
        const idx = Math.floor(Math.random() * next.length);
        next[idx] = randomTx();
        return next;
      });
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full gradient-border bg-secondary/30 text-xs text-primary mb-4">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            Live Network
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-2">Live Activity</h2>
          <p className="text-muted-foreground">Real-time crypto transactions across the globe</p>
        </div>

        <div className="grid grid-cols-3 gap-4 max-w-md mx-auto mb-8">
          {[
            { label: "24h Volume", value: "$2,458,408" },
            { label: "Active Users", value: "1,247" },
            { label: "Avg Time", value: "<2s" },
          ].map((s) => (
            <div key={s.label} className="text-center">
              <p className="text-primary font-display font-bold text-lg">{s.value}</p>
              <p className="text-muted-foreground text-xs">{s.label}</p>
            </div>
          ))}
        </div>

        <div className="space-y-3 max-w-2xl mx-auto">
          {transactions.map((tx, i) => (
            <div key={i} className="flex items-center gap-4 p-4 rounded-xl bg-card border border-border hover:border-primary/30 transition-all duration-500">
              <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center font-display font-bold text-primary text-sm">
                {tx.letter}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-foreground text-sm">{tx.platform}</span>
                  <span className="text-primary font-display font-bold text-sm">{tx.amount}</span>
                </div>
                <p className="text-muted-foreground text-xs">Sent to {tx.email}</p>
              </div>
              <span className="text-xs text-primary bg-primary/10 px-2 py-1 rounded-full">completed</span>
              <div className="text-xs text-muted-foreground flex items-center gap-1">
                {tx.time}
                <ExternalLink className="w-3 h-3 text-primary" />
              </div>
            </div>
          ))}
        </div>

        <p className="text-center text-xs text-muted-foreground mt-6">
          Verified by <span className="text-primary">Fauxchain.io</span> • Secured by <span className="text-primary">Chainlink</span>
        </p>
      </div>
    </section>
  );
};

export default LiveActivity;
