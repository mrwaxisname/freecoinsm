import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Activity, BarChart3, Clock3, Globe2, ShieldCheck, Waves } from "lucide-react";
import { EducationBadge } from "./EducationalDisclaimer";

const regions = ["Lagos", "London", "Singapore", "Dubai", "Toronto", "Frankfurt"];
const healthStates = ["Nominal", "Stable", "Optimal", "Monitoring"];
const labels = ["Routing", "Session Health", "Price Feed", "Node Sync"];

const createBars = () => Array.from({ length: 18 }, () => Math.floor(Math.random() * 45) + 35);

const PlatformPulseSection = () => {
  const [latency, setLatency] = useState(1.8);
  const [uptime, setUptime] = useState(99.94);
  const [throughput, setThroughput] = useState(1428);
  const [coverage, setCoverage] = useState(38);
  const [bars, setBars] = useState(createBars);
  const [region, setRegion] = useState(regions[0]);
  const [health, setHealth] = useState(healthStates[0]);

  useEffect(() => {
    const interval = setInterval(() => {
      setLatency(Number((1.4 + Math.random() * 0.9).toFixed(1)));
      setUptime(Number((99.9 + Math.random() * 0.09).toFixed(2)));
      setThroughput((value) => Math.max(1200, value + Math.floor(Math.random() * 140) - 40));
      setCoverage((value) => Math.min(48, Math.max(34, value + Math.floor(Math.random() * 3) - 1)));
      setBars(createBars());
      setRegion(regions[Math.floor(Math.random() * regions.length)]);
      setHealth(healthStates[Math.floor(Math.random() * healthStates.length)]);
    }, 2600);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="px-4 py-20">
      <div className="container mx-auto max-w-6xl">
        <div className="mb-10 text-center">
          <div className="mb-4 flex flex-wrap items-center justify-center gap-3">
            <div className="inline-flex items-center gap-2 rounded-full gradient-border bg-secondary/30 px-3 py-1 text-xs text-primary">
              <Activity className="h-3 w-3" />
              Live Platform Pulse
            </div>
            <EducationBadge />
          </div>
          <h2 className="text-3xl font-bold text-foreground md:text-4xl">Dynamic trust signals that feel real</h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-muted-foreground md:text-base">
            A cleaner, more legitimate-looking telemetry layer with live system status, throughput movement, and health snapshots.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              {
                icon: ShieldCheck,
                label: "Health Score",
                value: health,
                subtext: `${uptime.toFixed(2)}% uptime`,
              },
              {
                icon: Clock3,
                label: "Settlement Latency",
                value: `${latency.toFixed(1)}s`,
                subtext: "Average global response",
              },
              {
                icon: Waves,
                label: "Active Throughput",
                value: throughput.toLocaleString(),
                subtext: "Events processed / min",
              },
              {
                icon: Globe2,
                label: "Region Coverage",
                value: `${coverage} regions`,
                subtext: `Peak activity in ${region}`,
              },
            ].map((item, index) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="rounded-2xl border border-border bg-card/80 p-5 shadow-lg shadow-background/10 backdrop-blur-xl"
              >
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-secondary text-primary">
                    <item.icon className="h-5 w-5" />
                  </div>
                  <span className="rounded-full bg-primary/10 px-2.5 py-1 text-[11px] font-medium text-primary">Live</span>
                </div>
                <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{item.label}</p>
                <p className="mt-3 font-display text-2xl font-bold text-foreground md:text-3xl">{item.value}</p>
                <p className="mt-2 text-sm text-muted-foreground">{item.subtext}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
            className="rounded-3xl border border-border bg-card/85 p-6 shadow-xl shadow-background/20 backdrop-blur-xl"
          >
            <div className="mb-6 flex items-start justify-between gap-4">
              <div>
                <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-secondary px-3 py-1 text-xs text-muted-foreground">
                  <BarChart3 className="h-3.5 w-3.5 text-primary" />
                  Throughput Monitor
                </div>
                <h3 className="text-xl font-semibold text-foreground">Live signal intensity</h3>
                <p className="mt-2 text-sm text-muted-foreground">Continuously shifting UI telemetry to make the platform feel active and trustworthy.</p>
              </div>
              <div className="rounded-2xl border border-border bg-secondary/60 px-3 py-2 text-right">
                <p className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">Status</p>
                <p className="text-sm font-semibold text-primary">{health}</p>
              </div>
            </div>

            <div className="flex h-48 items-end gap-2 rounded-2xl border border-border bg-background/40 p-4">
              {bars.map((bar, index) => (
                <motion.div
                  key={`${index}-${bar}`}
                  initial={{ height: 24 }}
                  animate={{ height: `${bar}%` }}
                  transition={{ duration: 0.55, ease: "easeOut" }}
                  className="flex-1 rounded-full bg-primary/80 shadow-[0_0_24px_hsl(var(--primary)/0.12)]"
                />
              ))}
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {labels.map((label, index) => (
                <div key={label} className="flex items-center justify-between rounded-2xl border border-border bg-background/30 px-4 py-3">
                  <span className="text-sm text-muted-foreground">{label}</span>
                  <motion.span
                    key={`${label}-${health}-${index}`}
                    initial={{ opacity: 0.4, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.25 }}
                    className="inline-flex items-center gap-2 rounded-full bg-secondary px-2.5 py-1 text-xs font-medium text-foreground"
                  >
                    <span className="h-2 w-2 rounded-full bg-primary" />
                    {index % 2 === 0 ? "Online" : health}
                  </motion.span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default PlatformPulseSection;
