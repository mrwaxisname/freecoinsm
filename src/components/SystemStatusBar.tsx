import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Server, Shield, Zap } from "lucide-react";

const SystemStatusBar = () => {
  const [uptime, setUptime] = useState(99.98);
  const [latency, setLatency] = useState(42);

  useEffect(() => {
    const i = setInterval(() => {
      setUptime((u) => Math.min(99.99, Math.max(99.92, u + (Math.random() - 0.5) * 0.01)));
      setLatency(() => Math.floor(28 + Math.random() * 35));
    }, 2200);
    return () => clearInterval(i);
  }, []);

  return (
    <section className="px-4 py-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap items-center justify-center gap-3 md:gap-6 px-5 py-3 rounded-2xl bg-card/60 border border-border backdrop-blur-xl"
        >
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-60" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
            </span>
            <span className="text-xs text-foreground font-semibold">All Systems Operational</span>
          </div>
          <div className="hidden md:block w-px h-4 bg-border" />
          <div className="flex items-center gap-2">
            <Server className="w-3.5 h-3.5 text-primary" />
            <span className="text-xs text-muted-foreground">Uptime</span>
            <span className="text-xs font-display font-bold text-primary">{uptime.toFixed(2)}%</span>
          </div>
          <div className="hidden md:block w-px h-4 bg-border" />
          <div className="flex items-center gap-2">
            <Zap className="w-3.5 h-3.5 text-primary" />
            <span className="text-xs text-muted-foreground">API Latency</span>
            <motion.span
              key={latency}
              initial={{ opacity: 0.6 }}
              animate={{ opacity: 1 }}
              className="text-xs font-display font-bold text-primary"
            >
              {latency}ms
            </motion.span>
          </div>
          <div className="hidden md:block w-px h-4 bg-border" />
          <div className="flex items-center gap-2">
            <Shield className="w-3.5 h-3.5 text-primary" />
            <span className="text-xs text-muted-foreground">SSL</span>
            <span className="text-xs font-display font-bold text-primary">A+ Verified</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default SystemStatusBar;
