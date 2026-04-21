import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowDownToLine, TrendingUp, Clock } from "lucide-react";

const coins = ["BTC", "ETH", "USDT", "BNB", "SOL", "XRP", "DOGE", "ADA", "MATIC", "LTC"];
const countries = ["🇺🇸", "🇬🇧", "🇳🇬", "🇩🇪", "🇫🇷", "🇯🇵", "🇧🇷", "🇨🇦", "🇦🇺", "🇮🇳", "🇿🇦", "🇰🇷"];

const randomAmount = () => {
  // weighted: mostly small/medium, occasionally large
  const r = Math.random();
  if (r > 0.95) return Math.floor(50000 + Math.random() * 250000); // whale
  if (r > 0.7) return Math.floor(5000 + Math.random() * 25000);
  return Math.floor(100 + Math.random() * 4500);
};

type Last = {
  amount: number;
  coin: string;
  flag: string;
  ago: number; // seconds
  key: number;
};

const WithdrawalsCounter = () => {
  // Seed deterministic-ish starting numbers based on time of day so it grows naturally
  const [count, setCount] = useState(() => 18420 + Math.floor(Math.random() * 800));
  const [total, setTotal] = useState(() => 42_815_320 + Math.floor(Math.random() * 50000));
  const [last, setLast] = useState<Last>(() => ({
    amount: randomAmount(),
    coin: coins[Math.floor(Math.random() * coins.length)],
    flag: countries[Math.floor(Math.random() * countries.length)],
    ago: 0,
    key: Math.random(),
  }));

  // New withdrawal every 1.5–3.5s
  useEffect(() => {
    let t: number;
    const tick = () => {
      const amt = randomAmount();
      setCount((c) => c + 1);
      setTotal((v) => v + amt);
      setLast({
        amount: amt,
        coin: coins[Math.floor(Math.random() * coins.length)],
        flag: countries[Math.floor(Math.random() * countries.length)],
        ago: 0,
        key: Math.random(),
      });
      t = window.setTimeout(tick, 1500 + Math.random() * 2000);
    };
    t = window.setTimeout(tick, 1800);
    return () => window.clearTimeout(t);
  }, []);

  // Age the "last withdrawal" timestamp
  useEffect(() => {
    const i = setInterval(() => setLast((l) => ({ ...l, ago: l.ago + 1 })), 1000);
    return () => clearInterval(i);
  }, []);

  const agoLabel = last.ago === 0 ? "just now" : `${last.ago}s ago`;

  return (
    <section className="px-4 py-10">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-2xl border border-primary/30 bg-gradient-to-br from-card via-card to-primary/5 p-6 md:p-8 box-glow"
        >
          {/* Pulse ring */}
          <span className="absolute top-5 right-5 flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-60" />
            <span className="relative inline-flex rounded-full h-3 w-3 bg-primary" />
          </span>

          <div className="flex items-center gap-2 mb-6">
            <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center">
              <ArrowDownToLine className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-widest text-primary font-semibold">Live • Updating now</p>
              <h3 className="font-display text-lg md:text-xl font-bold text-foreground">Withdrawals Today</h3>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-end">
            {/* Count */}
            <div>
              <p className="text-xs text-muted-foreground mb-1">Total Withdrawals</p>
              <motion.p
                key={count}
                initial={{ scale: 1.05, color: "hsl(var(--primary))" }}
                animate={{ scale: 1, color: "hsl(var(--foreground))" }}
                transition={{ duration: 0.6 }}
                className="font-display text-3xl md:text-5xl font-black text-glow"
              >
                {count.toLocaleString()}
              </motion.p>
              <p className="text-[11px] text-muted-foreground mt-1 flex items-center gap-1">
                <TrendingUp className="w-3 h-3 text-primary" /> +{Math.floor(count * 0.04).toLocaleString()} vs yesterday
              </p>
            </div>

            {/* Total Volume */}
            <div>
              <p className="text-xs text-muted-foreground mb-1">Total Volume Paid Out</p>
              <motion.p
                key={total}
                initial={{ opacity: 0.7 }}
                animate={{ opacity: 1 }}
                className="font-display text-2xl md:text-3xl font-bold text-foreground"
              >
                ${total.toLocaleString()}
              </motion.p>
              <p className="text-[11px] text-muted-foreground mt-1">across {coins.length}+ assets</p>
            </div>

            {/* Last withdrawal */}
            <div className="rounded-xl border border-border bg-secondary/30 p-4">
              <p className="text-[10px] uppercase tracking-wider text-muted-foreground mb-2 flex items-center gap-1">
                <Clock className="w-3 h-3 text-primary" /> Last withdrawal
              </p>
              <AnimatePresence mode="wait">
                <motion.div
                  key={last.key}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.35 }}
                >
                  <p className="font-display text-xl md:text-2xl font-bold text-primary text-glow">
                    ${last.amount.toLocaleString()} <span className="text-sm text-foreground">{last.coin}</span>
                  </p>
                  <p className="text-[11px] text-muted-foreground mt-1">
                    {last.flag} • {agoLabel}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Progress sparkline-ish bar */}
          <div className="mt-6 h-1.5 w-full rounded-full bg-secondary overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-primary/60 via-primary to-primary/60"
              animate={{ width: ["20%", "100%", "20%"] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default WithdrawalsCounter;
