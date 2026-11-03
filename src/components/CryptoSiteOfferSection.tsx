import { useMemo, useState } from "react";
import { MessageCircle, Check, Sparkles, Eye, Clock, Loader2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

import tplWallet from "@/assets/tpl-wallet.jpg";
import tplExchange from "@/assets/tpl-exchange.jpg";
import tplPresale from "@/assets/tpl-presale.jpg";
import tplNft from "@/assets/tpl-nft.jpg";
import tplAirdrop from "@/assets/tpl-airdrop.jpg";
import tplSupport from "@/assets/tpl-support.jpg";

const PHONE_DISPLAY = "+234 905 927 8292";
const WA_NUMBER = "2349059278292";

const speeds = [
  { id: "standard", label: "Standard", hours: 48 },
  { id: "express", label: "Express", hours: 24 },
  { id: "rush", label: "Rush", hours: 12 },
] as const;

type Tpl = {
  id: string;
  name: string;
  img: string;
  desc: string;
  price: string;
  badge?: string;
  tags: string[];
};

const templates: Tpl[] = [
  { id: "support", name: "Crypto Support Desk", img: tplSupport, desc: "Live chat, FAQ accordion and ticket form for wallet support.", price: "$10", badge: "Most popular", tags: ["Live chat", "Ticket form", "FAQ"] },
  { id: "wallet", name: "Wallet Dashboard", img: tplWallet, desc: "Multi-chain balances, token list and connect-wallet flow.", price: "$10", tags: ["Wallet connect", "Balances"] },
  { id: "exchange", name: "Exchange & Trading", img: tplExchange, desc: "Live candlestick charts, order book and buy/sell panel.", price: "$10", badge: "Pro build", tags: ["Live charts", "Order book"] },
  { id: "presale", name: "Token Presale / ICO", img: tplPresale, desc: "Countdown, tokenomics chart and buy-token checkout.", price: "$10", tags: ["Countdown", "Tokenomics"] },
  { id: "nft", name: "NFT Mint Page", img: tplNft, desc: "Mint button, rarity gallery and collection countdown.", price: "$10", tags: ["Mint", "Gallery"] },
  { id: "airdrop", name: "Airdrop & Claim", img: tplAirdrop, desc: "Task checklist, referral tracking and reward claim.", price: "$10", badge: "Fast delivery", tags: ["Tasks", "Referrals"] },
];

const included = [
  "Custom branded design",
  "Fully mobile responsive",
  "Wallet connect integration",
  "Live price / market data",
  "SEO-optimized & fast",
  "Delivered in 24–48 hours",
];

const CryptoSiteOfferSection = () => {
  const [selected, setSelected] = useState<string>(templates[0].id);
  const active = templates.find((t) => t.id === selected) ?? templates[0];
  const [name, setName] = useState("");
  const [project, setProject] = useState("");
  const [email, setEmail] = useState("");
  const [speed, setSpeed] = useState<string>("standard");
  const [sending, setSending] = useState(false);
  const [orderId, setOrderId] = useState<string | null>(null);


  const speedOpt = speeds.find((s) => s.id === speed) ?? speeds[0];

  const eta = useMemo(() => {
    const d = new Date(Date.now() + speedOpt.hours * 3600 * 1000);
    return d.toLocaleString(undefined, {
      weekday: "short",
      day: "numeric",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
    });
  }, [speedOpt]);

  const message = useMemo(() => {
    const lines = [
      `Hi FREECOINSMS, I'd like to order a crypto website ($10).`,
      ``,
      `• Style: ${active.name}`,
      `• Features: ${active.tags.join(", ")}`,
      name.trim() ? `• Name: ${name.trim()}` : null,
      project.trim() ? `• Project / brand: ${project.trim()}` : null,
      email.trim() ? `• Email: ${email.trim()}` : null,
      `• Delivery: ${speedOpt.label} (~${speedOpt.hours} hours)`,
      `• Estimated delivery: ${eta}`,
      ``,
      `Please confirm and send payment details.`,
    ].filter(Boolean);
    return lines.join("\n");
  }, [active, name, project, email, speedOpt, eta]);

  const waHref = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`;

  const sendOrder = async () => {
    if (sending) return;
    setSending(true);

    // Open the WhatsApp tab synchronously so mobile browsers don't block it.
    const waWindow = window.open("about:blank", "_blank", "noopener,noreferrer");

    try {
      const { data, error } = await supabase.functions.invoke("submit-order", {
        body: {
          name,
          email,
          project,
          template: active.name,
          speed: `${speedOpt.label} (~${speedOpt.hours}h)`,
          eta,
          message,
          source: "crypto_site_offer",
        },
      });

      if (error) throw error;

      setOrderId(typeof data?.id === "string" ? data.id : null);
      toast.success(
        data?.delivered
          ? "Order received — it has been delivered to our WhatsApp inbox."
          : "Order received and saved. Press send in WhatsApp to start the chat.",
      );

      const url = typeof data?.whatsappUrl === "string" ? data.whatsappUrl : waHref;
      if (waWindow) waWindow.location.href = url;
      else window.open(url, "_blank", "noopener,noreferrer");
    } catch (e) {
      console.error("submit-order failed:", e);
      toast.error("Could not save the order — opening WhatsApp so you can send it directly.");
      if (waWindow) waWindow.location.href = waHref;
      else window.open(waHref, "_blank", "noopener,noreferrer");
    } finally {
      setSending(false);
    }
  };


  return (
    <section id="crypto-sites" className="py-20 px-4 relative">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/30 text-xs text-primary mb-4">
            <Sparkles className="w-3 h-3" /> Limited-time offer
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-3">
            Any Crypto Website — <span className="text-primary text-glow">Only $10</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Pick a style from the gallery below — support desks, wallets, exchanges, presales, NFT mints and airdrops. Every template is a flat <span className="text-primary font-semibold">$10</span>.
          </p>
        </div>

        {/* Template gallery */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
          {templates.map((t) => {
            const isActive = t.id === selected;
            return (
              <button
                key={t.id}
                onClick={() => setSelected(t.id)}
                className={`text-left rounded-2xl overflow-hidden bg-card border transition-all group ${
                  isActive ? "border-primary box-glow" : "border-border hover:border-primary/40"
                }`}
              >
                <div className="relative">
                  <img
                    src={t.img}
                    alt={`${t.name} crypto website template preview`}
                    loading="lazy"
                    width={768}
                    height={512}
                    className="w-full h-40 object-cover group-hover:scale-[1.03] transition-transform duration-500"
                  />
                  <span className="absolute top-2 right-2 px-2.5 py-1 rounded-full bg-primary text-primary-foreground text-xs font-bold shadow-lg">
                    {t.price}
                  </span>
                  {t.badge && (
                    <span className="absolute top-2 left-2 px-2 py-1 rounded-full bg-background/80 backdrop-blur border border-primary/40 text-[10px] text-primary">
                      {t.badge}
                    </span>
                  )}
                  {isActive && (
                    <span className="absolute bottom-2 left-2 inline-flex items-center gap-1 px-2 py-1 rounded-full bg-primary text-primary-foreground text-[10px] font-semibold">
                      <Check className="w-3 h-3" /> Selected
                    </span>
                  )}
                </div>
                <div className="p-4">
                  <h4 className="text-foreground font-semibold mb-1">{t.name}</h4>
                  <p className="text-muted-foreground text-sm mb-3">{t.desc}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {t.tags.map((tag) => (
                      <span key={tag} className="text-[10px] px-2 py-0.5 rounded-full bg-secondary/60 border border-border text-muted-foreground">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected style + pricing */}
        <div className="max-w-3xl mx-auto p-6 md:p-8 rounded-2xl bg-gradient-to-br from-primary/15 to-transparent border border-primary/40 box-glow-strong text-center">
          <p className="inline-flex items-center gap-1.5 text-xs text-muted-foreground mb-2">
            <Eye className="w-3 h-3 text-primary" /> Selected style:{" "}
            <span className="text-primary font-semibold">{active.name}</span>
          </p>
          <div className="flex items-baseline justify-center gap-2 mb-4">
            <span className="font-display text-6xl md:text-7xl font-bold text-primary">$10</span>
            <span className="text-muted-foreground text-sm">/ complete website</span>
          </div>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-left max-w-md mx-auto mb-6">
            {included.map((item) => (
              <li key={item} className="flex items-center gap-2 text-sm text-foreground">
                <Check className="w-4 h-4 text-primary shrink-0" />
                {item}
              </li>
            ))}
          </ul>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-2xl mx-auto mb-4 text-left">
            <Input placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} />
            <Input placeholder="Project / brand name" value={project} onChange={(e) => setProject(e.target.value)} />
            <Input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2 mb-3">
            {speeds.map((s) => (
              <button
                key={s.id}
                onClick={() => setSpeed(s.id)}
                className={`px-3 py-1.5 rounded-full text-xs border transition-colors ${
                  s.id === speed
                    ? "bg-primary text-primary-foreground border-primary"
                    : "border-border text-muted-foreground hover:border-primary/50"
                }`}
              >
                {s.label} · {s.hours}h
              </button>
            ))}
          </div>
          <p className="inline-flex items-center gap-1.5 text-xs text-muted-foreground mb-4">
            <Clock className="w-3 h-3 text-primary" /> Estimated delivery:{" "}
            <span className="text-primary font-semibold">{eta}</span>
          </p>
          <pre className="text-left text-[11px] text-muted-foreground bg-background/60 border border-border rounded-lg p-3 max-w-2xl mx-auto mb-4 whitespace-pre-wrap font-sans">
{message}
          </pre>
          <button
            onClick={sendOrder}
            disabled={sending}
            className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity box-glow disabled:opacity-60"
          >
            {sending ? <Loader2 className="w-5 h-5 animate-spin" /> : <MessageCircle className="w-5 h-5" />}
            {sending ? "Sending order…" : `Send order on WhatsApp: ${PHONE_DISPLAY}`}
          </button>
          <p className="text-[11px] text-muted-foreground mt-3">
            {orderId
              ? `Order #${orderId.slice(0, 8)} received — we already have your details.`
              : "Your order is saved to our inbox the moment you tap send • Reply usually within minutes • 24/7"}
          </p>

        </div>
      </div>
    </section>
  );
};

export default CryptoSiteOfferSection;
