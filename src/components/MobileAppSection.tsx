import { Smartphone, Apple, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

const MobileAppSection = () => {
  return (
    <section className="py-20 px-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent pointer-events-none" />
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="space-y-6">
            <span className="text-xs font-display tracking-[0.3em] uppercase text-primary">
              Trade Anywhere
            </span>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground">
              Your Portfolio in <span className="text-primary text-glow">Your Pocket</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Access real-time markets, execute trades instantly, and manage your portfolio on the go. 
              Available on iOS and Android with biometric security and push notifications.
            </p>

            <div className="grid grid-cols-2 gap-4 py-4">
              {[
                { label: "4.8★ Rating", sub: "App Store" },
                { label: "1M+ Downloads", sub: "Worldwide" },
                { label: "Face ID", sub: "Biometric Auth" },
                { label: "Real-time", sub: "Push Alerts" },
              ].map((stat) => (
                <div key={stat.label} className="space-y-1">
                  <p className="text-foreground font-semibold text-sm">{stat.label}</p>
                  <p className="text-muted-foreground text-xs">{stat.sub}</p>
                </div>
              ))}
            </div>

            {/* Store Badges */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <Button
                size="lg"
                className="bg-foreground text-background hover:bg-foreground/90 gap-3 h-14 px-6 rounded-xl"
              >
                <Apple className="w-6 h-6" />
                <div className="text-left">
                  <div className="text-[10px] leading-tight opacity-80">Download on the</div>
                  <div className="text-sm font-semibold leading-tight">App Store</div>
                </div>
              </Button>
              <Button
                size="lg"
                className="bg-foreground text-background hover:bg-foreground/90 gap-3 h-14 px-6 rounded-xl"
              >
                <Play className="w-6 h-6 fill-current" />
                <div className="text-left">
                  <div className="text-[10px] leading-tight opacity-80">Get it on</div>
                  <div className="text-sm font-semibold leading-tight">Google Play</div>
                </div>
              </Button>
            </div>
          </div>

          {/* Phone Mockup */}
          <div className="flex justify-center">
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="relative"
            >
              <div className="w-[260px] h-[520px] rounded-[3rem] border-2 border-border bg-card shadow-2xl overflow-hidden relative">
                {/* Notch */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-28 h-6 bg-background rounded-b-2xl z-10" />
                {/* Screen Content */}
                <div className="pt-10 px-4 pb-4 h-full flex flex-col">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-display text-primary font-bold">NexCrypto</span>
                    <Smartphone className="w-3 h-3 text-muted-foreground" />
                  </div>
                  <div className="space-y-1 mb-4">
                    <p className="text-[10px] text-muted-foreground">Total Balance</p>
                    <p className="text-xl font-display font-bold text-foreground">$48,392.51</p>
                    <p className="text-[10px] text-primary">+5.23% today</p>
                  </div>
                  {/* Mini chart bars */}
                  <div className="flex items-end gap-1 h-16 mb-4">
                    {[40, 55, 35, 65, 50, 70, 60, 80, 55, 75, 90, 70].map((h, i) => (
                      <div
                        key={i}
                        className="flex-1 rounded-t bg-primary/30"
                        style={{ height: `${h}%` }}
                      />
                    ))}
                  </div>
                  {/* Coin rows */}
                  <div className="space-y-2 flex-1">
                    {[
                      { name: "BTC", price: "$67,240", change: "+2.4%" },
                      { name: "ETH", price: "$3,520", change: "+1.8%" },
                      { name: "SOL", price: "$142.30", change: "+6.1%" },
                      { name: "ADA", price: "$0.62", change: "-0.3%" },
                    ].map((coin) => (
                      <div key={coin.name} className="flex items-center justify-between py-2 border-b border-border/50">
                        <div className="flex items-center gap-2">
                          <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center">
                            <span className="text-[8px] font-display text-primary font-bold">
                              {coin.name.charAt(0)}
                            </span>
                          </div>
                          <span className="text-xs font-medium text-foreground">{coin.name}</span>
                        </div>
                        <div className="text-right">
                          <p className="text-xs text-foreground">{coin.price}</p>
                          <p className={`text-[9px] ${coin.change.startsWith("+") ? "text-primary" : "text-destructive"}`}>
                            {coin.change}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                  {/* Bottom nav */}
                  <div className="flex justify-around pt-3 border-t border-border/50">
                    {["Home", "Trade", "Wallet", "More"].map((t) => (
                      <span key={t} className="text-[8px] text-muted-foreground">{t}</span>
                    ))}
                  </div>
                </div>
              </div>
              {/* Glow effect behind phone */}
              <div className="absolute -inset-8 bg-primary/10 rounded-full blur-3xl -z-10" />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MobileAppSection;
