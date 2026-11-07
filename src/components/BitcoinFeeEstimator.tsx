import { useCallback, useEffect, useState } from "react";
import { CircleAlert, Clock3, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useMarketData } from "@/hooks/use-market-data";
import {
  estimateBitcoinFeeSats,
  estimateBitcoinFeeUsd,
  formatUsdValue,
  getBitcoinFeeRate,
  type BitcoinFeeRates,
  type BitcoinFeeTier,
} from "@/lib/market-tools";

const FEE_ENDPOINT = "https://mempool.space/api/v1/fees/recommended";
const REFRESH_MS = 30_000;
const COMMON_TX_SIZE_VBYTES = 140;

const tiers: { id: BitcoinFeeTier; label: string; target: string }[] = [
  { id: "fastest", label: "Priority", target: "Next block" },
  { id: "halfHour", label: "Standard", target: "About 3 blocks" },
  { id: "hour", label: "Economy", target: "About 6 blocks" },
];

const isFeeRates = (value: unknown): value is BitcoinFeeRates => {
  if (typeof value !== "object" || value === null) return false;
  const rates = value as Record<string, unknown>;
  return ["fastestFee", "halfHourFee", "hourFee"].every(
    (key) => typeof rates[key] === "number" && Number.isFinite(rates[key]) && rates[key] >= 0,
  );
};

const BitcoinFeeEstimator = () => {
  const { coins } = useMarketData();
  const btc = coins.find((coin) => coin.symbol === "BTC");
  const [rates, setRates] = useState<BitcoinFeeRates | null>(null);
  const [updatedAt, setUpdatedAt] = useState<number | null>(null);
  const [txSize, setTxSize] = useState(String(COMMON_TX_SIZE_VBYTES));
  const [selectedTier, setSelectedTier] = useState<BitcoinFeeTier>("halfHour");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const refresh = useCallback(async () => {
    setLoading(true);
    try {
      const response = await fetch(FEE_ENDPOINT, { headers: { Accept: "application/json" } });
      if (!response.ok) throw new Error("Bitcoin fee data unavailable");
      const payload: unknown = await response.json();
      if (!isFeeRates(payload)) throw new Error("Invalid Bitcoin fee data");
      setRates(payload);
      setUpdatedAt(Date.now());
      setError(false);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refresh();
    const timer = window.setInterval(() => void refresh(), REFRESH_MS);
    return () => window.clearInterval(timer);
  }, [refresh]);

  const parsedSize = Number.parseFloat(txSize);
  const validSize = Number.isFinite(parsedSize) && parsedSize > 0 && parsedSize <= 1_000_000;
  const selectedRate = rates ? getBitcoinFeeRate(rates, selectedTier) : null;
  const estimateSats = selectedRate !== null && validSize
    ? estimateBitcoinFeeSats(selectedRate, parsedSize)
    : null;
  const estimateUsd = estimateSats !== null && btc
    ? estimateBitcoinFeeUsd(estimateSats, btc.price)
    : null;

  return (
    <section className="col-span-full rounded-xl border border-border bg-background/40 p-5" aria-labelledby="btc-fee-title">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="mb-2 flex items-center gap-2">
            <Clock3 className="h-4 w-4 text-primary" aria-hidden="true" />
            <h3 id="btc-fee-title" className="font-display text-sm font-bold uppercase tracking-widest text-foreground">
              Bitcoin network fee estimator
            </h3>
          </div>
          <p className="max-w-2xl text-sm text-muted-foreground">
            Check current mempool fee rates and estimate a transaction cost. Estimates are not a wallet quote.
          </p>
        </div>
        <div className="flex items-center gap-3 text-xs text-muted-foreground">
          <span aria-live="polite">
            {error ? "Live fee data unavailable" : updatedAt ? `Updated ${new Date(updatedAt).toLocaleTimeString()}` : "Loading live fees…"}
          </span>
          <Button variant="ghost" size="icon" onClick={() => void refresh()} disabled={loading} aria-label="Refresh Bitcoin fee rates">
            <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} aria-hidden="true" />
          </Button>
        </div>
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
        <div>
          <label htmlFor="btc-tx-size" className="mb-1.5 block text-xs text-muted-foreground">
            Estimated transaction size (vbytes)
          </label>
          <Input
            id="btc-tx-size"
            type="number"
            min="1"
            max="1000000"
            step="1"
            inputMode="numeric"
            value={txSize}
            onChange={(event) => setTxSize(event.target.value)}
          />
          <p className="mt-2 text-xs text-muted-foreground">
            A common simple transaction is around {COMMON_TX_SIZE_VBYTES} vbytes; actual size depends on wallet inputs.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-2 sm:grid-cols-3" aria-label="Bitcoin fee estimates by priority">
          {tiers.map((tier) => {
            const rate = rates ? getBitcoinFeeRate(rates, tier.id) : null;
            const feeSats = rate !== null && validSize ? estimateBitcoinFeeSats(rate, parsedSize) : null;
            const feeUsd = feeSats !== null && btc ? estimateBitcoinFeeUsd(feeSats, btc.price) : null;
            const selected = selectedTier === tier.id;
            return (
              <button
                key={tier.id}
                type="button"
                onClick={() => setSelectedTier(tier.id)}
                aria-pressed={selected}
                className={`min-w-0 rounded-md border p-3 text-left transition-colors ${selected ? "border-primary bg-primary/5" : "border-border hover:border-primary/40"}`}
              >
                <span className="block font-display text-xs font-bold text-foreground">{tier.label}</span>
                <span className="mt-1 block text-[11px] text-muted-foreground">{tier.target}</span>
                <span className="mt-3 block font-mono text-sm text-primary">
                  {rate !== null ? `${rate} sat/vB` : "—"}
                </span>
                <span className="mt-1 block text-xs text-foreground">
                  {feeSats !== null ? `${feeSats.toLocaleString()} sats` : "Estimate unavailable"}
                </span>
                <span className="block text-xs text-muted-foreground">
                  {feeUsd !== null ? `≈ ${formatUsdValue(feeUsd)}` : "USD estimate unavailable"}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {error && (
        <p role="status" className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
          <CircleAlert className="h-4 w-4 shrink-0 text-destructive" aria-hidden="true" />
          Could not reach mempool.space. Refresh to try again; no sample rates are shown.
        </p>
      )}
      <p className="mt-4 border-t border-border pt-3 text-xs text-muted-foreground">
        Rates are public Bitcoin network estimates from mempool.space, refreshed every 30 seconds. USD values use the shared market snapshot; your wallet may calculate a different fee.
      </p>
    </section>
  );
};

export default BitcoinFeeEstimator;