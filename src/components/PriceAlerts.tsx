import { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Bell, BellRing, Plus, Trash2, TrendingUp, BarChart3, Volume2, VolumeX } from "lucide-react";
import { toast } from "sonner";

type Metric = "price" | "volume";
type Direction = "above" | "below" | "change";

interface Rule {
  id: string;
  symbol: string;
  metric: Metric;
  direction: Direction;
  threshold: number;
  enabled: boolean;
  lastTriggered?: number;
}

interface Market {
  symbol: string;
  name: string;
  price: number;
  volume: number;
  basePrice: number;
}

const SEED: Market[] = [
  { symbol: "BTC", name: "Bitcoin", price: 68420, volume: 28_400_000, basePrice: 68420 },
  { symbol: "ETH", name: "Ethereum", price: 3540, volume: 14_200_000, basePrice: 3540 },
  { symbol: "SOL", name: "Solana", price: 172, volume: 4_800_000, basePrice: 172 },
  { symbol: "BNB", name: "BNB", price: 612, volume: 3_100_000, basePrice: 612 },
  { symbol: "XRP", name: "XRP", price: 0.58, volume: 1_900_000, basePrice: 0.58 },
  { symbol: "ADA", name: "Cardano", price: 0.44, volume: 1_200_000, basePrice: 0.44 },
];

const STORAGE_KEY = "freecoinsms_price_alerts_v1";
const SOUND_KEY = "freecoinsms_alerts_sound_v1";

function beep() {
  try {
    const AC = (window.AudioContext || (window as any).webkitAudioContext);
    if (!AC) return;
    const ctx = new AC();
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = "sine";
    o.frequency.value = 880;
    g.gain.value = 0.05;
    o.connect(g);
    g.connect(ctx.destination);
    o.start();
    o.frequency.exponentialRampToValueAtTime(1320, ctx.currentTime + 0.15);
    g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.35);
    o.stop(ctx.currentTime + 0.4);
  } catch {}
}

const fmt = (n: number) =>
  n >= 1000 ? n.toLocaleString(undefined, { maximumFractionDigits: 0 }) : n.toFixed(n < 1 ? 4 : 2);

const fmtVol = (n: number) => {
  if (n >= 1_000_000) return `$${(n / 1_000_000).toFixed(2)}M`;
  if (n >= 1_000) return `$${(n / 1_000).toFixed(1)}K`;
  return `$${n.toFixed(0)}`;
};

export default function PriceAlerts() {
  const [markets, setMarkets] = useState<Market[]>(SEED);
  const [rules, setRules] = useState<Rule[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch {}
    return [
      { id: "r1", symbol: "BTC", metric: "price", direction: "above", threshold: 70000, enabled: true },
      { id: "r2", symbol: "ETH", metric: "change", direction: "change", threshold: 2, enabled: true },
      { id: "r3", symbol: "SOL", metric: "volume", direction: "above", threshold: 5_000_000, enabled: true },
    ];
  });
  const [sound, setSound] = useState<boolean>(() => localStorage.getItem(SOUND_KEY) !== "0");
  const [form, setForm] = useState<{ symbol: string; metric: Metric; direction: Direction; threshold: string }>({
    symbol: "BTC",
    metric: "price",
    direction: "above",
    threshold: "",
  });
  const [triggeredCount, setTriggeredCount] = useState(0);
  const marketsRef = useRef(markets);
  marketsRef.current = markets;
  const rulesRef = useRef(rules);
  rulesRef.current = rules;

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(rules));
  }, [rules]);

  useEffect(() => {
    localStorage.setItem(SOUND_KEY, sound ? "1" : "0");
  }, [sound]);

  // Simulate live market data
  useEffect(() => {
    const id = setInterval(() => {
      setMarkets((prev) =>
        prev.map((m) => {
          const drift = (Math.random() - 0.5) * 0.012; // ±1.2%
          const newPrice = Math.max(0.0001, m.price * (1 + drift));
          const newVol = Math.max(0, m.volume * (1 + (Math.random() - 0.5) * 0.08));
          return { ...m, price: newPrice, volume: newVol };
        })
      );
    }, 1500);
    return () => clearInterval(id);
  }, []);

  // Evaluate rules on each market update
  useEffect(() => {
    const now = Date.now();
    const cooldown = 15_000;
    const fired: string[] = [];
    const nextRules = rulesRef.current.map((r) => {
      if (!r.enabled) return r;
      if (r.lastTriggered && now - r.lastTriggered < cooldown) return r;
      const m = markets.find((x) => x.symbol === r.symbol);
      if (!m) return r;

      let hit = false;
      let msg = "";
      if (r.metric === "price" && r.direction === "above" && m.price >= r.threshold) {
        hit = true;
        msg = `${r.symbol} crossed above $${fmt(r.threshold)} — now $${fmt(m.price)}`;
      } else if (r.metric === "price" && r.direction === "below" && m.price <= r.threshold) {
        hit = true;
        msg = `${r.symbol} dropped below $${fmt(r.threshold)} — now $${fmt(m.price)}`;
      } else if (r.metric === "volume" && r.direction === "above" && m.volume >= r.threshold) {
        hit = true;
        msg = `${r.symbol} volume spiked past ${fmtVol(r.threshold)} — now ${fmtVol(m.volume)}`;
      } else if (r.metric === "volume" && r.direction === "below" && m.volume <= r.threshold) {
        hit = true;
        msg = `${r.symbol} volume dropped under ${fmtVol(r.threshold)} — now ${fmtVol(m.volume)}`;
      } else if (r.direction === "change") {
        const pct = ((m.price - m.basePrice) / m.basePrice) * 100;
        if (Math.abs(pct) >= r.threshold) {
          hit = true;
          msg = `${r.symbol} moved ${pct >= 0 ? "+" : ""}${pct.toFixed(2)}% (threshold ±${r.threshold}%)`;
        }
      }

      if (hit) {
        fired.push(r.id);
        toast.success("Alert triggered", {
          description: msg,
          icon: <BellRing className="w-4 h-4" />,
          duration: 6000,
        });
        if (sound) beep();
        return { ...r, lastTriggered: now };
      }
      return r;
    });

    if (fired.length) {
      setRules(nextRules);
      setTriggeredCount((c) => c + fired.length);
    }
  }, [markets, sound]);

  const addRule = () => {
    const t = parseFloat(form.threshold);
    if (!isFinite(t) || t <= 0) {
      toast.error("Enter a valid threshold");
      return;
    }
    const rule: Rule = {
      id: `r${Date.now()}`,
      symbol: form.symbol,
      metric: form.metric,
      direction: form.metric === "price" && form.direction === "change" ? "above" : form.direction,
      threshold: t,
      enabled: true,
    };
    setRules((prev) => [rule, ...prev]);
    setForm({ ...form, threshold: "" });
    toast("Alert rule added", {
      description: `${rule.symbol} · ${describe(rule)}`,
      icon: <Bell className="w-4 h-4" />,
    });
  };

  const toggle = (id: string) =>
    setRules((prev) => prev.map((r) => (r.id === id ? { ...r, enabled: !r.enabled } : r)));

  const remove = (id: string) => setRules((prev) => prev.filter((r) => r.id !== id));

  const activeCount = useMemo(() => rules.filter((r) => r.enabled).length, [rules]);

  return (
    <section className="relative w-full py-16 px-4 sm:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/30 bg-primary/10 text-primary text-xs font-mono uppercase tracking-widest mb-3">
              <BellRing className="w-3.5 h-3.5" />
              Alert Engine · Live
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground">
              Price & Volume Alert Rules
            </h2>
            <p className="text-muted-foreground mt-2 max-w-2xl">
              Set thresholds for price crosses, volume spikes, or percentage moves. Notifications fire
              instantly the moment a market breaks your rule.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 px-4 py-2 rounded-lg border border-border bg-card/60 backdrop-blur">
              <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span className="text-xs font-mono text-muted-foreground">
                {activeCount} active · {triggeredCount} fired
              </span>
            </div>
            <button
              onClick={() => setSound((s) => !s)}
              className="p-2 rounded-lg border border-border bg-card/60 backdrop-blur hover:border-primary/50 transition"
              aria-label="Toggle sound"
            >
              {sound ? <Volume2 className="w-4 h-4 text-primary" /> : <VolumeX className="w-4 h-4 text-muted-foreground" />}
            </button>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Live markets */}
          <div className="lg:col-span-1 rounded-2xl border border-border bg-card/60 backdrop-blur p-5">
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp className="w-4 h-4 text-primary" />
              <h3 className="font-semibold text-foreground">Live Markets</h3>
            </div>
            <div className="space-y-2">
              {markets.map((m) => {
                const pct = ((m.price - m.basePrice) / m.basePrice) * 100;
                const up = pct >= 0;
                return (
                  <div
                    key={m.symbol}
                    className="flex items-center justify-between p-2.5 rounded-lg bg-background/40 border border-border/50"
                  >
                    <div>
                      <div className="font-mono font-bold text-sm text-foreground">{m.symbol}</div>
                      <div className="text-[10px] text-muted-foreground">{fmtVol(m.volume)} vol</div>
                    </div>
                    <div className="text-right">
                      <div className="font-mono text-sm text-foreground">${fmt(m.price)}</div>
                      <div className={`text-[10px] font-mono ${up ? "text-primary" : "text-red-400"}`}>
                        {up ? "+" : ""}{pct.toFixed(2)}%
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Create + list */}
          <div className="lg:col-span-2 space-y-5">
            <div className="rounded-2xl border border-border bg-card/60 backdrop-blur p-5">
              <div className="flex items-center gap-2 mb-4">
                <Plus className="w-4 h-4 text-primary" />
                <h3 className="font-semibold text-foreground">New Alert Rule</h3>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                <select
                  value={form.symbol}
                  onChange={(e) => setForm({ ...form, symbol: e.target.value })}
                  className="col-span-1 px-3 py-2 rounded-lg bg-background border border-border text-sm font-mono text-foreground focus:border-primary outline-none"
                >
                  {markets.map((m) => (
                    <option key={m.symbol} value={m.symbol}>{m.symbol}</option>
                  ))}
                </select>
                <select
                  value={form.metric}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      metric: e.target.value as Metric,
                      direction: e.target.value === "volume" ? "above" : form.direction,
                    })
                  }
                  className="col-span-1 px-3 py-2 rounded-lg bg-background border border-border text-sm text-foreground focus:border-primary outline-none"
                >
                  <option value="price">Price</option>
                  <option value="volume">Volume</option>
                </select>
                <select
                  value={form.direction}
                  onChange={(e) => setForm({ ...form, direction: e.target.value as Direction })}
                  className="col-span-2 sm:col-span-1 px-3 py-2 rounded-lg bg-background border border-border text-sm text-foreground focus:border-primary outline-none"
                >
                  <option value="above">Above</option>
                  <option value="below">Below</option>
                  {form.metric === "price" && <option value="change">% change</option>}
                </select>
                <input
                  type="number"
                  placeholder={form.direction === "change" ? "% e.g. 5" : form.metric === "volume" ? "USD e.g. 5000000" : "USD e.g. 70000"}
                  value={form.threshold}
                  onChange={(e) => setForm({ ...form, threshold: e.target.value })}
                  className="col-span-2 sm:col-span-1 px-3 py-2 rounded-lg bg-background border border-border text-sm font-mono text-foreground focus:border-primary outline-none"
                />
                <button
                  onClick={addRule}
                  className="col-span-2 sm:col-span-1 px-4 py-2 rounded-lg bg-primary text-primary-foreground font-semibold text-sm hover:opacity-90 transition flex items-center justify-center gap-1"
                >
                  <Plus className="w-4 h-4" /> Add
                </button>
              </div>
            </div>

            <div className="rounded-2xl border border-border bg-card/60 backdrop-blur p-5">
              <div className="flex items-center gap-2 mb-4">
                <BarChart3 className="w-4 h-4 text-primary" />
                <h3 className="font-semibold text-foreground">Active Rules</h3>
              </div>
              {rules.length === 0 ? (
                <div className="text-sm text-muted-foreground py-8 text-center">
                  No rules yet. Add one above.
                </div>
              ) : (
                <div className="space-y-2">
                  <AnimatePresence initial={false}>
                    {rules.map((r) => {
                      const m = markets.find((x) => x.symbol === r.symbol);
                      const armed = r.enabled;
                      return (
                        <motion.div
                          key={r.id}
                          initial={{ opacity: 0, y: -6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, x: 20 }}
                          className={`flex items-center justify-between gap-3 p-3 rounded-lg border ${armed ? "border-primary/40 bg-primary/5" : "border-border bg-background/30"}`}
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <div className={`w-2 h-2 rounded-full ${armed ? "bg-primary animate-pulse" : "bg-muted-foreground/40"}`} />
                            <div className="min-w-0">
                              <div className="text-sm font-medium text-foreground truncate">
                                <span className="font-mono">{r.symbol}</span> · {describe(r)}
                              </div>
                              {m && (
                                <div className="text-[11px] text-muted-foreground font-mono">
                                  current: {r.metric === "volume" ? fmtVol(m.volume) : `$${fmt(m.price)}`}
                                  {r.lastTriggered && (
                                    <span className="ml-2 text-primary">
                                      · fired {Math.round((Date.now() - r.lastTriggered) / 1000)}s ago
                                    </span>
                                  )}
                                </div>
                              )}
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => toggle(r.id)}
                              className={`text-xs px-2.5 py-1 rounded-md border transition ${armed ? "border-primary/50 text-primary hover:bg-primary/10" : "border-border text-muted-foreground hover:border-primary/40"}`}
                            >
                              {armed ? "On" : "Off"}
                            </button>
                            <button
                              onClick={() => remove(r.id)}
                              className="p-1.5 rounded-md text-muted-foreground hover:text-red-400 hover:bg-red-500/10 transition"
                              aria-label="Delete"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </motion.div>
                      );
                    })}
                  </AnimatePresence>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function describe(r: Rule): string {
  if (r.direction === "change") return `moves ±${r.threshold}%`;
  const label = r.metric === "volume" ? `volume ${r.direction} ${fmtVol(r.threshold)}` : `price ${r.direction} $${fmt(r.threshold)}`;
  return label;
}
