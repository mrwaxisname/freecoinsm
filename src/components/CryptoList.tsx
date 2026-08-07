import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { TrendingUp, TrendingDown, Flame } from "lucide-react";

const LOGIN_URL = "https://freecoinsms.name.ng/login";

const initialCryptos = [
  { symbol: "BTC", name: "BITCOIN", price: 67234.56, letter: "₿", color: "from-amber-500/20 to-amber-600/5" },
  { symbol: "ETH", name: "ETHEREUM", price: 3456.78, letter: "Ξ", color: "from-indigo-500/20 to-indigo-600/5" },
  { symbol: "USDT", name: "TETHER", price: 1.0, letter: "₮", color: "from-emerald-500/20 to-emerald-600/5" },
  { symbol: "SOL", name: "SOLANA", price: 178.9, letter: "S", color: "from-purple-500/20 to-purple-600/5" },
  { symbol: "BNB", name: "BNB", price: 589.12, letter: "B", color: "from-yellow-500/20 to-yellow-600/5" },
  { symbol: "XRP", name: "RIPPLE", price: 0.62, letter: "X", color: "from-blue-500/20 to-blue-600/5" },
  { symbol: "DOGE", name: "DOGECOIN", price: 0.12, letter: "D", color: "from-amber-400/20 to-amber-500/5" },
  { symbol: "ADA", name: "CARDANO", price: 0.45, letter: "A", color: "from-sky-500/20 to-sky-600/5" },
];

const CryptoList = () => {
  const [cryptos, setCryptos] = useState(
    initialCryptos.map((c) => ({ ...c, change: 0, prevPrice: c.price, flash: false }))
  );

  // Simulate live price changes
  useEffect(() => {
    const interval = setInterval(() => {
      setCryptos((prev) =>
        prev.map((c) => {
          const volatility = c.symbol === "USDT" ? 0.001 : c.symbol === "BTC" ? 0.003 : 0.008;
          const delta = (Math.random() - 0.48) * volatility; // slight upward bias
          const newPrice = c.price * (1 + delta);
          const change = ((newPrice - c.prevPrice) / c.prevPrice) * 100;
          return {
            ...c,
            prevPrice: c.price,
            price: newPrice,
            change,
            flash: true,
          };
        })
      );
      // Reset flash after animation
      setTimeout(() => {
        setCryptos((prev) => prev.map((c) => ({ ...c, flash: false })));
      }, 600);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  const formatPrice = (price: number, symbol: string) => {
    if (symbol === "USDT") return `$${price.toFixed(4)}`;
    if (price < 1) return `$${price.toFixed(4)}`;
    if (price < 100) return `$${price.toFixed(2)}`;
    return `$${price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  };

  return (
    <section className="py-20 px-4">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full gradient-border bg-secondary/30 text-xs text-primary mb-4">
            <Flame className="w-3 h-3" />
            Live Prices
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-2">Popular Cryptocurrencies</h2>
          <p className="text-muted-foreground">Every Coin Available. Real-time prices updating every few seconds.</p>
        </div>

        <div className="space-y-3 mb-8">
          <AnimatePresence>
            {cryptos.map((c) => (
              <motion.div
                key={c.symbol}
                layout
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className={`flex items-center justify-between p-4 rounded-xl bg-card border transition-all duration-300 ${
                  c.flash
                    ? c.change >= 0
                      ? "border-primary/40 shadow-[0_0_15px_hsl(152_100%_50%/0.1)]"
                      : "border-destructive/40 shadow-[0_0_15px_hsl(0_84%_60%/0.1)]"
                    : "border-border hover:border-primary/30"
                }`}
              >
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${c.color} flex items-center justify-center font-display font-bold text-foreground text-sm border border-border`}>
                    {c.letter}
                  </div>
                  <div>
                    <span className="text-foreground font-semibold text-sm">{c.name}</span>
                    <span className="text-muted-foreground text-xs ml-2">{c.symbol}</span>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className={`text-foreground font-medium text-sm font-display transition-colors duration-300 ${
                    c.flash ? (c.change >= 0 ? "text-primary" : "text-destructive") : ""
                  }`}>
                    {formatPrice(c.price, c.symbol)}
                  </span>
                  <span className={`flex items-center gap-1 text-sm min-w-[70px] justify-end ${c.change >= 0 ? "text-primary" : "text-destructive"}`}>
                    {c.change >= 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                    {c.change >= 0 ? "+" : ""}{c.change.toFixed(2)}%
                  </span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <div className="text-center">
          <a href={LOGIN_URL} className="inline-block bg-primary text-primary-foreground px-8 py-3 rounded-lg font-semibold box-glow hover:opacity-90 transition-opacity">
            Flash Now
          </a>
        </div>
      </div>
    </section>
  );
};

export default CryptoList;
