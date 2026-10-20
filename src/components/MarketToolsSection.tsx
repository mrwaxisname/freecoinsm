import { useEffect, useMemo, useState } from "react";
import { ArrowLeftRight, BookmarkPlus, Star, Trash2 } from "lucide-react";
import CryptoLogo from "@/components/CryptoLogo";
import MarketDataStatus from "@/components/MarketDataStatus";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { convertAssetAmount, MARKET_WATCHLIST_KEY, parseWatchlist, toggleWatchlistItem } from "@/lib/market-tools";
import { useMarketData } from "@/hooks/use-market-data";

const formatAmount = (amount: number) => amount.toLocaleString(undefined, { maximumFractionDigits: 8 });

const MarketToolsSection = () => {
  const { coins, source, updatedAt, isRefreshing } = useMarketData();
  const [amount, setAmount] = useState("1");
  const [fromId, setFromId] = useState("bitcoin");
  const [toId, setToId] = useState("ethereum");
  const [watchlistChoice, setWatchlistChoice] = useState("bitcoin");
  const [watchlist, setWatchlist] = useState<string[]>(() =>
    parseWatchlist(typeof window === "undefined" ? null : window.localStorage.getItem(MARKET_WATCHLIST_KEY)),
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(MARKET_WATCHLIST_KEY, JSON.stringify(watchlist));
    } catch {
      // The tools remain usable for this visit when browser storage is unavailable.
    }
  }, [watchlist]);

  const fromCoin = coins.find((coin) => coin.id === fromId) ?? coins[0];
  const toCoin = coins.find((coin) => coin.id === toId) ?? coins[1] ?? coins[0];
  const converted = fromCoin && toCoin
    ? convertAssetAmount(Number(amount), fromCoin.price, toCoin.price)
    : null;
  const listedCoins = useMemo(() => coins.filter((coin) => watchlist.includes(coin.id)), [coins, watchlist]);
  const choiceIsSaved = watchlist.includes(watchlistChoice);

  const swapAssets = () => {
    setFromId(toCoin?.id ?? fromId);
    setToId(fromCoin?.id ?? toId);
  };

  return (
    <section aria-labelledby="market-tools-heading" className="w-full px-4 py-16">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex flex-col items-center gap-3 text-center">
          <p className="font-display text-xs uppercase text-primary">Personal market tools</p>
          <h2 id="market-tools-heading" className="font-display text-3xl font-bold text-foreground md:text-4xl">
            Convert & <span className="text-primary">watch</span>
          </h2>
          <p className="max-w-xl text-sm text-muted-foreground">
            Compare assets at the latest displayed market prices. No trades or transfers are made here.
          </p>
          <MarketDataStatus source={source} updatedAt={updatedAt} isRefreshing={isRefreshing} />
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <article aria-labelledby="converter-heading" className="min-w-0 border border-border bg-card/50 p-5 sm:p-6">
            <div className="mb-5 flex items-center gap-3">
              <ArrowLeftRight className="h-5 w-5 text-primary" aria-hidden="true" />
              <h3 id="converter-heading" className="font-display text-lg font-semibold text-foreground">Crypto converter</h3>
            </div>

            <div className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] sm:items-end">
              <div className="min-w-0 space-y-2">
                <label htmlFor="convert-amount" className="text-xs text-muted-foreground">Amount</label>
                <Input
                  id="convert-amount"
                  type="number"
                  inputMode="decimal"
                  min="0"
                  step="any"
                  value={amount}
                  onChange={(event) => setAmount(event.target.value)}
                  aria-label="Amount to convert"
                />
                <Select value={fromId} onValueChange={setFromId}>
                  <SelectTrigger aria-label="Convert from cryptocurrency"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {coins.map((coin) => <SelectItem key={coin.id} value={coin.id}>{coin.symbol} · {coin.name}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>

              <Button type="button" variant="outline" size="icon" onClick={swapAssets} aria-label="Swap conversion assets" title="Swap assets" className="justify-self-center">
                <ArrowLeftRight className="h-4 w-4" />
              </Button>

              <div className="min-w-0 space-y-2">
                <span className="block text-xs text-muted-foreground">Convert to</span>
                <div className="flex h-10 min-w-0 items-center gap-2 border border-border bg-background px-3">
                  {toCoin && <CryptoLogo image={toCoin.image} symbol={toCoin.symbol} name={toCoin.name} className="h-6 w-6 text-[7px]" />}
                  <span className="truncate text-sm font-medium text-foreground">{toCoin?.symbol ?? "—"}</span>
                </div>
                <Select value={toId} onValueChange={setToId}>
                  <SelectTrigger aria-label="Convert to cryptocurrency"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {coins.map((coin) => <SelectItem key={coin.id} value={coin.id}>{coin.symbol} · {coin.name}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="mt-5 border-t border-border pt-4" aria-live="polite">
              <p className="text-xs text-muted-foreground">Estimated value</p>
              <p className="mt-1 break-words font-display text-2xl font-bold text-foreground">
                {converted === null || !Number.isFinite(converted)
                  ? "Enter a valid amount"
                  : `${formatAmount(converted)} ${toCoin?.symbol ?? ""}`}
              </p>
            </div>
          </article>

          <article aria-labelledby="watchlist-heading" className="min-w-0 border border-border bg-card/50 p-5 sm:p-6">
            <div className="mb-5 flex items-center gap-3">
              <Star className="h-5 w-5 text-primary" aria-hidden="true" />
              <h3 id="watchlist-heading" className="font-display text-lg font-semibold text-foreground">My watchlist</h3>
            </div>

            <div className="flex flex-col gap-2 sm:flex-row">
              <Select value={watchlistChoice} onValueChange={setWatchlistChoice}>
                <SelectTrigger aria-label="Choose cryptocurrency for watchlist" className="min-w-0 flex-1"><SelectValue /></SelectTrigger>
                <SelectContent>
                  {coins.map((coin) => <SelectItem key={coin.id} value={coin.id}>{coin.symbol} · {coin.name}</SelectItem>)}
                </SelectContent>
              </Select>
              <Button type="button" onClick={() => setWatchlist((items) => toggleWatchlistItem(items, watchlistChoice))} disabled={choiceIsSaved || coins.length === 0}>
                <BookmarkPlus aria-hidden="true" /> Add asset
              </Button>
            </div>

            <ul className="mt-4 divide-y divide-border" aria-label="Saved cryptocurrencies">
              {listedCoins.map((coin) => (
                <li key={coin.id} className="flex min-w-0 items-center justify-between gap-3 py-3">
                  <div className="flex min-w-0 items-center gap-3">
                    <CryptoLogo image={coin.image} symbol={coin.symbol} name={coin.name} className="h-8 w-8 text-[8px]" />
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-foreground">{coin.name} <span className="text-muted-foreground">{coin.symbol}</span></p>
                      <p className="font-mono text-xs text-muted-foreground">${coin.price.toLocaleString(undefined, { maximumFractionDigits: 8 })}</p>
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    <span className={coin.change24h >= 0 ? "text-xs text-primary" : "text-xs text-destructive"}>
                      {coin.change24h >= 0 ? "+" : ""}{coin.change24h.toFixed(2)}%
                    </span>
                    <Button type="button" variant="ghost" size="icon" onClick={() => setWatchlist((items) => toggleWatchlistItem(items, coin.id))} aria-label={`Remove ${coin.name} from watchlist`} title={`Remove ${coin.name}`}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </li>
              ))}
              {listedCoins.length === 0 && (
                <li className="py-6 text-center text-sm text-muted-foreground">Your saved assets will appear here.</li>
              )}
            </ul>
            <p className="mt-3 text-xs text-muted-foreground">Watchlist is saved in this browser on this device.</p>
          </article>
        </div>
      </div>
    </section>
  );
};

export default MarketToolsSection;