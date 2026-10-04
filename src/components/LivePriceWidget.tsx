import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Activity, TrendingDown, TrendingUp } from "lucide-react";
import CryptoLogo from "@/components/CryptoLogo";
import MarketDataStatus from "@/components/MarketDataStatus";
import { formatMarketPrice, useMarketData } from "@/hooks/use-market-data";

const LivePriceWidget = () => {
  const { coins, source, updatedAt, isRefreshing } = useMarketData();
  const [nearTop, setNearTop] = useState(true);

  useEffect(() => {
    const onScroll = () => setNearTop(window.scrollY < 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!nearTop) return null;

  return (
    <motion.aside
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.5 }}
      className="fixed right-4 top-20 z-40 hidden w-72 rounded-lg border border-border bg-card/90 p-3 shadow-lg backdrop-blur-xl lg:block"
      aria-label="Live cryptocurrency markets"
    >
      <div className="mb-2 flex items-start justify-between gap-2 border-b border-border pb-2">
        <div>
          <div className="flex items-center gap-2">
            <Activity className="h-3.5 w-3.5 animate-pulse text-primary" />
            <span className="text-[10px] uppercase text-foreground">Top Markets</span>
          </div>
          <MarketDataStatus source={source} updatedAt={updatedAt} isRefreshing={isRefreshing} />
        </div>
      </div>
      <div className="space-y-2">
        {coins.slice(0, 5).map((coin) => {
          const up = coin.change24h >= 0;
          return (
            <div key={coin.id} className="flex items-center justify-between text-xs">
              <div className="flex min-w-0 items-center gap-2">
                <CryptoLogo image={coin.image} symbol={coin.symbol} name={coin.name} className="h-7 w-7 text-[8px]" />
                <div className="min-w-0">
                  <p className="font-semibold text-foreground leading-tight">{coin.symbol}</p>
                  <p className="truncate text-[9px] text-muted-foreground leading-tight">{coin.name}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-display font-bold text-foreground">{formatMarketPrice(coin.price)}</p>
                <p className={`flex items-center justify-end gap-0.5 text-[9px] ${up ? "text-primary" : "text-destructive"}`}>
                  {up ? <TrendingUp className="h-2.5 w-2.5" /> : <TrendingDown className="h-2.5 w-2.5" />}
                  {up ? "+" : ""}{coin.change24h.toFixed(2)}%
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </motion.aside>
  );
};

export default LivePriceWidget;
