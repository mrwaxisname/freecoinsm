import { motion } from "framer-motion";
import { ShieldCheck, FileCheck, Lock, Server, Award, Globe, CheckCircle } from "lucide-react";

const certifications = [
  { icon: ShieldCheck, title: "SOC 2 Type II", desc: "Independently audited security controls", status: "Certified" },
  { icon: FileCheck, title: "ISO 27001", desc: "International information security standard", status: "Compliant" },
  { icon: Lock, title: "256-bit SSL/TLS", desc: "Bank-grade encryption on all connections", status: "Active" },
  { icon: Server, title: "GDPR Ready", desc: "Full data privacy regulation compliance", status: "Compliant" },
  { icon: Award, title: "PCI DSS Level 1", desc: "Payment card industry data security", status: "Certified" },
  { icon: Globe, title: "CCPA Compliant", desc: "California Consumer Privacy Act ready", status: "Verified" },
];

const auditPartners = [
  "Deloitte", "CertiK", "Hacken", "Trail of Bits", "OpenZeppelin", "SlowMist"
];

const ComplianceSection = () => (
  <section className="py-20 px-4">
    <div className="container mx-auto max-w-6xl">
      <div className="text-center mb-14">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/20 bg-primary/5 text-xs text-primary mb-4">
          <ShieldCheck className="w-3.5 h-3.5" />
          Security & Compliance
        </div>
        <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-3">
          Enterprise-Grade <span className="text-primary text-glow">Security</span>
        </h2>
        <p className="text-muted-foreground max-w-xl mx-auto text-sm">
          Trusted by institutions worldwide. Audited, certified, and battle-tested.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-14">
        {certifications.map((cert, i) => (
          <motion.div
            key={cert.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.08 }}
            className="p-5 rounded-2xl bg-card border border-border hover:border-primary/30 transition-all group"
          >
            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
                <cert.icon className="w-5 h-5 text-primary" />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <h3 className="font-semibold text-foreground text-sm">{cert.title}</h3>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-primary/10 text-primary font-medium flex items-center gap-1">
                    <CheckCircle className="w-3 h-3" /> {cert.status}
                  </span>
                </div>
                <p className="text-muted-foreground text-xs">{cert.desc}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Audit partners strip */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="rounded-2xl bg-card/60 border border-border p-6 text-center"
      >
        <p className="text-xs text-muted-foreground mb-4 uppercase tracking-widest">Audited & Verified By</p>
        <div className="flex flex-wrap justify-center gap-6">
          {auditPartners.map((name) => (
            <span key={name} className="font-display text-sm font-semibold text-muted-foreground/70 hover:text-primary transition-colors">
              {name}
            </span>
          ))}
        </div>
        <div className="mt-5 flex items-center justify-center gap-2 text-xs text-primary">
          <Lock className="w-3.5 h-3.5" />
          Last audit completed: March 2026 — 0 critical vulnerabilities found
        </div>
      </motion.div>
    </div>
  </section>
);

export default ComplianceSection;
