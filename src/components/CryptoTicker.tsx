import { TrendingDown, TrendingUp } from "lucide-react";
import CryptoLogo from "@/components/CryptoLogo";
import { formatMarketPrice, useMarketData } from "@/hooks/use-market-data";

const CryptoTicker = () => {
  const { coins } = useMarketData();
  const tickerCoins = coins.slice(0, 12);

  return (
    <div className="w-full overflow-hidden border-b border-border bg-background/80 py-3" aria-label="Top cryptocurrency prices">
      <div className="animate-ticker flex w-max">
        {[...tickerCoins, ...tickerCoins].map((coin, index) => {
          const up = coin.change24h >= 0;
          return (
            <div key={`${coin.id}-${index}`} className="flex items-center gap-2.5 px-5 whitespace-nowrap">
              <CryptoLogo image={coin.image} symbol={coin.symbol} name={coin.name} className="h-6 w-6 text-[8px]" />
              <span className="font-display text-xs font-bold text-foreground">{coin.symbol}</span>
              <span className="text-foreground text-sm font-medium">{formatMarketPrice(coin.price)}</span>
              <span className={`flex items-center gap-1 text-xs ${up ? "text-primary" : "text-destructive"}`}>
                {up ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                {up ? "+" : ""}{coin.change24h.toFixed(2)}%
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default CryptoTicker;
