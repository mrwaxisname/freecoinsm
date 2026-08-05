import { useState } from "react";
import { MessageCircle, Check, Sparkles, Eye } from "lucide-react";
import tplWallet from "@/assets/tpl-wallet.jpg";
import tplExchange from "@/assets/tpl-exchange.jpg";
import tplPresale from "@/assets/tpl-presale.jpg";
import tplNft from "@/assets/tpl-nft.jpg";
import tplAirdrop from "@/assets/tpl-airdrop.jpg";
import tplSupport from "@/assets/tpl-support.jpg";

const PHONE_DISPLAY = "+1 (650) 560-4192";
const waLink = (style: string) =>
  `https://wa.me/16505604192?text=${encodeURIComponent(`Hi, I want the "${style}" crypto website template for $10.`)}`;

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
          <a
            href={waLink(active.name)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity box-glow"
          >
            <MessageCircle className="w-5 h-5" />
            WhatsApp us: {PHONE_DISPLAY}
          </a>
          <p className="text-[11px] text-muted-foreground mt-3">Reply usually within minutes • 24/7</p>
        </div>
      </div>
    </section>
  );
};

export default CryptoSiteOfferSection;
