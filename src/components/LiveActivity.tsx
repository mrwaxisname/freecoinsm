import { useCallback, useEffect, useMemo, useState } from "react";
import { ExternalLink, RotateCcw } from "lucide-react";
import {
  BTC_REFRESH_MS, EMPTY_FILTERS, fetchLatestBlockTxs, fetchUnconfirmed, filterTxs, mergeTxs, txUrl,
  type BtcFilters, type BtcTx,
} from "@/lib/btc-activity";

const fmtTime = (ms: number) => new Date(ms).toLocaleString(undefined, { dateStyle: "medium", timeStyle: "medium" });
const inputCls = "w-full rounded-md border border-border bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50";

const LiveActivity = () => {
  const [txs, setTxs] = useState<BtcTx[]>([]);
  const [error, setError] = useState(false);
  const [updated, setUpdated] = useState<number | null>(null);
  const [filters, setFilters] = useState<BtcFilters>(EMPTY_FILTERS);

  const load = useCallback(async (withBlock: boolean) => {
    try {
      const batches = await Promise.all([fetchUnconfirmed(), ...(withBlock ? [fetchLatestBlockTxs()] : [])]);
      setTxs((prev) => mergeTxs(prev, batches.flat()));
      setUpdated(Date.now());
      setError(false);
    } catch {
      setError(true);
    }
  }, []);

  useEffect(() => {
    load(true);
    let n = 0;
    const id = setInterval(() => load(++n % 6 === 0), BTC_REFRESH_MS);
    return () => clearInterval(id);
  }, [load]);

  const shown = useMemo(() => filterTxs(txs, filters), [txs, filters]);
  const set = (k: keyof BtcFilters) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setFilters((f) => ({ ...f, [k]: e.target.value }));
  const active = JSON.stringify(filters) !== JSON.stringify(EMPTY_FILTERS);

  return (
    <section className="py-24 px-4 relative">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/20 bg-primary/5 text-xs text-primary font-bold mb-6">
            <span className={`w-2.5 h-2.5 rounded-full ${error ? "bg-destructive" : "bg-primary animate-pulse"}`} />
            {error ? "Connection issue — retrying" : "Live Bitcoin network"}
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-foreground mb-4">Live Bitcoin activity</h2>
          <p className="text-muted-foreground text-lg">
            Real public transactions from mempool.space. Tap any entry to verify it on the blockchain.
          </p>
          {updated && <p className="text-xs text-muted-foreground mt-2">Last updated {new Date(updated).toLocaleTimeString()}</p>}
        </div>

        <form
          aria-label="Filter transactions"
          onSubmit={(e) => e.preventDefault()}
          className="max-w-3xl mx-auto mb-6 grid grid-cols-2 md:grid-cols-5 gap-3 p-4 rounded-lg bg-card border border-border"
        >
          <label className="text-xs text-muted-foreground space-y-1">
            <span>Min BTC</span>
            <input type="number" min="0" step="any" inputMode="decimal" value={filters.minBtc} onChange={set("minBtc")} className={inputCls} placeholder="0" />
          </label>
          <label className="text-xs text-muted-foreground space-y-1">
            <span>Max BTC</span>
            <input type="number" min="0" step="any" inputMode="decimal" value={filters.maxBtc} onChange={set("maxBtc")} className={inputCls} placeholder="Any" />
          </label>
          <label className="text-xs text-muted-foreground space-y-1">
            <span>From</span>
            <input type="datetime-local" value={filters.from} onChange={set("from")} className={inputCls} />
          </label>
          <label className="text-xs text-muted-foreground space-y-1">
            <span>To</span>
            <input type="datetime-local" value={filters.to} onChange={set("to")} className={inputCls} />
          </label>
          <label className="text-xs text-muted-foreground space-y-1 col-span-2 md:col-span-1">
            <span>Status</span>
            <select value={filters.status} onChange={set("status")} className={inputCls}>
              <option value="all">All</option>
              <option value="confirmed">Confirmed</option>
              <option value="unconfirmed">Unconfirmed</option>
            </select>
          </label>
          <div className="col-span-2 md:col-span-5 flex items-center justify-between text-xs text-muted-foreground">
            <span>Showing {shown.length} of {txs.length}</span>
            {active && (
              <button type="button" onClick={() => setFilters(EMPTY_FILTERS)} className="inline-flex items-center gap-1 text-primary hover:underline">
                <RotateCcw className="w-3 h-3" /> Clear filters
              </button>
            )}
          </div>
        </form>

        <ul className="space-y-3 max-w-3xl mx-auto" aria-label="Live Bitcoin transactions">
          {txs.length === 0 && !error && <li className="text-center text-muted-foreground text-sm">Loading transactions…</li>}
          {txs.length > 0 && shown.length === 0 && <li className="text-center text-muted-foreground text-sm">No transactions match these filters.</li>}
          {shown.slice(0, 20).map((tx) => (
            <li key={tx.txid}>
              <a
                href={txUrl(tx.txid)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 sm:gap-4 p-4 rounded-lg bg-card border border-border hover:border-primary/40 transition-colors"
              >
                <div className="w-10 h-10 shrink-0 rounded-lg bg-secondary flex items-center justify-center font-display font-black text-primary">₿</div>
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <span className="text-primary font-display font-black text-sm sm:text-base">{tx.btc.toFixed(8)} BTC</span>
                    <span className={`text-[10px] uppercase px-2 py-0.5 rounded-full border ${tx.status === "confirmed" ? "border-primary/40 text-primary" : "border-border text-muted-foreground"}`}>
                      {tx.status === "confirmed" ? `Confirmed${tx.blockHeight ? ` · #${tx.blockHeight}` : ""}` : "Unconfirmed"}
                    </span>
                  </div>
                  <p className="text-muted-foreground text-xs font-mono truncate">{tx.txid}</p>
                  <p className="text-muted-foreground text-xs">
                    {tx.status === "confirmed" ? "Block time" : "First seen"}: {fmtTime(tx.time)} · Fee {tx.feeSats.toLocaleString()} sats
                  </p>
                </div>
                <ExternalLink className="w-4 h-4 text-muted-foreground shrink-0" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
        <p className="text-center text-xs text-muted-foreground mt-8">
          Public network data, not payments to or from this website. Amounts are total transaction outputs.
        </p>
      </div>
    </section>
  );
};

export default LiveActivity;
