import { RefreshCw } from "lucide-react";
import type { MarketSource } from "@/hooks/use-market-data";

type MarketDataStatusProps = {
  source: MarketSource;
  updatedAt: number;
  isRefreshing?: boolean;
};

const MarketDataStatus = ({ source, updatedAt, isRefreshing = false }: MarketDataStatusProps) => {
  const label = source === "live" ? "Live market data" : source === "cached" ? "Cached market data" : "Educational fallback";
  const time = updatedAt
    ? new Date(updatedAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    : "awaiting feed";

  return (
    <div className="inline-flex items-center gap-2 text-[11px] text-muted-foreground" role="status">
      <span className={`h-2 w-2 rounded-full ${source === "live" ? "bg-primary animate-pulse" : "bg-destructive"}`} />
      <span>{label}</span>
      <span aria-hidden="true">·</span>
      <span>{time}</span>
      {isRefreshing && <RefreshCw className="h-3 w-3 animate-spin" aria-label="Refreshing market data" />}
    </div>
  );
};

export default MarketDataStatus;
