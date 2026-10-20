export const MARKET_WATCHLIST_KEY = "freecoinsms_market_watchlist_v1";

export function convertAssetAmount(amount: number, fromPrice: number, toPrice: number): number | null {
  if (!Number.isFinite(amount) || amount < 0 || !Number.isFinite(fromPrice) || fromPrice <= 0 || !Number.isFinite(toPrice) || toPrice <= 0) {
    return null;
  }
  return (amount * fromPrice) / toPrice;
}

export function parseWatchlist(raw: string | null): string[] {
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return [...new Set(parsed.filter((id): id is string => typeof id === "string" && id.length > 0))];
  } catch {
    return [];
  }
}

export function toggleWatchlistItem(ids: string[], id: string): string[] {
  return ids.includes(id) ? ids.filter((item) => item !== id) : [...ids, id];
}