import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Mail, MessageSquare, TrendingUp } from "lucide-react";

const LOGIN_URL = "https://freecoinsms.name.ng/login";

const fmt = (n: number) => n.toLocaleString("en-US", { maximumFractionDigits: 0 });

const SendingCalculator = () => {
  const [emails, setEmails] = useState(50000);
  const [sms, setSms] = useState(5000);
  const [openRate, setOpenRate] = useState(42);

  const stats = useMemo(() => {
    const opens = Math.round((emails * openRate) / 100);
    const clicks = Math.round(opens * 0.31);
    const smsReads = Math.round(sms * 0.94);
    const reach = opens + smsReads;
    const conversions = Math.round(clicks * 0.12 + smsReads * 0.04);
    const throughputMin = Math.round((emails + sms) / 45);
    return { opens, clicks, smsReads, reach, conversions, throughputMin };
  }, [emails, sms, openRate]);

  const sliders = [
    { label: "Emails per campaign", value: emails, set: setEmails, min: 1000, max: 500000, step: 1000, icon: Mail },
    { label: "SMS per campaign", value: sms, set: setSms, min: 0, max: 100000, step: 500, icon: MessageSquare },
    { label: "Expected open rate (%)", value: openRate, set: setOpenRate, min: 5, max: 80, step: 1, icon: TrendingUp },
  ];

  return (
    <section className="py-20 px-4">
      <div className="container mx-auto max-w-5xl">
        <div className="text-center mb-10">
          <p className="text-primary text-sm font-medium mb-2">Campaign Planner</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-3">
            Estimate Your Reach Before You Send
          </h2>
          <p className="text-muted-foreground text-sm max-w-2xl mx-auto">
            Move the sliders to project opens, clicks, SMS reads and total delivery time on our infrastructure.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          <div className="bg-card border border-border rounded-2xl p-6 space-y-6">
            {sliders.map(({ label, value, set, min, max, step, icon: Icon }) => (
              <div key={label}>
                <div className="flex items-center justify-between mb-2">
                  <span className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Icon className="w-4 h-4 text-primary" /> {label}
                  </span>
                  <span className="font-display text-foreground text-sm font-bold">{fmt(value)}</span>
                </div>
                <input
                  type="range"
                  min={min}
                  max={max}
                  step={step}
                  value={value}
                  onChange={(e) => set(Number(e.target.value))}
                  aria-label={label}
                  className="w-full accent-primary cursor-pointer"
                />
              </div>
            ))}
            <a
              href={LOGIN_URL}
              className="block text-center bg-primary text-primary-foreground py-3 rounded-lg font-semibold text-sm hover:opacity-90 transition-opacity"
            >
              Launch this campaign
            </a>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {[
              ["Estimated opens", fmt(stats.opens)],
              ["Estimated clicks", fmt(stats.clicks)],
              ["SMS read", fmt(stats.smsReads)],
              ["Total reach", fmt(stats.reach)],
              ["Projected conversions", fmt(stats.conversions)],
              ["Delivery time", `~${fmt(stats.throughputMin)} min`],
            ].map(([label, value]) => (
              <motion.div
                key={label as string}
                layout
                className="bg-card border border-border rounded-xl p-5 text-center"
              >
                <motion.div
                  key={value as string}
                  initial={{ opacity: 0.4, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="font-display text-2xl font-black text-primary"
                >
                  {value}
                </motion.div>
                <div className="text-muted-foreground text-xs mt-1">{label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SendingCalculator;
