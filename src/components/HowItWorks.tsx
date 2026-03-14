import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { UserPlus, Wallet, Send, CheckCircle } from "lucide-react";

const steps = [
  {
    icon: UserPlus,
    title: "Create Account",
    desc: "Sign up in seconds with just your email. No KYC required.",
    step: "01",
  },
  {
    icon: Wallet,
    title: "Connect Wallet",
    desc: "Link any crypto wallet address you want to interact with.",
    step: "02",
  },
  {
    icon: Send,
    title: "Send & Flash",
    desc: "Choose your coin, enter the amount, and execute instantly.",
    step: "03",
  },
  {
    icon: CheckCircle,
    title: "Confirmed",
    desc: "Transaction appears in the wallet within seconds. Done.",
    step: "04",
  },
];

const HowItWorks = () => {
  const [activeStep, setActiveStep] = useState(0);

  // Auto-cycle through steps
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStep((s) => (s + 1) % steps.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-24 px-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,hsl(152_100%_50%/0.04)_0%,transparent_60%)]" />
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-4">
            How It <span className="text-primary text-glow">Works</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Four simple steps to start sending crypto with FREECOINSMS.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {/* Connection line */}
          <div className="hidden lg:block absolute top-24 left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />

          {steps.map((step, i) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.15, ease: "easeOut" }}
              className="relative group"
            >
              <div className={`flex flex-col items-center text-center p-6 rounded-2xl bg-card/60 border transition-all duration-500 ${
                activeStep === i
                  ? "border-primary/60 bg-card shadow-[0_0_30px_hsl(152_100%_50%/0.08)]"
                  : "border-border hover:border-primary/40 hover:bg-card"
              }`}>
                <span className="font-display text-xs tracking-widest text-primary/60 mb-4">
                  STEP {step.step}
                </span>

                <motion.div
                  animate={activeStep === i ? { scale: [1, 1.1, 1], rotate: [0, 5, 0] } : {}}
                  transition={{ duration: 0.6 }}
                  className={`w-16 h-16 rounded-2xl bg-primary/10 border flex items-center justify-center mb-5 transition-all duration-500 ${
                    activeStep === i ? "border-primary/50 box-glow" : "border-primary/20"
                  }`}
                >
                  <step.icon className="w-7 h-7 text-primary" />
                </motion.div>

                {/* Pulse dot on the line */}
                <div className={`hidden lg:block absolute top-[96px] left-1/2 -translate-x-1/2 w-3 h-3 rounded-full transition-all duration-500 ${
                  activeStep === i ? "bg-primary scale-125" : "bg-primary/40 animate-pulse-glow"
                }`} />

                <h3 className="font-display text-lg font-semibold text-foreground mb-2">
                  {step.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {step.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Live counter */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-16 flex flex-wrap justify-center gap-8"
        >
          <LiveCounter label="Steps Completed Today" base={8420} rate={3} />
          <LiveCounter label="Wallets Connected" base={2150} rate={1} />
          <LiveCounter label="Transactions Sent" base={14780} rate={5} />
        </motion.div>
      </div>
    </section>
  );
};

const LiveCounter = ({ label, base, rate }: { label: string; base: number; rate: number }) => {
  const [count, setCount] = useState(base);

  useEffect(() => {
    const interval = setInterval(() => {
      setCount((c) => c + Math.floor(Math.random() * rate) + 1);
    }, 2000 + Math.random() * 1500);
    return () => clearInterval(interval);
  }, [rate]);

  return (
    <div className="text-center px-6 py-4 rounded-xl gradient-border bg-secondary/30">
      <p className="font-display text-2xl font-bold text-primary text-glow">
        {count.toLocaleString()}
      </p>
      <p className="text-muted-foreground text-sm mt-1">{label}</p>
    </div>
  );
};

export default HowItWorks;
