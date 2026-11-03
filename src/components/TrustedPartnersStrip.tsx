import { useEffect, useState } from "react";
import { Shield, Wifi } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import CryptoLogo from "@/components/CryptoLogo";
import { useMarketData } from "@/hooks/use-market-data";

const TrustedPartnersStrip = () => {
  const { coins, source, updatedAt } = useMarketData();
  const [signalIndex, setSignalIndex] = useState(0);

  const feedSignals = [
    `Market feed: ${source === "live" ? "Live" : source === "cached" ? "Cached" : "Fallback data"}`,
    "Bitcoin network: Live via mempool.space",
    "Top-20 assets: Streaming",
    "Prices refresh: Every 60 seconds",
    "Educational data: Not financial advice",
  ];

  useEffect(() => {
    const signalInterval = setInterval(() => {
      setSignalIndex((prev) => (prev + 1) % feedSignals.length);
    }, 3000);
    return () => clearInterval(signalInterval);
  }, [feedSignals.length]);

  const marqueeCoins = coins.length ? [...coins, ...coins, ...coins] : [];
  const updatedTime = updatedAt
    ? new Date(updatedAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    : "—";

  return (
    <section className="w-full py-10 px-4" aria-label="Market data sources">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-center gap-2 mb-6">
          <Shield className="w-4 h-4 text-primary" />
          <span className="text-xs font-display uppercase tracking-[0.2em] text-muted-foreground">
            Trusted Market Coverage · Live Asset Logos
          </span>
          <Shield className="w-4 h-4 text-primary" />
        </div>

        {/* Crypto asset marquee — each entry carries its own live crypto logo */}
        <div className="overflow-hidden py-4 border-y border-border">
          <div className="animate-ticker flex">
            {marqueeCoins.map((coin, i) => (
              <div
                key={`${coin.id}-${i}`}
                className="flex items-center gap-2.5 px-5 py-2 mx-2 rounded-full bg-secondary/30 border border-border whitespace-nowrap hover:box-glow hover:border-primary/40 transition-all duration-300 shrink-0"
              >
                <CryptoLogo
                  image={coin.image}
                  symbol={coin.symbol}
                  name={coin.name}
                  className="h-6 w-6 text-[8px]"
                />
                <span className="text-sm font-medium text-foreground">{coin.name}</span>
                <span className="font-mono text-xs text-primary">{coin.symbol}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Status row */}
        <div className="flex flex-wrap items-center justify-center gap-3 mt-6">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full gradient-border bg-card/60">
            <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
            <span className="text-xs text-muted-foreground">Assets covered</span>
            <span className="text-xs font-display text-primary">{coins.length}</span>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full gradient-border bg-card/60">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            <span className="text-xs text-muted-foreground">Last update</span>
            <span className="text-xs font-display text-primary">{updatedTime}</span>
          </div>

          {/* Rotating honest feed signal */}
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full gradient-border bg-card/60 min-w-[260px] justify-center">
            <Wifi className="w-3 h-3 text-primary" />
            <AnimatePresence mode="wait">
              <motion.span
                key={signalIndex}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.3 }}
                className="text-xs font-display text-primary"
              >
                {feedSignals[signalIndex]}
              </motion.span>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustedPartnersStrip;
