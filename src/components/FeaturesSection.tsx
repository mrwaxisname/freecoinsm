import { Eye, Target, Bot, Wallet, Shield, Globe, Cpu, Fingerprint, RefreshCw, Server } from "lucide-react";
import { motion } from "framer-motion";

const stats = [
  { icon: Eye, value: "100%", label: "Anonymous", title: "Total Privacy", desc: "Unique and intriguing security features for those considering privacy and complete anonymity." },
  { icon: Target, value: "99.9%", label: "Success Rate", title: "Results Guaranteed", desc: "For professionals chasing results and wallet deliverability success with proven track record." },
  { icon: Bot, value: "50+", label: "AI Tools", title: "Advanced Tools", desc: "Representing a transformative journey through advanced email delivery technology." },
  { icon: Wallet, value: "100+", label: "Wallets", title: "All Wallets Supported", desc: "Flash any crypto wallet including Trust, MetaMask, Coinbase, and 100+ other platforms." },
];

const features = [
  { icon: Shield, title: "Stealth Mode", desc: "Completely invisible transactions with no traceability." },
  { icon: Fingerprint, title: "Biometric Auth", desc: "Advanced fingerprint and face recognition security." },
  { icon: RefreshCw, title: "Real-Time Sync", desc: "Instant synchronization across all devices." },
  { icon: Server, title: "Decentralized", desc: "No central servers, fully distributed network." },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
};

const FeaturesSection = () => {
  return (
    <section id="features" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-6xl">
        {/* Stat cards - Modernization: Staggered entry */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-24"
        >
          {stats.map((s) => (
            <motion.div 
              key={s.title} 
              variants={itemVariants}
              whileHover={{ y: -5 }}
              className="p-8 rounded-3xl bg-card border border-border hover:border-primary/40 transition-all group shadow-sm hover:shadow-xl hover:shadow-primary/5"
            >
              <div className="flex items-center gap-3 mb-6">
                <p className="font-display text-4xl font-black text-primary text-glow">{s.value}</p>
                <span className="text-xs font-bold text-muted-foreground uppercase tracking-widest">{s.label}</span>
              </div>
              <h3 className="text-foreground font-bold text-lg mb-3">{s.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* About section */}
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-black text-foreground mb-6 tracking-tight"
          >
            FREECOINSMS – The Crypto <span className="text-primary">Wallet Mailer</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-muted-foreground text-lg max-w-3xl mx-auto leading-relaxed"
          >
            Launched in 2023, FREECOINSMS is the first AI-powered platform built for mailing and flashing all types of crypto wallets with complete privacy and security.
          </motion.p>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24"
        >
          {[
            { icon: Shield, title: "Military-Grade Security", desc: "All wallet mails are encrypted and fully hidden from third parties using advanced zero-knowledge protocols." },
            { icon: Globe, title: "Global Coverage", desc: "Support for all major cryptocurrencies and tokens worldwide including BTC, ETH, and stablecoins." },
            { icon: Cpu, title: "AI-Powered Automation", desc: "Activate keys, track mails, and manage everything with intelligent automation that learns from network patterns." },
          ].map((f) => (
            <motion.div 
              key={f.title} 
              variants={itemVariants}
              className="p-10 rounded-3xl bg-secondary/20 border border-border/50 text-center backdrop-blur-sm"
            >
              <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-6">
                <f.icon className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-foreground font-bold text-xl mb-3">{f.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Advanced features grid */}
        <div className="text-center mb-12">
          <h3 className="text-2xl font-bold text-foreground mb-3">Advanced Crypto Ecosystem</h3>
          <p className="text-muted-foreground text-sm">Industry-leading technology for secure and anonymous transactions</p>
        </div>
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {features.map((f) => (
            <motion.div 
              key={f.title} 
              variants={itemVariants}
              whileHover={{ scale: 1.02 }}
              className="p-6 rounded-2xl bg-card border border-border hover:border-primary/30 transition-all flex flex-col items-start shadow-sm"
            >
              <div className="p-2 rounded-lg bg-secondary/50 mb-4">
                <f.icon className="w-6 h-6 text-primary" />
              </div>
              <h4 className="text-foreground font-bold text-sm mb-2">{f.title}</h4>
              <p className="text-muted-foreground text-xs leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturesSection;
