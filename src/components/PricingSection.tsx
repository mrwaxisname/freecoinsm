import { Check, Star, Zap, Crown } from "lucide-react";
import { motion } from "framer-motion";

const plans = [
  {
    name: "Starter",
    price: "₦5,000",
    period: "min deposit",
    icon: Zap,
    recommended: false,
    features: [
      "Flash up to 3 wallets",
      "Basic AI tools",
      "Email support",
      "Standard delivery speed",
      "1 device access",
    ],
  },
  {
    name: "Pro",
    price: "₦25,000",
    period: "min deposit",
    icon: Star,
    recommended: true,
    features: [
      "Flash up to 20 wallets",
      "All AI tools unlocked",
      "Priority support 24/7",
      "Instant delivery speed",
      "5 devices access",
      "Stealth mode enabled",
      "Real-time sync",
    ],
  },
  {
    name: "Elite",
    price: "₦100,000",
    period: "min deposit",
    icon: Crown,
    recommended: false,
    features: [
      "Unlimited wallet flashing",
      "Full AI suite + custom bots",
      "Dedicated account manager",
      "Lightning delivery",
      "Unlimited devices",
      "Military-grade stealth",
      "API access",
      "Custom integrations",
    ],
  },
];

const PricingSection = () => (
  <section id="pricing" className="py-20 px-4">
    <div className="container mx-auto max-w-6xl">
      <div className="text-center mb-14">
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-block px-4 py-1.5 rounded-full gradient-border bg-secondary/50 text-xs text-primary font-display tracking-widest mb-4"
        >
          PRICING
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-3xl md:text-4xl font-bold text-foreground mb-3"
        >
          Choose Your Plan
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-muted-foreground max-w-lg mx-auto"
        >
          Select the tier that fits your needs. Upgrade anytime.
        </motion.p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
        {plans.map((plan, i) => (
          <motion.div
            key={plan.name}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 * i, duration: 0.5 }}
            whileHover={{ y: -8, transition: { duration: 0.25 } }}
            className={`relative flex flex-col rounded-2xl p-[1px] ${
              plan.recommended
                ? "bg-gradient-to-b from-primary via-primary/40 to-transparent"
                : "bg-border"
            }`}
          >
            {plan.recommended && (
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-primary text-primary-foreground text-xs font-bold font-display tracking-wider box-glow-strong z-10">
                RECOMMENDED
              </div>
            )}
            <div
              className={`flex flex-col flex-1 rounded-2xl p-7 ${
                plan.recommended
                  ? "bg-card/95 backdrop-blur-sm"
                  : "bg-card"
              }`}
            >
              <div className="flex items-center gap-3 mb-5">
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                    plan.recommended
                      ? "bg-primary/20 text-primary"
                      : "bg-secondary text-muted-foreground"
                  }`}
                >
                  <plan.icon className="w-5 h-5" />
                </div>
                <h3 className="text-foreground font-semibold text-lg">{plan.name}</h3>
              </div>

              <div className="mb-6">
                <span
                  className={`font-display text-4xl font-black ${
                    plan.recommended ? "text-primary text-glow-strong" : "text-foreground"
                  }`}
                >
                  {plan.price}
                </span>
                <span className="text-muted-foreground text-sm ml-2">/ {plan.period}</span>
              </div>

              <ul className="space-y-3 mb-8 flex-1">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <Check className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>

              <motion.a
                href="https://freecoinsms.site/login"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className={`block text-center py-3 rounded-lg font-semibold text-sm transition-all ${
                  plan.recommended
                    ? "bg-primary text-primary-foreground box-glow hover:opacity-90"
                    : "border border-border text-foreground hover:border-primary/50"
                }`}
              >
                Get Started
              </motion.a>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default PricingSection;
