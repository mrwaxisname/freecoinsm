import { ArrowRight, Shield, Zap, Globe, Eye } from "lucide-react";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const LOGIN_URL = "https://freecoinsms.name.ng/login";

const CountUp = ({ end, suffix = "", prefix = "" }: { end: number; suffix?: string; prefix?: string }) => {
  const [count, setCount] = useState(0);
  useEffect(() => {
    let start = 0;
    const duration = 2000;
    const step = end / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= end) { setCount(end); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [end]);
  return <>{prefix}{count.toLocaleString()}{suffix}</>;
};

const HeroSection = () => {
  return (
    <section id="home" className="relative min-h-screen flex flex-col items-center justify-center text-center px-4 pt-32 pb-20 overflow-hidden">
      {/* Modernization: Animated Background Orbs */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
      <motion.div 
        animate={{ 
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
          x: [-20, 20, -20],
          y: [-20, 20, -20]
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
        className="absolute top-1/4 -left-20 w-[400px] h-[400px] bg-primary/10 rounded-full blur-[100px] pointer-events-none" 
      />
      
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,hsl(152_100%_50%/0.05)_0%,transparent_70%)]" />
      
      <motion.div
        className="absolute top-1/4 left-20 w-20 h-20 border border-primary/20 rounded-2xl opacity-30 hidden lg:block"
        animate={{ y: [0, -10, 0], rotate: [0, 5, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      >
        <Shield className="w-8 h-8 text-primary m-auto mt-5" />
      </motion.div>
      <motion.div
        className="absolute top-1/3 right-20 w-20 h-20 border border-primary/20 rounded-2xl opacity-30 hidden lg:block"
        animate={{ y: [0, -15, 0], rotate: [0, -5, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      >
        <Zap className="w-8 h-8 text-primary m-auto mt-5" />
      </motion.div>

      <div className="relative z-10 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/20 bg-secondary/50 mb-8 backdrop-blur-md"
        >
          <Globe className="w-4 h-4 text-primary animate-pulse" />
          <span className="text-sm text-muted-foreground font-medium">DEMO PLATFORM ONLY • NO REAL TRANSACTIONS</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="font-display text-5xl md:text-8xl font-black tracking-tighter mb-2 text-foreground"
        >
          FREECOINSMS
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.4, type: "spring" }}
          className="font-display text-4xl md:text-7xl font-black text-primary text-glow-strong mb-6"
        >
          V2.0
        </motion.p>
        <motion.h2
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="text-xl md:text-2xl text-muted-foreground mb-6 font-medium"
        >
          Advanced Crypto Wallet Control
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed text-lg"
        >
          Explore the power of FREECOINSMS — your ultimate AI-powered tool for mailing and flashing crypto wallets. Send any amount of coin or currency with our easy-to-use platform.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
        >
          <motion.a
            href={LOGIN_URL}
            whileHover={{ scale: 1.05, translateY: -2 }}
            whileTap={{ scale: 0.97 }}
            className="w-full sm:w-auto bg-primary text-primary-foreground px-10 py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:opacity-90 transition-all box-glow shadow-lg shadow-primary/20"
          >
            Get Started <ArrowRight className="w-5 h-5" />
          </motion.a>
          <motion.a
            href={LOGIN_URL}
            whileHover={{ scale: 1.05, translateY: -2 }}
            whileTap={{ scale: 0.97 }}
            className="w-full sm:w-auto text-foreground px-10 py-4 rounded-xl font-bold border border-border bg-card/50 backdrop-blur-sm hover:border-primary/50 transition-all"
          >
            Login
          </motion.a>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 mb-12">
          {[
            { value: 10000, label: "Recent Transactions", suffix: "+" },
            { value: 100, label: "Success Rate", suffix: "%" },
            { value: 24, label: "Availability", suffix: "/7" },
            { value: 2, label: "Avg Response", suffix: "s" },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 + i * 0.1 }}
              className="p-4 rounded-2xl bg-secondary/20 border border-border/50 backdrop-blur-sm"
            >
              <p className="font-display text-2xl md:text-3xl font-bold text-primary text-glow">
                <CountUp end={stat.value} suffix={stat.suffix} />
              </p>
              <p className="text-muted-foreground text-xs md:text-sm mt-1 font-medium">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.3 }}
          className="flex flex-wrap items-center justify-center gap-3"
        >
          {[
            { icon: Shield, label: "256-bit Encryption" },
            { icon: Zap, label: "Instant Delivery" },
            { icon: Eye, label: "No Logs Policy" },
            { icon: Globe, label: "Anonymous" },
          ].map((badge) => (
            <div key={badge.label} className="flex items-center gap-2 px-4 py-2 rounded-full border border-primary/10 bg-secondary/30 text-xs font-medium text-muted-foreground backdrop-blur-sm">
              <badge.icon className="w-3.5 h-3.5 text-primary" />
              {badge.label}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
