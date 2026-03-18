import { useState, useEffect } from "react";
import { Shield, Wifi } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const partners = [
  "Binance", "Coinbase", "Kraken", "Luno", "MetaMask", "Trust Wallet",
  "Ledger", "Chainlink", "OKX", "Bybit", "Crypto.com", "Gate.io",
];

const integrationSignals = [
  "Binance API: Connected",
  "Chainlink Oracle: Synced",
  "MetaMask Bridge: Active",
  "Coinbase Feed: Streaming",
  "Kraken WebSocket: Live",
  "Ledger Vault: Secured",
  "OKX Gateway: Online",
];

const TrustedPartnersStrip = () => {
  const [signalIndex, setSignalIndex] = useState(0);
  const [uptimeValues, setUptimeValues] = useState({
    uptime: 99.97,
    response: 1.2,
    throughput: 14.8,
  });

  useEffect(() => {
    const signalInterval = setInterval(() => {
      setSignalIndex((prev) => (prev + 1) % integrationSignals.length);
    }, 3000);
    return () => clearInterval(signalInterval);
  }, []);

  useEffect(() => {
    const uptimeInterval = setInterval(() => {
      setUptimeValues({
        uptime: 99.95 + Math.random() * 0.049,
        response: 1.1 + Math.random() * 0.3,
        throughput: 14 + Math.random() * 2,
      });
    }, 5000);
    return () => clearInterval(uptimeInterval);
  }, []);

  return (
    <section className="w-full py-10 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-center gap-2 mb-6">
          <Shield className="w-4 h-4 text-primary" />
          <span className="text-xs font-display uppercase tracking-[0.2em] text-muted-foreground">
            Trusted By Leading Platforms
          </span>
          <Shield className="w-4 h-4 text-primary" />
        </div>

        {/* Partner marquee */}
        <div className="overflow-hidden py-4 border-y border-border">
          <div className="animate-ticker flex">
            {[...partners, ...partners, ...partners].map((name, i) => (
              <div
                key={i}
                className="flex items-center gap-2 px-5 py-2 mx-2 rounded-full bg-secondary/30 border border-border whitespace-nowrap hover:box-glow hover:border-primary/40 transition-all duration-300 shrink-0"
              >
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
                </span>
                <span className="text-sm font-medium text-foreground">{name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Status row */}
        <div className="flex flex-wrap items-center justify-center gap-3 mt-6">
          {/* Uptime chips */}
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full gradient-border bg-card/60">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            <span className="text-xs text-muted-foreground">API Uptime</span>
            <span className="text-xs font-display text-primary">
              {uptimeValues.uptime.toFixed(2)}%
            </span>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full gradient-border bg-card/60">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            <span className="text-xs text-muted-foreground">Avg Response</span>
            <span className="text-xs font-display text-primary">
              {uptimeValues.response.toFixed(1)}ms
            </span>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full gradient-border bg-card/60">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            <span className="text-xs text-muted-foreground">Throughput</span>
            <span className="text-xs font-display text-primary">
              {uptimeValues.throughput.toFixed(1)}k/s
            </span>
          </div>

          {/* Rotating integration signal */}
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full gradient-border bg-card/60 min-w-[220px] justify-center">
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
                {integrationSignals[signalIndex]}
              </motion.span>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustedPartnersStrip;
