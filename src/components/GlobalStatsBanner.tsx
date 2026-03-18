import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Globe, Users, Wallet, ArrowUpRight } from "lucide-react";

const GlobalStatsBanner = () => {
  const [stats, setStats] = useState({
    countries: 194,
    activeUsers: 2847123,
    walletsCreated: 8942567,
    volume24h: 1247.8,
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setStats((prev) => ({
        countries: prev.countries,
        activeUsers: prev.activeUsers + Math.floor(Math.random() * 30) + 5,
        walletsCreated: prev.walletsCreated + Math.floor(Math.random() * 50) + 10,
        volume24h: prev.volume24h + (Math.random() - 0.3) * 2,
      }));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const items = [
    { icon: Globe, label: "Countries", value: `${stats.countries}+`, sub: "Global Coverage" },
    { icon: Users, label: "Active Users", value: stats.activeUsers.toLocaleString(), sub: "Growing daily" },
    { icon: Wallet, label: "Wallets Created", value: stats.walletsCreated.toLocaleString(), sub: "All-time" },
    { icon: ArrowUpRight, label: "24h Volume", value: `$${stats.volume24h.toFixed(1)}M`, sub: "Real-time" },
  ];

  return (
    <section className="py-10 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {items.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={i}
                className="relative rounded-xl border border-border bg-card/50 p-5 group hover:border-primary/40 hover:box-glow transition-all duration-500"
                whileHover={{ y: -4 }}
              >
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <Icon className="w-4 h-4 text-primary" />
                  </div>
                  <span className="text-xs text-muted-foreground">{item.label}</span>
                </div>
                <motion.p
                  key={item.value}
                  initial={{ opacity: 0.7 }}
                  animate={{ opacity: 1 }}
                  className="text-lg md:text-xl font-display font-bold text-foreground text-glow"
                >
                  {item.value}
                </motion.p>
                <p className="text-xs text-muted-foreground mt-1">{item.sub}</p>
                {/* Pulse indicator */}
                <span className="absolute top-3 right-3 flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-50" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default GlobalStatsBanner;
