import { motion } from "framer-motion";
import { CheckCircle, Clock, Rocket, Zap, Globe, Brain, Shield, Smartphone } from "lucide-react";

const milestones = [
  { year: "Q1 2023", icon: Rocket, title: "Platform Launch", desc: "FREECOINSMS goes live with core wallet mailing features.", done: true },
  { year: "Q3 2023", icon: Shield, title: "Security Overhaul", desc: "SOC 2 certification, 256-bit encryption, and multi-factor auth deployed.", done: true },
  { year: "Q1 2024", icon: Zap, title: "AI Engine v2", desc: "Next-gen AI tools for automated delivery optimization and anomaly detection.", done: true },
  { year: "Q3 2024", icon: Globe, title: "Global Expansion", desc: "Support for 50+ countries, multi-currency, and localized dashboards.", done: true },
  { year: "Q1 2025", icon: Smartphone, title: "Mobile App Launch", desc: "Native iOS & Android apps with biometric login and push alerts.", done: true },
  { year: "Q3 2025", icon: Brain, title: "Smart Analytics", desc: "Real-time portfolio insights, predictive trends, and custom reports.", done: false },
  { year: "Q1 2026", icon: Shield, title: "Institutional API v3", desc: "Enterprise-grade API with dedicated endpoints, SLAs, and webhooks.", done: false },
  { year: "Q3 2026", icon: Rocket, title: "DeFi Integration", desc: "Direct bridge to DeFi protocols, yield farming, and liquidity pools.", done: false },
];

const RoadmapSection = () => (
  <section className="py-20 px-4">
    <div className="container mx-auto max-w-4xl">
      <div className="text-center mb-14">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/20 bg-primary/5 text-xs text-primary mb-4">
          <Rocket className="w-3.5 h-3.5" />
          Roadmap
        </div>
        <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-3">
          Our <span className="text-primary text-glow">Journey</span>
        </h2>
        <p className="text-muted-foreground max-w-xl mx-auto text-sm">
          From launch to the future — every milestone that shapes the platform.
        </p>
      </div>

      {/* Timeline */}
      <div className="relative">
        {/* Vertical line */}
        <div className="absolute left-5 md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-px" />

        <div className="space-y-10">
          {milestones.map((m, i) => {
            const isLeft = i % 2 === 0;
            return (
              <motion.div
                key={m.year + m.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.07 }}
                className={`relative flex items-start gap-4 md:gap-0 ${
                  isLeft ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Card */}
                <div className={`flex-1 pl-14 md:pl-0 ${isLeft ? "md:pr-10 md:text-right" : "md:pl-10"}`}>
                  <div
                    className={`p-5 rounded-2xl border transition-all ${
                      m.done
                        ? "bg-card border-primary/20 hover:border-primary/40"
                        : "bg-card/60 border-border border-dashed hover:border-primary/20"
                    }`}
                  >
                    <span className="font-display text-xs text-primary tracking-wider">{m.year}</span>
                    <h3 className="text-foreground font-semibold mt-1 mb-1 text-sm">{m.title}</h3>
                    <p className="text-muted-foreground text-xs">{m.desc}</p>
                  </div>
                </div>

                {/* Dot on timeline */}
                <div className="absolute left-5 md:left-1/2 -translate-x-1/2 w-10 h-10 rounded-full border-2 flex items-center justify-center z-10 shrink-0 bg-background border-primary/30">
                  {m.done ? (
                    <CheckCircle className="w-4 h-4 text-primary" />
                  ) : (
                    <Clock className="w-4 h-4 text-muted-foreground" />
                  )}
                </div>

                {/* Spacer for the other side */}
                <div className="hidden md:block flex-1" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  </section>
);

export default RoadmapSection;
