import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { TrendingUp, TrendingDown, Activity } from "lucide-react";

type Coin = { symbol: string; name: string; price: number; change: number; vol: number };

const SEED: Coin[] = [
  { symbol: "BTC", name: "Bitcoin", price: 71234, change: 2.4, vol: 42.1 },
  { symbol: "ETH", name: "Ethereum", price: 3821, change: 1.8, vol: 18.6 },
  { symbol: "SOL", name: "Solana", price: 184.5, change: 4.2, vol: 6.3 },
  { symbol: "BNB", name: "BNB", price: 612, change: -0.6, vol: 2.1 },
  { symbol: "XRP", name: "Ripple", price: 0.62, change: 3.1, vol: 4.8 },
  { symbol: "ADA", name: "Cardano", price: 0.48, change: -1.2, vol: 1.4 },
  { symbol: "DOGE", name: "Dogecoin", price: 0.16, change: 5.6, vol: 2.9 },
  { symbol: "AVAX", name: "Avalanche", price: 38.4, change: -2.1, vol: 1.1 },
  { symbol: "DOT", name: "Polkadot", price: 7.2, change: 0.9, vol: 0.8 },
  { symbol: "MATIC", name: "Polygon", price: 0.72, change: 2.7, vol: 1.5 },
  { symbol: "LINK", name: "Chainlink", price: 15.8, change: 3.9, vol: 1.2 },
  { symbol: "TRX", name: "Tron", price: 0.14, change: -0.4, vol: 0.9 },
];

const MarketHeatmap = () => {
  const [coins, setCoins] = useState<Coin[]>(SEED);

  useEffect(() => {
    const t = setInterval(() => {
      setCoins((prev) =>
        prev.map((c) => {
          const drift = (Math.random() - 0.48) * 0.006;
          const newPrice = Math.max(0.01, c.price * (1 + drift));
          const newChange = c.change + (Math.random() - 0.5) * 0.35;
          return { ...c, price: newPrice, change: Math.max(-9, Math.min(9, newChange)) };
        })
      );
    }, 1500);
    return () => clearInterval(t);
  }, []);

  const bgFor = (change: number) => {
    const intensity = Math.min(Math.abs(change) / 6, 1);
    if (change >= 0) return `rgba(34, 197, 94, ${0.08 + intensity * 0.22})`;
    return `rgba(239, 68, 68, ${0.08 + intensity * 0.22})`;
  };

  return (
    <section className="py-16 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/20 bg-primary/5 text-xs text-primary mb-3">
            <Activity className="w-3.5 h-3.5 animate-pulse" />
            Live Market Heatmap
          </div>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-2">
            Real-Time <span className="text-primary text-glow">Market Pulse</span>
          </h2>
          <p className="text-muted-foreground text-sm max-w-xl mx-auto">
            Streaming spot prices across the top pairs — updated every second.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2">
          {coins.map((c) => {
            const up = c.change >= 0;
            return (
              <motion.div
                key={c.symbol}
                layout
                animate={{ backgroundColor: bgFor(c.change) }}
                transition={{ duration: 0.8 }}
                className="relative rounded-xl border border-border p-3 overflow-hidden"
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="font-display font-bold text-foreground text-sm">{c.symbol}</span>
                  {up ? (
                    <TrendingUp className="w-3.5 h-3.5 text-green-500" />
                  ) : (
                    <TrendingDown className="w-3.5 h-3.5 text-red-500" />
                  )}
                </div>
                <motion.p
                  key={c.price.toFixed(2)}
                  initial={{ opacity: 0.4, y: -2 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="font-mono text-foreground text-sm font-semibold"
                >
                  ${c.price < 1 ? c.price.toFixed(4) : c.price.toLocaleString(undefined, { maximumFractionDigits: 2 })}
                </motion.p>
                <p className={`text-[11px] font-mono ${up ? "text-green-500" : "text-red-500"}`}>
                  {up ? "+" : ""}
                  {c.change.toFixed(2)}%
                </p>
                <p className="text-[10px] text-muted-foreground mt-0.5">Vol ${c.vol.toFixed(1)}B</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default MarketHeatmap;
