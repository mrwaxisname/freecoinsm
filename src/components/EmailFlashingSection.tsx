import { useEffect, useState } from "react";
import { Mail, Zap, Shield, Send, Inbox, Sparkles, Layers, Timer, CheckCircle2 } from "lucide-react";
import EmailTemplateManager from "./EmailTemplateManager";

const PHONE = "+1 (650) 560-4192";
const PHONE_HREF = "tel:+16505604192";

const features = [
  { icon: Zap, title: "Instant Flash Delivery", desc: "Emails land in the inbox in under 3 seconds — no delays, no spam folder." },
  { icon: Inbox, title: "Inbox Placement 99.7%", desc: "Warmed IPs, DKIM/SPF/DMARC pre-signed for maximum deliverability." },
  { icon: Shield, title: "Stealth Sender Rotation", desc: "Auto-rotating sender identities and domains keep every campaign clean." },
  { icon: Layers, title: "Bulk + Precision Modes", desc: "Flash 1 or 1,000,000 emails from one dashboard with smart throttling." },
  { icon: Timer, title: "Scheduled Flashes", desc: "Queue timed drops with timezone-aware delivery windows." },
  { icon: Sparkles, title: "AI Template Writer", desc: "Generate high-converting email copy with built-in AI — one click." },
];

const templates = [
  "Crypto Wallet Alert",
  "Exchange Verification",
  "Airdrop Confirmation",
  "Payment Received",
  "KYC Reminder",
  "Withdrawal Notice",
];

const EmailFlashingSection = () => {
  const [sent, setSent] = useState(8421390);
  const [inbox, setInbox] = useState(99.7);
  const [activeTemplate, setActiveTemplate] = useState(0);
  const [flashLine, setFlashLine] = useState(0);

  useEffect(() => {
    const i1 = setInterval(() => setSent((v) => v + Math.floor(Math.random() * 40) + 5), 800);
    const i2 = setInterval(() => setInbox(() => 99.4 + Math.random() * 0.5), 2500);
    const i3 = setInterval(() => setActiveTemplate((v) => (v + 1) % templates.length), 2200);
    const i4 = setInterval(() => setFlashLine((v) => (v + 1) % 4), 900);
    return () => {
      clearInterval(i1); clearInterval(i2); clearInterval(i3); clearInterval(i4);
    };
  }, []);

  const logLines = [
    "→ Connecting SMTP relay node-07 … OK",
    "→ Signing DKIM + SPF + DMARC … OK",
    "→ Injecting payload to 12,480 inboxes …",
    "✓ Batch delivered • latency 1.8s",
  ];

  return (
    <section id="email-flashing" className="py-20 px-4 relative">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/30 text-xs text-primary mb-4">
            <Zap className="w-3 h-3" /> Email Flashing Engine v4.2
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
            Flash Any Email. <span className="text-primary text-glow">Anywhere. Instantly.</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            The most advanced email flashing infrastructure — bulk sending, inbox-guaranteed placement, and stealth rotation built for professionals.
          </p>
        </div>

        {/* Live stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {[
            { label: "Emails Flashed", value: sent.toLocaleString(), icon: Send },
            { label: "Inbox Rate", value: `${inbox.toFixed(2)}%`, icon: Inbox },
            { label: "Active Nodes", value: "412", icon: Layers },
            { label: "Avg Latency", value: "1.8s", icon: Timer },
          ].map((s) => (
            <div key={s.label} className="p-4 rounded-xl bg-card border border-border">
              <s.icon className="w-5 h-5 text-primary mb-2" />
              <p className="font-display text-2xl font-bold text-foreground">{s.value}</p>
              <p className="text-xs text-muted-foreground">{s.label}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Live flashing console */}
          <div className="rounded-2xl bg-card border border-primary/30 overflow-hidden">
            <div className="flex items-center justify-between px-4 py-2 border-b border-border bg-secondary/40">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-red-500" />
                <span className="w-2 h-2 rounded-full bg-yellow-500" />
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                <span className="text-xs text-muted-foreground ml-2">flash-console.sh</span>
              </div>
              <span className="text-[10px] text-primary">● LIVE</span>
            </div>
            <div className="p-5 font-mono text-xs space-y-2 min-h-[220px]">
              {logLines.map((line, i) => (
                <div key={i} className={`transition-opacity duration-300 ${i <= flashLine ? "opacity-100 text-foreground" : "opacity-30 text-muted-foreground"}`}>
                  {line}
                </div>
              ))}
              <div className="pt-3 border-t border-border/50 mt-3">
                <span className="text-primary">flash@freecoinsms:~$ </span>
                <span className="inline-block w-2 h-3 bg-primary animate-pulse align-middle" />
              </div>
            </div>
          </div>

          {/* Template rotator */}
          <div className="rounded-2xl bg-card border border-border p-5">
            <div className="flex items-center gap-2 mb-4">
              <Mail className="w-5 h-5 text-primary" />
              <h3 className="text-foreground font-semibold">Ready-to-Flash Templates</h3>
            </div>
            <div className="space-y-2">
              {templates.map((t, i) => (
                <div
                  key={t}
                  className={`flex items-center justify-between p-3 rounded-lg border transition-all ${i === activeTemplate ? "border-primary/50 bg-primary/5 box-glow" : "border-border bg-secondary/30"}`}
                >
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className={`w-4 h-4 ${i === activeTemplate ? "text-primary" : "text-muted-foreground"}`} />
                    <span className="text-sm text-foreground">{t}</span>
                  </div>
                  <span className={`text-[10px] ${i === activeTemplate ? "text-primary" : "text-muted-foreground"}`}>
                    {i === activeTemplate ? "FLASHING…" : "Ready"}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Features grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-10">
          {features.map((f) => (
            <div key={f.title} className="p-5 rounded-xl bg-card border border-border hover:border-primary/40 transition-all group">
              <f.icon className="w-8 h-8 text-primary mb-3 group-hover:scale-110 transition-transform" />
              <h4 className="text-foreground font-semibold mb-1">{f.title}</h4>
              <p className="text-muted-foreground text-sm">{f.desc}</p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="p-6 md:p-8 rounded-2xl bg-gradient-to-br from-primary/10 to-transparent border border-primary/30 text-center box-glow">
          <h3 className="text-2xl font-bold text-foreground mb-2">Ready to start flashing?</h3>
          <p className="text-muted-foreground text-sm mb-5">Talk to a specialist and get set up in minutes.</p>
          <a
            href={PHONE_HREF}
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity"
          >
            <Send className="w-4 h-4" />
            Call {PHONE}
          </a>
        </div>
      </div>
    </section>
  );
};

export default EmailFlashingSection;
