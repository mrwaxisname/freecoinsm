import { useState, useEffect } from "react";
import { TrendingUp, TrendingDown } from "lucide-react";

const initialCoins = [
  { symbol: "BTC", name: "Bitcoin", price: 67170.71, up: true },
  { symbol: "ETH", name: "Ethereum", price: 3454.94, up: false },
  { symbol: "USDT", name: "Tether", price: 1.0, up: true },
  { symbol: "SOL", name: "Solana", price: 179.06, up: true },
  { symbol: "BNB", name: "BNB", price: 589.66, up: true },
  { symbol: "XRP", name: "Ripple", price: 0.62, up: false },
  { symbol: "ADA", name: "Cardano", price: 0.45, up: true },
  { symbol: "DOGE", name: "Dogecoin", price: 0.12, up: true },
];

const CryptoTicker = () => {
  const [coins, setCoins] = useState(
    initialCoins.map((c) => ({ ...c, change: (Math.random() * 8 - 2).toFixed(2) }))
  );

  useEffect(() => {
    const interval = setInterval(() => {
      setCoins((prev) =>
        prev.map((c) => {
          const delta = (Math.random() - 0.45) * (c.symbol === "USDT" ? 0.001 : 0.006);
          const newPrice = c.price * (1 + delta);
          const change = ((newPrice - initialCoins.find((ic) => ic.symbol === c.symbol)!.price) / initialCoins.find((ic) => ic.symbol === c.symbol)!.price * 100).toFixed(2);
          return { ...c, price: newPrice, change, up: parseFloat(change) >= 0 };
        })
      );
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const formatPrice = (price: number) => {
    if (price < 1) return `$${price.toFixed(4)}`;
    if (price < 100) return `$${price.toFixed(2)}`;
    return `$${price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  };

  return (
    <div className="w-full bg-background/80 border-b border-border overflow-hidden py-3">
      <div className="animate-ticker flex">
        {[...coins, ...coins, ...coins].map((coin, i) => (
          <div key={i} className="flex items-center gap-3 px-6 whitespace-nowrap">
            <span className="font-display text-sm font-bold text-primary">{coin.symbol}</span>
            <span className="text-muted-foreground text-sm">{coin.name}</span>
            <span className="text-foreground font-medium text-sm">{formatPrice(coin.price)}</span>
            <span className={`flex items-center gap-1 text-sm ${coin.up ? "text-primary" : "text-destructive"}`}>
              {coin.up ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
              {coin.up ? "+" : ""}{coin.change}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CryptoTicker;
