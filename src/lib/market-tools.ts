export type WatchlistItem = {
  id: string;
  symbol: string;
  name: string;
  image: string;
};

const WATCHLIST_KEY = "freecoinsms_watchlist_v1";
export const WATCHLIST_LIMIT = 8;

export const convertCryptoToUsd = (amount: number, price: number): number => amount * price;

export const convertUsdToCrypto = (usd: number, price: number): number =>
  price > 0 ? usd / price : 0;

export const formatUsdValue = (value: number): string =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: value >= 1 ? 2 : 4,
    maximumFractionDigits: value >= 1 ? 2 : 6,
  }).format(value);

const isWatchlistItem = (value: unknown): value is WatchlistItem =>
  typeof value === "object" &&
  value !== null &&
  typeof (value as WatchlistItem).id === "string" &&
  typeof (value as WatchlistItem).symbol === "string" &&
  typeof (value as WatchlistItem).name === "string" &&
  typeof (value as WatchlistItem).image === "string";

export const readWatchlist = (): WatchlistItem[] => {
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(WATCHLIST_KEY) ?? "[]");
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isWatchlistItem).slice(0, WATCHLIST_LIMIT);
  } catch {
    return [];
  }
};

export const saveWatchlist = (items: WatchlistItem[]): WatchlistItem[] => {
  const unique = items.filter(
    (item, index) => items.findIndex((other) => other.id === item.id) === index,
  );
  const limited = unique.slice(0, WATCHLIST_LIMIT);
  try {
    localStorage.setItem(WATCHLIST_KEY, JSON.stringify(limited));
  } catch {
    // Storage unavailable (private mode): keep the in-memory list working.
  }
  return limited;
};

export const addToWatchlist = (items: WatchlistItem[], item: WatchlistItem): WatchlistItem[] => {
  if (items.some((existing) => existing.id === item.id)) return items;
  return saveWatchlist([...items, item]);
};
