import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { BarChart3, TrendingUp, TrendingDown, ArrowUpRight, ArrowDownRight, Wallet, PieChart, Activity } from "lucide-react";
import { EducationBadge } from "@/components/EducationalDisclaimer";

const portfolio = [
  { coin: "BTC", name: "Bitcoin", amount: "1.2450", value: 84230, change: 3.42, color: "hsl(40 95% 55%)" },
  { coin: "ETH", name: "Ethereum", amount: "15.830", value: 52180, change: -1.18, color: "hsl(220 70% 60%)" },
  { coin: "SOL", name: "Solana", amount: "420.5", value: 18720, change: 8.91, color: "hsl(280 70% 60%)" },
  { coin: "USDT", name: "Tether", amount: "25,000", value: 25000, change: 0.01, color: "hsl(152 70% 50%)" },
];

const recentTx = [
  { type: "send", coin: "BTC", amount: "0.05", to: "0x8f3...a2c", time: "2 min ago", status: "confirmed" },
  { type: "receive", coin: "ETH", amount: "2.5", from: "0x1b7...e9d", time: "15 min ago", status: "confirmed" },
  { type: "send", coin: "USDT", amount: "1,500", to: "0x4c2...f1a", time: "1 hr ago", status: "confirmed" },
  { type: "send", coin: "SOL", amount: "50", to: "0x9e1...b3c", time: "3 hrs ago", status: "confirmed" },
];

const chartBars = [65, 45, 78, 52, 88, 72, 95, 68, 82, 58, 90, 76];
const months = ["Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec", "Jan", "Feb", "Mar"];

const DashboardPreview = () => {
  const [totalValue, setTotalValue] = useState(180130);

  useEffect(() => {
    const interval = setInterval(() => {
      setTotalValue((v) => v + Math.floor(Math.random() * 200 - 80));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-14">
           <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/20 bg-primary/5 text-xs text-primary mb-4">
            <BarChart3 className="w-3.5 h-3.5" />
            Dashboard Preview
          </div>
           <div className="mb-4"><EducationBadge /></div>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-3">
            Your Crypto <span className="text-primary text-glow">Command Center</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto text-sm">
             Preview an illustrative dashboard layout using sample portfolio and transaction data.
          </p>
        </div>

        {/* Mock dashboard */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="rounded-2xl bg-card border border-border overflow-hidden shadow-2xl shadow-primary/5"
        >
          {/* Dashboard header */}
          <div className="px-6 py-4 border-b border-border flex items-center justify-between bg-secondary/20">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                <Activity className="w-4 h-4 text-primary" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Total Portfolio Value</p>
                <p className="font-display text-xl font-bold text-foreground">${totalValue.toLocaleString()}</p>
              </div>
            </div>
            <div className="flex items-center gap-1 text-xs text-primary">
              <TrendingUp className="w-3.5 h-3.5" />
              +5.24% (24h)
            </div>
          </div>

          <div className="p-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Chart area */}
            <div className="lg:col-span-2">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
                  <BarChart3 className="w-4 h-4 text-primary" /> Monthly Performance
                </h3>
                <div className="flex gap-1">
                  {["1W", "1M", "1Y", "All"].map((t, i) => (
                    <span
                      key={t}
                      className={`px-2 py-0.5 rounded text-[10px] font-mono ${
                        i === 2 ? "bg-primary text-primary-foreground" : "text-muted-foreground"
                      }`}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
              {/* Bar chart */}
              <div className="flex items-end gap-2 h-40">
                {chartBars.map((h, i) => (
                  <motion.div
                    key={i}
                    initial={{ height: 0 }}
                    whileInView={{ height: `${h}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.05 }}
                    className="flex-1 rounded-t-md bg-gradient-to-t from-primary/40 to-primary/80 relative group"
                  >
                    <span className="absolute -top-5 left-1/2 -translate-x-1/2 text-[9px] text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity">
                      {months[i]}
                    </span>
                  </motion.div>
                ))}
              </div>
              <div className="flex justify-between mt-2 text-[9px] text-muted-foreground">
                {months.map((m) => <span key={m}>{m}</span>)}
              </div>
            </div>

            {/* Portfolio breakdown */}
            <div>
              <h3 className="text-sm font-semibold text-foreground flex items-center gap-2 mb-4">
                <PieChart className="w-4 h-4 text-primary" /> Portfolio
              </h3>
              <div className="space-y-3">
                {portfolio.map((p) => (
                  <div key={p.coin} className="flex items-center gap-3 p-2 rounded-lg hover:bg-secondary/30 transition-colors">
                    <div className="w-8 h-8 rounded-full flex items-center justify-center text-[10px] font-bold" style={{ background: `${p.color}20`, color: p.color }}>
                      {p.coin}
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between">
                        <span className="text-xs font-semibold text-foreground">{p.name}</span>
                        <span className="text-xs text-foreground">${p.value.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[10px] text-muted-foreground">{p.amount} {p.coin}</span>
                        <span className={`text-[10px] flex items-center gap-0.5 ${p.change >= 0 ? "text-primary" : "text-destructive"}`}>
                          {p.change >= 0 ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                          {Math.abs(p.change)}%
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Recent transactions */}
          <div className="px-6 pb-6">
            <h3 className="text-sm font-semibold text-foreground flex items-center gap-2 mb-3">
              <Wallet className="w-4 h-4 text-primary" /> Recent Transactions
            </h3>
            <div className="space-y-2">
              {recentTx.map((tx, i) => (
                <div key={i} className="flex items-center gap-3 p-3 rounded-lg bg-secondary/20 border border-border/50">
                  <div className={`w-7 h-7 rounded-full flex items-center justify-center ${
                    tx.type === "send" ? "bg-destructive/10" : "bg-primary/10"
                  }`}>
                    {tx.type === "send"
                      ? <ArrowUpRight className="w-3.5 h-3.5 text-destructive" />
                      : <ArrowDownRight className="w-3.5 h-3.5 text-primary" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-foreground">
                      {tx.type === "send" ? "Sent" : "Received"} {tx.amount} {tx.coin}
                    </p>
                    <p className="text-[10px] text-muted-foreground truncate">
                      {tx.type === "send" ? `To ${tx.to}` : `From ${tx.from}`}
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] text-primary bg-primary/10 px-2 py-0.5 rounded-full">{tx.status}</span>
                    <p className="text-[10px] text-muted-foreground mt-0.5">{tx.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default DashboardPreview;
