import { useMemo, useState } from "react";
import { ArrowUpDown, Flame, Search, TrendingDown, TrendingUp } from "lucide-react";
import CryptoLogo from "@/components/CryptoLogo";
import MarketDataStatus from "@/components/MarketDataStatus";
import { formatCompactUsd, formatMarketPrice, useMarketData } from "@/hooks/use-market-data";

const LOGIN_URL = "https://freecoinsms.name.ng/login";
type SortKey = "rank" | "price" | "change24h" | "marketCap" | "volume24h";

const CryptoList = () => {
  const { coins, source, updatedAt, isRefreshing } = useMarketData();
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<SortKey>("rank");
  const [descending, setDescending] = useState(false);

  const visibleCoins = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return coins
      .filter((coin) => !normalized || coin.name.toLowerCase().includes(normalized) || coin.symbol.toLowerCase().includes(normalized))
      .sort((a, b) => {
        const difference = a[sort] - b[sort];
        return descending ? -difference : difference;
      });
  }, [coins, descending, query, sort]);

  const selectSort = (key: SortKey) => {
    if (sort === key) setDescending((value) => !value);
    else {
      setSort(key);
      setDescending(key !== "rank");
    }
  };

  return (
    <section className="px-4 py-20">
      <div className="container mx-auto max-w-6xl">
        <div className="mb-8 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-secondary/30 px-3 py-1 text-xs text-primary gradient-border">
            <Flame className="h-3 w-3" /> Top 20 Markets
          </div>
          <h2 className="mb-2 text-3xl font-bold text-foreground md:text-4xl">Popular Cryptocurrencies</h2>
          <p className="text-muted-foreground">Compare current prices, daily movement, market capitalization, and volume.</p>
          <div className="mt-3"><MarketDataStatus source={source} updatedAt={updatedAt} isRefreshing={isRefreshing} /></div>
        </div>

        <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <label className="relative block max-w-sm flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <span className="sr-only">Search cryptocurrency</span>
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search coin or symbol"
              className="h-10 w-full rounded-lg border border-border bg-card pl-9 pr-3 text-sm text-foreground outline-none transition focus:border-primary"
            />
          </label>
          <span className="text-xs text-muted-foreground">{visibleCoins.length} assets shown</span>
        </div>

        <div className="overflow-hidden rounded-lg border border-border bg-card">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left">
              <thead className="border-b border-border bg-secondary/40 text-[11px] uppercase text-muted-foreground">
                <tr>
                  <th className="px-4 py-3"><button onClick={() => selectSort("rank")} className="inline-flex items-center gap-1"># <ArrowUpDown className="h-3 w-3" /></button></th>
                  <th className="px-4 py-3">Asset</th>
                  <th className="px-4 py-3 text-right"><button onClick={() => selectSort("price")} className="inline-flex items-center gap-1">Price <ArrowUpDown className="h-3 w-3" /></button></th>
                  <th className="px-4 py-3 text-right"><button onClick={() => selectSort("change24h")} className="inline-flex items-center gap-1">24h <ArrowUpDown className="h-3 w-3" /></button></th>
                  <th className="px-4 py-3 text-right"><button onClick={() => selectSort("marketCap")} className="inline-flex items-center gap-1">Market cap <ArrowUpDown className="h-3 w-3" /></button></th>
                  <th className="px-4 py-3 text-right"><button onClick={() => selectSort("volume24h")} className="inline-flex items-center gap-1">Volume <ArrowUpDown className="h-3 w-3" /></button></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {visibleCoins.map((coin) => {
                  const up = coin.change24h >= 0;
                  return (
                    <tr key={coin.id} className="transition-colors hover:bg-secondary/30">
                      <td className="px-4 py-3 text-xs text-muted-foreground">{coin.rank}</td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <CryptoLogo image={coin.image} symbol={coin.symbol} name={coin.name} className="h-9 w-9 text-[8px]" />
                          <div><p className="text-sm font-semibold text-foreground">{coin.name}</p><p className="text-xs text-muted-foreground">{coin.symbol}</p></div>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-right font-display text-sm text-foreground">{formatMarketPrice(coin.price)}</td>
                      <td className={`px-4 py-3 text-right text-sm ${up ? "text-primary" : "text-destructive"}`}>
                        <span className="inline-flex items-center gap-1">{up ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}{up ? "+" : ""}{coin.change24h.toFixed(2)}%</span>
                      </td>
                      <td className="px-4 py-3 text-right text-sm text-foreground">{formatCompactUsd(coin.marketCap)}</td>
                      <td className="px-4 py-3 text-right text-sm text-muted-foreground">{formatCompactUsd(coin.volume24h)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-8 text-center">
          <a href={LOGIN_URL} className="inline-block rounded-lg bg-primary px-8 py-3 font-semibold text-primary-foreground transition-opacity hover:opacity-90 box-glow">Flash Now</a>
        </div>
      </div>
    </section>
  );
};

export default CryptoList;
