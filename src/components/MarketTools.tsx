import { useEffect, useMemo, useState } from "react";
import { ArrowLeftRight, Plus, Star, Trash2 } from "lucide-react";
import CryptoLogo from "@/components/CryptoLogo";
import MarketDataStatus from "@/components/MarketDataStatus";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  addToWatchlist,
  convertCryptoToUsd,
  convertUsdToCrypto,
  formatUsdValue,
  readWatchlist,
  saveWatchlist,
  type WatchlistItem,
} from "@/lib/market-tools";
import { useMarketData } from "@/hooks/use-market-data";
import BitcoinFeeEstimator from "@/components/BitcoinFeeEstimator";

const MarketTools = () => {
  const { coins, source, updatedAt, isRefreshing } = useMarketData();
  const options = useMemo(() => coins.slice(0, 20), [coins]);

  const [convertSymbol, setConvertSymbol] = useState("BTC");
  const [cryptoAmount, setCryptoAmount] = useState("0.5");
  const [usdAmount, setUsdAmount] = useState("100");

  const [watchlist, setWatchlist] = useState<WatchlistItem[]>(() => readWatchlist());
  const [watchSymbol, setWatchSymbol] = useState("ETH");

  useEffect(() => {
    if (coins.length && !coins.some((coin) => coin.symbol === convertSymbol)) {
      setConvertSymbol(coins[0].symbol);
    }
  }, [coins, convertSymbol]);

  const selected = coins.find((coin) => coin.symbol === convertSymbol) ?? coins[0];
  const parsedCrypto = Number.parseFloat(cryptoAmount);
  const cryptoToUsd =
    selected && Number.isFinite(parsedCrypto)
      ? convertCryptoToUsd(parsedCrypto, selected.price)
      : null;

  const usdSelected = coins.find((coin) => coin.symbol === convertSymbol) ?? coins[0];
  const parsedUsd = Number.parseFloat(usdAmount);
  const usdToCoin =
    usdSelected && Number.isFinite(parsedUsd)
      ? convertUsdToCrypto(parsedUsd, usdSelected.price)
      : null;

  const toggleWatch = () => {
    const coin = coins.find((item) => item.symbol === watchSymbol);
    if (!coin) return;
    const next = addToWatchlist(watchlist, {
      id: coin.id,
      symbol: coin.symbol,
      name: coin.name,
      image: coin.image,
    });
    setWatchlist(next);
  };

  const removeWatched = (id: string) => {
    setWatchlist(saveWatchlist(watchlist.filter((item) => item.id !== id)));
  };

  return (
    <section className="px-4">
      <div className="mx-auto max-w-6xl rounded-2xl border border-border bg-card/60 p-6 md:p-8">
        <div className="mb-6 flex flex-col items-center gap-2 text-center">
          <h2 className="font-display text-2xl font-bold text-foreground md:text-3xl">
            Market <span className="text-primary text-glow">Tools</span>
          </h2>
          <p className="max-w-xl text-sm text-muted-foreground">
            Convert amounts at the shared live price snapshot and keep a personal watchlist —
            everything is stored on this device only, and nothing is bought or sold here.
          </p>
          <MarketDataStatus source={source} updatedAt={updatedAt} isRefreshing={isRefreshing} />
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {/* Converter */}
          <div className="rounded-xl border border-border bg-background/40 p-5">
            <div className="mb-4 flex items-center gap-2">
              <ArrowLeftRight className="h-4 w-4 text-primary" />
              <h3 className="font-display text-sm font-bold uppercase tracking-widest text-foreground">
                Crypto ⇄ USD converter
              </h3>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-[1fr_auto] items-end gap-3">
                <div className="space-y-1.5">
                  <span className="text-xs text-muted-foreground">Amount of coin</span>
                  <Input
                    inputMode="decimal"
                    value={cryptoAmount}
                    onChange={(event) => setCryptoAmount(event.target.value)}
                    placeholder="0.5"
                    aria-label="Crypto amount to convert"
                  />
                </div>
                <Select value={convertSymbol} onValueChange={setConvertSymbol}>
                  <SelectTrigger className="w-28" aria-label="Crypto to convert">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {options.map((coin) => (
                      <SelectItem key={coin.id} value={coin.symbol}>
                        {coin.symbol}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <p className="font-mono text-lg font-semibold text-primary">
                {cryptoToUsd !== null ? formatUsdValue(cryptoToUsd) : "Enter an amount"}
                {selected && Number.isFinite(parsedCrypto) && (
                  <span className="ml-2 text-xs text-muted-foreground">
                    @ {formatUsdValue(selected.price)} per {selected.symbol}
                  </span>
                )}
              </p>

              <div className="border-t border-border pt-4">
                <div className="grid grid-cols-[1fr_auto] items-end gap-3">
                  <div className="space-y-1.5">
                    <span className="text-xs text-muted-foreground">USD amount</span>
                    <Input
                      inputMode="decimal"
                      value={usdAmount}
                      onChange={(event) => setUsdAmount(event.target.value)}
                      placeholder="100"
                      aria-label="US dollar amount to convert"
                    />
                  </div>
                  <span className="pb-2.5 font-display text-sm text-muted-foreground">USD</span>
                </div>
                <p className="mt-2 font-mono text-sm text-foreground">
                  {usdToCoin !== null
                    ? `${usdToCoin.toLocaleString(undefined, { maximumFractionDigits: 8 })} ${convertSymbol}`
                    : "Enter a dollar amount"}
                </p>
              </div>
            </div>
          </div>

          {/* Watchlist */}
          <div className="rounded-xl border border-border bg-background/40 p-5">
            <div className="mb-4 flex items-center gap-2">
              <Star className="h-4 w-4 text-primary" />
              <h3 className="font-display text-sm font-bold uppercase tracking-widest text-foreground">
                Watchlist
              </h3>
              <span className="ml-auto text-[10px] uppercase tracking-wider text-muted-foreground">
                saved on this device
              </span>
            </div>

            <div className="mb-4 flex gap-2">
              <Select value={watchSymbol} onValueChange={setWatchSymbol}>
                <SelectTrigger aria-label="Crypto to watch">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {options.map((coin) => (
                    <SelectItem key={coin.id} value={coin.symbol}>
                      {coin.symbol} · {coin.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Button onClick={toggleWatch} size="sm" className="shrink-0 gap-1.5">
                <Plus className="h-4 w-4" /> Add
              </Button>
            </div>

            {watchlist.length === 0 ? (
              <p className="text-sm text-muted-foreground">
                No coins saved yet — add one to follow its price here.
              </p>
            ) : (
              <ul className="space-y-2">
                {watchlist.map((item) => {
                  const live = coins.find((coin) => coin.id === item.id);
                  const up = (live?.change24h ?? 0) >= 0;
                  return (
                    <li
                      key={item.id}
                      className="flex items-center gap-3 rounded-lg border border-border bg-secondary/30 px-3 py-2"
                    >
                      <CryptoLogo
                        image={item.image}
                        symbol={item.symbol}
                        name={item.name}
                        className="h-7 w-7 text-[8px]"
                      />
                      <span className="font-display text-sm font-bold text-foreground">
                        {item.symbol}
                      </span>
                      <span className="ml-auto font-mono text-sm text-foreground">
                        {live ? formatUsdValue(live.price) : "—"}
                      </span>
                      <span
                        className={`w-16 text-right font-mono text-xs ${
                          up ? "text-primary" : "text-destructive"
                        }`}
                      >
                        {live ? `${up ? "+" : ""}${live.change24h.toFixed(2)}%` : "—"}
                      </span>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-7 w-7 shrink-0 text-muted-foreground hover:text-destructive"
                        onClick={() => removeWatched(item.id)}
                        aria-label={`Remove ${item.symbol} from watchlist`}
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </Button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </div>
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          <BitcoinFeeEstimator />
        </div>
      </div>
    </section>
  );
};

export default MarketTools;
