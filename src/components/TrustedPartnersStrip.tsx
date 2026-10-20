import CryptoLogo from "@/components/CryptoLogo";
import { useMarketData } from "@/hooks/use-market-data";

const TrustedPartnersStrip = () => {
  const { coins } = useMarketData();
  const featuredCoins = coins.slice(0, 10);

  return (
    <section aria-label="Featured cryptocurrencies" className="w-full border-y border-border/70 py-7 px-4">
      <div className="mx-auto max-w-6xl">
        <p className="mb-5 text-center font-display text-xs uppercase text-muted-foreground">
          Explore the crypto market
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-5" aria-label="Cryptocurrency logos">
          {featuredCoins.map((coin) => (
            <div key={coin.id} className="flex min-w-[6rem] items-center gap-2.5">
              <CryptoLogo image={coin.image} symbol={coin.symbol} name={coin.name} className="h-8 w-8 text-[8px]" />
              <span className="font-display text-xs font-semibold text-foreground">{coin.symbol}</span>
            </div>
          ))}
        </div>
        <p className="mt-5 text-center text-xs text-muted-foreground">
          Asset logos identify cryptocurrencies only; they do not indicate sponsorship or partnership.
        </p>
      </div>
    </section>
  );
};

export default TrustedPartnersStrip;