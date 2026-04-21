import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { TrendingUp, TrendingDown, Activity } from "lucide-react";

type Coin = {
  symbol: string;
  name: string;
  price: number;
  change: number;
};

const initial: Coin[] = [
  { symbol: "BTC", name: "Bitcoin", price: 67432.18, change: 2.34 },
  { symbol: "ETH", name: "Ethereum", price: 3521.42, change: 1.78 },
  { symbol: "SOL", name: "Solana", price: 178.92, change: -0.84 },
  { symbol: "BNB", name: "BNB", price: 612.55, change: 0.42 },
];

const LivePriceWidget = () => {
  const [coins, setCoins] = useState<Coin[]>(initial);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const i = setInterval(() => {
      setCoins((prev) =>
        prev.map((c) => {
          const drift = (Math.random() - 0.48) * (c.price * 0.0015);
          const newPrice = Math.max(0.01, c.price + drift);
          const change = c.change + (Math.random() - 0.5) * 0.15;
          return { ...c, price: newPrice, change: Math.max(-9.99, Math.min(9.99, change)) };
        })
      );
      setTick((t) => t + 1);
    }, 1500);
    return () => clearInterval(i);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.5 }}
      className="fixed top-20 right-4 z-40 hidden lg:block w-64 rounded-xl bg-card/90 border border-border backdrop-blur-xl shadow-lg p-3"
    >
      <div className="flex items-center justify-between mb-2 pb-2 border-b border-border">
        <div className="flex items-center gap-2">
          <Activity className="w-3.5 h-3.5 text-primary animate-pulse" />
          <span className="text-[10px] uppercase tracking-wider text-muted-foreground">Live Markets</span>
        </div>
        <span className="text-[9px] text-primary">● {tick}</span>
      </div>
      <div className="space-y-2">
        {coins.map((c) => {
          const up = c.change >= 0;
          return (
            <div key={c.symbol} className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center text-[9px] font-bold text-primary">
                  {c.symbol[0]}
                </div>
                <div>
                  <p className="font-semibold text-foreground leading-tight">{c.symbol}</p>
                  <p className="text-[9px] text-muted-foreground leading-tight">{c.name}</p>
                </div>
              </div>
              <div className="text-right">
                <motion.p
                  key={c.price.toFixed(2)}
                  initial={{ color: up ? "hsl(var(--primary))" : "hsl(0 80% 60%)" }}
                  animate={{ color: "hsl(var(--foreground))" }}
                  transition={{ duration: 1 }}
                  className="font-display font-bold"
                >
                  ${c.price.toLocaleString(undefined, { maximumFractionDigits: 2 })}
                </motion.p>
                <p className={`text-[9px] flex items-center justify-end gap-0.5 ${up ? "text-primary" : "text-red-400"}`}>
                  {up ? <TrendingUp className="w-2.5 h-2.5" /> : <TrendingDown className="w-2.5 h-2.5" />}
                  {up ? "+" : ""}{c.change.toFixed(2)}%
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </motion.div>
  );
};

export default LivePriceWidget;
