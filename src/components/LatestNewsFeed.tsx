import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Newspaper, Radio, Clock, TrendingUp, TrendingDown } from "lucide-react";
import { EducationBadge } from "@/components/EducationalDisclaimer";

type Item = {
  id: number;
  tag: string;
  title: string;
  source: string;
  impact: "up" | "down" | "flat";
};

const pool: Item[] = [
  { id: 1, tag: "Market", title: "Bitcoin holds above key support as spot volume climbs", source: "Market Desk", impact: "up" },
  { id: 2, tag: "Platform", title: "Delivery engine v3 rolls out with faster queue draining", source: "FREECOINSMS", impact: "up" },
  { id: 3, tag: "Network", title: "Ethereum gas fees ease after block-space demand cools", source: "Chain Watch", impact: "down" },
  { id: 4, tag: "Security", title: "New domain reputation checks added to the deliverability scanner", source: "FREECOINSMS", impact: "up" },
  { id: 5, tag: "Market", title: "Stablecoin transfer volume sets a fresh weekly high", source: "Market Desk", impact: "up" },
  { id: 6, tag: "Platform", title: "Template manager gains six new responsive layouts", source: "FREECOINSMS", impact: "flat" },
  { id: 7, tag: "Regulation", title: "Exchanges expand proof-of-reserve reporting cadence", source: "Policy Brief", impact: "flat" },
  { id: 8, tag: "Network", title: "Solana throughput steady through peak trading hours", source: "Chain Watch", impact: "up" },
  { id: 9, tag: "Market", title: "Altcoin breadth improves as majors consolidate", source: "Market Desk", impact: "up" },
  { id: 10, tag: "Platform", title: "WhatsApp order desk now confirms every request instantly", source: "FREECOINSMS", impact: "up" },
  { id: 11, tag: "Security", title: "Login protection receives a new suspicious-device check", source: "FREECOINSMS", impact: "up" },
  { id: 12, tag: "Market", title: "Bitcoin dominance steadies while large caps trade sideways", source: "Market Desk", impact: "flat" },
  { id: 13, tag: "Network", title: "Base settlement times remain stable as daily activity grows", source: "Chain Watch", impact: "up" },
  { id: 14, tag: "Product", title: "Email preview now highlights delivery and rendering checks", source: "FREECOINSMS", impact: "up" },
  { id: 15, tag: "Market", title: "DeFi lending activity rebounds across major protocols", source: "Market Desk", impact: "up" },
  { id: 16, tag: "Platform", title: "New activity filters make recent events easier to scan", source: "FREECOINSMS", impact: "flat" },
  { id: 17, tag: "Regulation", title: "Industry groups publish updated guidance for stablecoin reporting", source: "Policy Brief", impact: "flat" },
  { id: 18, tag: "Network", title: "Polygon confirms consistent block times during regional peak hours", source: "Chain Watch", impact: "up" },
  { id: 19, tag: "Security", title: "Routine monitoring flags and reviews a new wave of risky domains", source: "FREECOINSMS", impact: "down" },
  { id: 20, tag: "Product", title: "Faster mobile loading is now available across the homepage", source: "FREECOINSMS", impact: "up" },
];

const minutesAgo = (n: number) => (n < 1 ? "just now" : n === 1 ? "1 min ago" : `${n} min ago`);

const LatestNewsFeed = () => {
  const [offset, setOffset] = useState(0);
  const [ages, setAges] = useState<number[]>([0, 3, 8, 14, 21, 29]);

  useEffect(() => {
    const rotate = setInterval(() => {
      setOffset((o) => (o + 1) % pool.length);
      setAges(() => [0, 2 + Math.floor(Math.random() * 4), 7 + Math.floor(Math.random() * 4), 13 + Math.floor(Math.random() * 5), 20 + Math.floor(Math.random() * 6), 27 + Math.floor(Math.random() * 7)]);
    }, 6000);
    const tick = setInterval(() => {
      setAges((a) => a.map((v) => v + 1));
    }, 60000);
    return () => {
      clearInterval(rotate);
      clearInterval(tick);
    };
  }, []);

  const visible = useMemo(
    () => Array.from({ length: 6 }, (_, i) => pool[(offset + i) % pool.length]),
    [offset],
  );

  return (
    <section id="latest-news" className="py-16 px-4 relative">
      <div className="container mx-auto max-w-5xl">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/30 text-xs text-primary mb-3">
              <Radio className="w-3 h-3 animate-pulse" /> Live wire
            </div>
            <h2 className="text-2xl md:text-4xl font-bold text-foreground flex items-center gap-2">
              <Newspaper className="w-7 h-7 text-primary" />
              Latest News &amp; Updates
            </h2>
            <p className="text-muted-foreground text-sm mt-2">
              Market moves, safety signals, and platform releases, refreshed continuously.
            </p>
          </div>
          <EducationBadge />
        </div>

        <div className="rounded-2xl border border-border bg-card/70 backdrop-blur divide-y divide-border overflow-hidden">
          <AnimatePresence initial={false}>
            {visible.map((item, i) => (
              <motion.article
                key={`${item.id}-${offset}`}
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35, delay: i * 0.04 }}
                className="flex items-start gap-3 p-4 hover:bg-secondary/40 transition-colors"
              >
                <span className="mt-1 shrink-0 text-[10px] px-2 py-0.5 rounded-full bg-primary/10 border border-primary/30 text-primary">
                  {item.tag}
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="text-sm text-foreground font-medium leading-snug">{item.title}</h3>
                  <p className="text-[11px] text-muted-foreground mt-1 flex items-center gap-2 flex-wrap">
                    <span>{item.source}</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3 h-3" /> {minutesAgo(ages[i] ?? i * 5)}
                    </span>
                  </p>
                </div>
                {item.impact !== "flat" && (
                  <span className={`shrink-0 mt-1 ${item.impact === "up" ? "text-primary" : "text-destructive"}`}>
                    {item.impact === "up" ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                  </span>
                )}
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default LatestNewsFeed;
