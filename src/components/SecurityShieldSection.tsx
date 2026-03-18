import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Shield, Lock, Eye, Fingerprint, Server, Zap } from "lucide-react";

const shields = [
  { icon: Lock, label: "End-to-End Encryption", status: "AES-256" },
  { icon: Eye, label: "Zero-Knowledge Proof", status: "Active" },
  { icon: Fingerprint, label: "Biometric Auth", status: "Enabled" },
  { icon: Server, label: "Cold Storage Vault", status: "Secured" },
  { icon: Zap, label: "DDoS Protection", status: "Layer 7" },
  { icon: Shield, label: "Smart Contract Audit", status: "Verified" },
];

const auditLog = [
  "SSL certificate renewed — TLS 1.3",
  "Penetration test passed — 0 critical",
  "Smart contract audit — CertiK verified",
  "Multi-sig wallet sync — 3/5 signers",
  "Firewall rules updated — 847 blocked",
  "Node encryption rotated — 256-bit",
];

const SecurityShieldSection = () => {
  const [activeShield, setActiveShield] = useState(0);
  const [logIndex, setLogIndex] = useState(0);
  const [threatCount, setThreatCount] = useState(2847391);

  useEffect(() => {
    const shieldInterval = setInterval(() => {
      setActiveShield((p) => (p + 1) % shields.length);
    }, 2500);
    const logInterval = setInterval(() => {
      setLogIndex((p) => (p + 1) % auditLog.length);
    }, 3500);
    const threatInterval = setInterval(() => {
      setThreatCount((p) => p + Math.floor(Math.random() * 15) + 1);
    }, 2000);
    return () => {
      clearInterval(shieldInterval);
      clearInterval(logInterval);
      clearInterval(threatInterval);
    };
  }, []);

  return (
    <section className="py-16 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full gradient-border bg-card/60 mb-4">
            <Shield className="w-3.5 h-3.5 text-primary" />
            <span className="text-xs font-display text-primary uppercase tracking-widest">Security Infrastructure</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground text-glow mb-2">
            Military-Grade Protection
          </h2>
          <p className="text-muted-foreground text-sm max-w-lg mx-auto">
            Every transaction is shielded by multi-layered cryptographic protocols
          </p>
        </div>

        {/* Shield grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-8">
          {shields.map((s, i) => {
            const Icon = s.icon;
            const isActive = i === activeShield;
            return (
              <motion.div
                key={i}
                className={`relative p-4 rounded-xl border transition-all duration-500 ${
                  isActive
                    ? "border-primary/50 bg-primary/5 box-glow"
                    : "border-border bg-card/40"
                }`}
                animate={isActive ? { scale: [1, 1.02, 1] } : {}}
                transition={{ duration: 0.6 }}
              >
                <div className="flex items-center gap-2 mb-2">
                  <Icon className={`w-4 h-4 ${isActive ? "text-primary" : "text-muted-foreground"}`} />
                  <span className="text-xs font-semibold text-foreground">{s.label}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className={`w-1.5 h-1.5 rounded-full ${isActive ? "bg-primary animate-pulse" : "bg-primary/50"}`} />
                  <span className={`text-xs font-display ${isActive ? "text-primary" : "text-muted-foreground"}`}>
                    {s.status}
                  </span>
                </div>
                {isActive && (
                  <motion.div
                    className="absolute inset-0 rounded-xl border border-primary/20"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: [0, 0.5, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Live audit feed + threat counter */}
        <div className="flex flex-col md:flex-row gap-3">
          {/* Audit log */}
          <div className="flex-1 rounded-xl border border-border bg-card/40 p-4">
            <div className="flex items-center gap-2 mb-3">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span className="text-xs font-display uppercase tracking-widest text-muted-foreground">
                Live Audit Feed
              </span>
            </div>
            <div className="h-6 overflow-hidden">
              <motion.p
                key={logIndex}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.4 }}
                className="text-sm text-foreground font-mono"
              >
                → {auditLog[logIndex]}
              </motion.p>
            </div>
          </div>

          {/* Threat counter */}
          <div className="rounded-xl border border-border bg-card/40 p-4 min-w-[200px]">
            <span className="text-xs font-display uppercase tracking-widest text-muted-foreground block mb-2">
              Threats Blocked
            </span>
            <span className="text-xl font-display font-bold text-primary text-glow">
              {threatCount.toLocaleString()}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SecurityShieldSection;
