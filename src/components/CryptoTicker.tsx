import { TrendingUp, TrendingDown } from "lucide-react";

const coins = [
  { symbol: "BTC", name: "Bitcoin", price: "$67,170.71", change: "+2.33%", up: true },
  { symbol: "ETH", name: "Ethereum", price: "$3,454.94", change: "-1.24%", up: false },
  { symbol: "USDT", name: "Tether", price: "$1.00", change: "+0.02%", up: true },
  { symbol: "SOL", name: "Solana", price: "$179.06", change: "+5.68%", up: true },
  { symbol: "BNB", name: "BNB", price: "$589.66", change: "+0.90%", up: true },
  { symbol: "XRP", name: "Ripple", price: "$0.62", change: "-2.45%", up: false },
  { symbol: "ADA", name: "Cardano", price: "$0.45", change: "+1.23%", up: true },
  { symbol: "DOGE", name: "Dogecoin", price: "$0.12", change: "+8.89%", up: true },
];

const TickerItem = ({ coin }: { coin: typeof coins[0] }) => (
  <div className="flex items-center gap-3 px-6 whitespace-nowrap">
    <span className="font-display text-sm font-bold text-primary">{coin.symbol}</span>
    <span className="text-muted-foreground text-sm">{coin.name}</span>
    <span className="text-foreground font-medium text-sm">{coin.price}</span>
    <span className={`flex items-center gap-1 text-sm ${coin.up ? "text-primary" : "text-destructive"}`}>
      {coin.up ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
      {coin.change}
    </span>
  </div>
);

const CryptoTicker = () => {
  return (
    <div className="w-full bg-background border-b border-border overflow-hidden py-3">
      <div className="animate-ticker flex">
        {[...coins, ...coins, ...coins].map((coin, i) => (
          <TickerItem key={i} coin={coin} />
        ))}
      </div>
    </div>
  );
};

export default CryptoTicker;
