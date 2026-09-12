import { motion } from "framer-motion";
import { BarChart3, Zap } from "lucide-react";
import MarketDataStatus from "@/components/MarketDataStatus";
import { formatCompactUsd, useMarketData } from "@/hooks/use-market-data";

const BARS = 40;

const LiveVolumeChart = () => {
  const { coins, source, updatedAt, isRefreshing } = useMarketData();
  const volumes = coins.slice(0, BARS).map((coin) => coin.volume24h);
  const bars = volumes.length ? volumes : [1];
  const total = coins.reduce((sum, coin) => sum + coin.volume24h, 0);
  const leaders = [...coins].sort((a, b) => b.volume24h - a.volume24h).slice(0, 3);

  const peak = Math.max(...bars);

  return (
    <section className="py-16 px-4">
      <div className="container mx-auto max-w-5xl">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/20 bg-primary/5 text-xs text-primary mb-3">
            <BarChart3 className="w-3.5 h-3.5" />
             24-hour market volume
          </div>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-2">
             Market <span className="text-primary text-glow">Volume</span>
          </h2>
          <p className="text-muted-foreground text-sm max-w-xl mx-auto">
             Trading volume reported by the shared market feed for the top tracked assets.
          </p>
           <div className="mt-3"><MarketDataStatus source={source} updatedAt={updatedAt} isRefreshing={isRefreshing} /></div>
        </div>

        <div className="rounded-2xl border border-border bg-card p-6">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div>
               <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Combined 24h volume</p>
              <motion.p
                key={total}
                initial={{ opacity: 0.5, y: -3 }}
                animate={{ opacity: 1, y: 0 }}
                className="font-display text-2xl md:text-3xl font-bold text-foreground"
              >
                 {formatCompactUsd(total)}
              </motion.p>
            </div>
            <div className="text-right">
              <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1 flex items-center gap-1 justify-end">
                 <Zap className="w-3 h-3 text-primary" /> Volume leader
              </p>
              <motion.p
                key={tps}
                initial={{ opacity: 0.5 }}
                animate={{ opacity: 1 }}
                className="font-mono text-primary text-2xl font-bold text-glow"
              >
                 {leaders[0]?.symbol ?? "—"}
              </motion.p>
            </div>
          </div>

          <div className="flex items-end gap-1 h-40">
            {bars.map((h, i) => (
              <motion.div
                key={i}
                initial={false}
                animate={{ height: `${(h / peak) * 100}%` }}
                transition={{ duration: 0.4, ease: "easeOut" }}
               className="flex-1 rounded-t bg-gradient-to-t from-primary/30 to-primary"
              />
            ))}
          </div>
          <div className="flex justify-between mt-2 text-[10px] text-muted-foreground font-mono">
             {leaders.map((coin) => <span key={coin.id}>{coin.symbol} {formatCompactUsd(coin.volume24h)}</span>)}
          </div>
        </div>
      </div>
    </section>
  );
};

export default LiveVolumeChart;
