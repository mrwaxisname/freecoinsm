import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ShieldCheck, Star, Activity, Lock, Users } from "lucide-react";

const categories = [
  { label: "Delivery reliability", base: 98.4, icon: Activity },
  { label: "Security posture", base: 96.9, icon: Lock },
  { label: "Community reputation", base: 94.7, icon: Users },
  { label: "Payout consistency", base: 97.6, icon: ShieldCheck },
];

const partners = [
  { name: "Binance", score: 99 },
  { name: "Coinbase", score: 98 },
  { name: "Trust Wallet", score: 97 },
  { name: "Bybit", score: 96 },
  { name: "OKX", score: 95 },
  { name: "Roqqu", score: 94 },
];

const Gauge = ({ value }: { value: number }) => {
  const r = 70;
  const c = 2 * Math.PI * r;
  return (
    <div className="relative w-48 h-48">
      <svg viewBox="0 0 160 160" className="w-full h-full -rotate-90">
        <circle cx="80" cy="80" r={r} className="stroke-secondary" strokeWidth="12" fill="none" />
        <motion.circle
          cx="80"
          cy="80"
          r={r}
          className="stroke-primary"
          strokeWidth="12"
          strokeLinecap="round"
          fill="none"
          strokeDasharray={c}
          initial={{ strokeDashoffset: c }}
          whileInView={{ strokeDashoffset: c - (c * value) / 100 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, ease: "easeOut" }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-display text-4xl font-black text-primary">{value.toFixed(1)}</span>
        <span className="text-muted-foreground text-xs mt-1">Trust score / 100</span>
      </div>
    </div>
  );
};

const TrustScoreSection = () => {
  const [scores, setScores] = useState(categories.map((c) => c.base));

  useEffect(() => {
    const id = setInterval(() => {
      setScores(categories.map((c) => Math.min(99.9, Math.max(90, c.base + (Math.random() - 0.5) * 0.8))));
    }, 4000);
    return () => clearInterval(id);
  }, []);

  const overall = scores.reduce((a, b) => a + b, 0) / scores.length;

  return (
    <section className="py-20 px-4">
      <div className="container mx-auto max-w-5xl">
        <div className="text-center mb-10">
          <p className="text-primary text-sm font-medium mb-2">Transparency</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-3">
            Platform Trust Scores
          </h2>
          <p className="text-muted-foreground text-sm max-w-2xl mx-auto">
            A live composite of delivery reliability, security posture, community reputation and payout consistency.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="flex flex-col items-center gap-4">
            <Gauge value={overall} />
            <div className="flex items-center gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="w-4 h-4 text-primary fill-current" />
              ))}
              <span className="text-muted-foreground text-xs ml-2">4.9 average from 1,284 reviews</span>
            </div>
          </div>

          <div className="space-y-4">
            {categories.map((c, i) => (
              <div key={c.label} className="bg-card border border-border rounded-xl p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="flex items-center gap-2 text-sm text-foreground">
                    <c.icon className="w-4 h-4 text-primary" /> {c.label}
                  </span>
                  <span className="font-display text-sm font-bold text-primary">{scores[i].toFixed(1)}</span>
                </div>
                <div className="h-2 rounded-full bg-secondary overflow-hidden">
                  <motion.div
                    className="h-full bg-primary"
                    animate={{ width: `${scores[i]}%` }}
                    transition={{ duration: 1 }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12">
          <h3 className="text-center text-foreground font-semibold mb-4 text-sm">Integration trust scores</h3>
          <div className="flex flex-wrap items-center justify-center gap-3">
            {partners.map((p) => (
              <div
                key={p.name}
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-card border border-border hover:border-primary/40 transition-colors"
              >
                <span className="text-sm text-muted-foreground">{p.name}</span>
                <span className="font-display text-sm font-bold text-primary">{p.score}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustScoreSection;
