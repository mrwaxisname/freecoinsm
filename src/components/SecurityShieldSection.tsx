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
    <section className="py-24 px-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-primary/[0.02] pointer-events-none" />
      
      {/* Modernization: Scanner Line Effect */}
      <motion.div 
        animate={{ y: ["-100%", "200%"] }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
        className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-primary/40 to-transparent z-0 pointer-events-none"
      />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/20 bg-card/60 mb-6 backdrop-blur-md"
          >
            <Shield className="w-4 h-4 text-primary animate-pulse" />
            <span className="text-xs font-display text-primary uppercase tracking-[0.2em] font-bold">Security Infrastructure</span>
          </motion.div>
          <h2 className="text-3xl md:text-5xl font-display font-bold text-foreground text-glow mb-4 tracking-tight">
            Military-Grade Protection
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed">
            Every transaction is shielded by multi-layered cryptographic protocols and advanced AI threat detection.
          </p>
        </div>

        {/* Shield grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-12">
          {shields.map((s, i) => {
            const Icon = s.icon;
            const isActive = i === activeShield;
            return (
              <motion.div
                key={i}
                className={`relative p-6 rounded-2xl border transition-all duration-700 ${
                  isActive
                    ? "border-primary/50 bg-primary/5 shadow-[0_0_20px_rgba(34,197,94,0.1)]"
                    : "border-border bg-card/40 hover:bg-card/60 hover:border-border/80"
                }`}
                animate={isActive ? { scale: [1, 1.03, 1] } : {}}
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className={`p-2 rounded-lg ${isActive ? "bg-primary/20" : "bg-secondary/50"}`}>
                    <Icon className={`w-5 h-5 ${isActive ? "text-primary" : "text-muted-foreground"}`} />
                  </div>
                  <span className="text-sm font-bold text-foreground">{s.label}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`w-2 h-2 rounded-full ${isActive ? "bg-primary animate-ping" : "bg-primary/30"}`} />
                  <span className={`text-xs font-mono ${isActive ? "text-primary font-bold" : "text-muted-foreground"}`}>
                    {s.status}
                  </span>
                </div>
                {isActive && (
                  <motion.div
                    className="absolute inset-0 rounded-2xl border-2 border-primary/20"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: [0, 0.4, 0] }}
                    transition={{ duration: 2.5, repeat: Infinity }}
                  />
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Live audit feed + threat counter */}
        <div className="flex flex-col md:flex-row gap-4">
          {/* Audit log */}
          <div className="flex-1 rounded-2xl border border-border bg-card/60 backdrop-blur-md p-6 relative overflow-hidden">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-2.5 h-2.5 rounded-full bg-primary animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.6)]" />
              <span className="text-xs font-display uppercase tracking-widest text-muted-foreground font-bold">
                Live Security Audit Feed
              </span>
            </div>
            <div className="h-8 overflow-hidden">
              <motion.p
                key={logIndex}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                transition={{ duration: 0.5 }}
                className="text-base text-foreground font-mono flex items-center gap-2"
              >
                <span className="text-primary/60">{">"}</span> {auditLog[logIndex]}
              </motion.p>
            </div>
            <div className="absolute bottom-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
          </div>

          {/* Threat counter */}
          <div className="rounded-2xl border border-border bg-card/60 backdrop-blur-md p-6 min-w-[240px] flex flex-col justify-center">
            <span className="text-xs font-display uppercase tracking-widest text-muted-foreground block mb-3 font-bold">
              Global Threats Blocked
            </span>
            <div className="flex items-baseline gap-1">
              <span className="text-3xl font-display font-black text-primary text-glow tabular-nums">
                {threatCount.toLocaleString()}
              </span>
              <span className="text-primary animate-pulse text-xl">↑</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SecurityShieldSection;
