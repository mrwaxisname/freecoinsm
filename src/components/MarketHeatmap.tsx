import { motion } from "framer-motion";
import { Activity, TrendingDown, TrendingUp } from "lucide-react";
import CryptoLogo from "@/components/CryptoLogo";
import MarketDataStatus from "@/components/MarketDataStatus";
import { formatCompactUsd, formatMarketPrice, useMarketData } from "@/hooks/use-market-data";

const MarketHeatmap = () => {
  const { coins, source, updatedAt, isRefreshing } = useMarketData();

  const backgroundFor = (change: number) => {
    const intensity = Math.min(Math.abs(change) / 10, 1);
    return change >= 0
      ? `hsl(var(--primary) / ${0.05 + intensity * 0.18})`
      : `hsl(var(--destructive) / ${0.05 + intensity * 0.18})`;
  };

  return (
    <section className="px-4 py-16">
      <div className="container mx-auto max-w-6xl">
        <div className="mb-8 text-center">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs text-primary">
            <Activity className="h-3.5 w-3.5 animate-pulse" /> Market Heatmap
          </div>
          <h2 className="font-display text-3xl font-bold text-foreground md:text-4xl">
            Real-Time <span className="text-primary text-glow">Market Pulse</span>
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-muted-foreground">
            Top assets by market capitalization, with 24-hour movement and trading volume.
          </p>
          <div className="mt-3"><MarketDataStatus source={source} updatedAt={updatedAt} isRefreshing={isRefreshing} /></div>
        </div>

        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {coins.map((coin) => {
            const up = coin.change24h >= 0;
            return (
              <motion.article
                key={coin.id}
                layout
                animate={{ backgroundColor: backgroundFor(coin.change24h) }}
                transition={{ duration: 0.6 }}
                className="relative overflow-hidden rounded-lg border border-border p-3"
              >
                <div className="mb-3 flex items-center justify-between gap-2">
                  <div className="flex min-w-0 items-center gap-2">
                    <CryptoLogo image={coin.image} symbol={coin.symbol} name={coin.name} className="h-8 w-8 text-[8px]" />
                    <div className="min-w-0">
                      <span className="block font-display text-sm font-bold text-foreground">{coin.symbol}</span>
                      <span className="block truncate text-[9px] text-muted-foreground">#{coin.rank} {coin.name}</span>
                    </div>
                  </div>
                  {up ? <TrendingUp className="h-3.5 w-3.5 text-primary" /> : <TrendingDown className="h-3.5 w-3.5 text-destructive" />}
                </div>
                <p className="truncate font-mono text-sm font-semibold text-foreground">{formatMarketPrice(coin.price)}</p>
                <p className={`font-mono text-[11px] ${up ? "text-primary" : "text-destructive"}`}>
                  {up ? "+" : ""}{coin.change24h.toFixed(2)}%
                </p>
                <p className="mt-1 truncate text-[10px] text-muted-foreground">Vol {formatCompactUsd(coin.volume24h)}</p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default MarketHeatmap;
