import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ShieldCheck, Clock, Zap, Award, BarChart3, Lock } from "lucide-react";

const TrustMetricsSection = () => {
  const [uptime, setUptime] = useState(99.98);
  const [avgSpeed, setAvgSpeed] = useState(0.42);
  const [txProcessed, setTxProcessed] = useState(24783921);
  const [securityScore, setSecurityScore] = useState(98);

  useEffect(() => {
    const interval = setInterval(() => {
      setTxProcessed((v) => v + Math.floor(Math.random() * 50) + 10);
      setAvgSpeed(+(0.3 + Math.random() * 0.3).toFixed(2));
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const metrics = [
    {
      icon: Clock,
      label: "Uptime",
      value: `${uptime}%`,
      sub: "Last 365 days",
      color: "text-primary",
    },
    {
      icon: Zap,
      label: "Avg Speed",
      value: `${avgSpeed}s`,
      sub: "Transaction completion",
      color: "text-primary",
    },
    {
      icon: BarChart3,
      label: "Transactions",
      value: txProcessed.toLocaleString(),
      sub: "All-time processed",
      color: "text-primary",
    },
    {
      icon: ShieldCheck,
      label: "Security Score",
      value: `${securityScore}/100`,
      sub: "Independent audit",
      color: "text-primary",
    },
  ];

  const certifications = [
    { icon: Lock, name: "SOC 2 Type II", status: "Certified" },
    { icon: ShieldCheck, name: "ISO 27001", status: "Compliant" },
    { icon: Award, name: "PCI DSS", status: "Level 1" },
  ];

  return (
    <section className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-semibold mb-4">
            <ShieldCheck className="w-3 h-3" />
            Trust & Transparency
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-3">
            Built on Trust, Verified by Data
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto text-sm">
            Real-time platform health metrics — fully transparent, always audited
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {metrics.map((m, i) => {
            const Icon = m.icon;
            return (
              <motion.div
                key={m.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="rounded-xl border border-border bg-card/50 p-5 text-center hover:border-primary/30 transition-all"
              >
                <Icon className={`w-6 h-6 ${m.color} mx-auto mb-3`} />
                <motion.p
                  key={m.value}
                  initial={{ opacity: 0.7 }}
                  animate={{ opacity: 1 }}
                  className="text-xl md:text-2xl font-display font-bold text-foreground"
                >
                  {m.value}
                </motion.p>
                <p className="text-xs text-muted-foreground mt-1">{m.label}</p>
                <p className="text-[10px] text-muted-foreground/70 mt-0.5">{m.sub}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Certifications */}
        <div className="flex flex-wrap items-center justify-center gap-4">
          {certifications.map((cert) => {
            const Icon = cert.icon;
            return (
              <div key={cert.name} className="flex items-center gap-2 px-4 py-2 rounded-lg border border-border bg-card/30">
                <Icon className="w-4 h-4 text-primary" />
                <span className="text-xs font-semibold text-foreground">{cert.name}</span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-primary/10 text-primary font-semibold">
                  {cert.status}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default TrustMetricsSection;
