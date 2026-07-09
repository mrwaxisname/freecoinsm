import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { BarChart3, Zap } from "lucide-react";

const BARS = 40;

const LiveVolumeChart = () => {
  const [bars, setBars] = useState<number[]>(() =>
    Array.from({ length: BARS }, () => 30 + Math.random() * 60)
  );
  const [tps, setTps] = useState(1247);
  const [total, setTotal] = useState(84_231_509);

  useEffect(() => {
    const t = setInterval(() => {
      setBars((prev) => [...prev.slice(1), 25 + Math.random() * 75]);
      setTps(1100 + Math.floor(Math.random() * 400));
      setTotal((v) => v + Math.floor(Math.random() * 850) + 120);
    }, 900);
    return () => clearInterval(t);
  }, []);

  const peak = Math.max(...bars);

  return (
    <section className="py-16 px-4">
      <div className="container mx-auto max-w-5xl">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/20 bg-primary/5 text-xs text-primary mb-3">
            <BarChart3 className="w-3.5 h-3.5" />
            Network Throughput
          </div>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-2">
            Live Transaction <span className="text-primary text-glow">Volume</span>
          </h2>
          <p className="text-muted-foreground text-sm max-w-xl mx-auto">
            Real-time transactions flowing through the FREECOINSMS network.
          </p>
        </div>

        <div className="rounded-2xl border border-border bg-card p-6">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Total Transactions</p>
              <motion.p
                key={total}
                initial={{ opacity: 0.5, y: -3 }}
                animate={{ opacity: 1, y: 0 }}
                className="font-display text-2xl md:text-3xl font-bold text-foreground"
              >
                {total.toLocaleString()}
              </motion.p>
            </div>
            <div className="text-right">
              <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1 flex items-center gap-1 justify-end">
                <Zap className="w-3 h-3 text-primary" /> TPS
              </p>
              <motion.p
                key={tps}
                initial={{ opacity: 0.5 }}
                animate={{ opacity: 1 }}
                className="font-mono text-primary text-2xl font-bold text-glow"
              >
                {tps.toLocaleString()}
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
                style={{ opacity: 0.4 + (i / BARS) * 0.6 }}
              />
            ))}
          </div>
          <div className="flex justify-between mt-2 text-[10px] text-muted-foreground font-mono">
            <span>-40s</span>
            <span>-30s</span>
            <span>-20s</span>
            <span>-10s</span>
            <span className="text-primary">NOW</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LiveVolumeChart;
