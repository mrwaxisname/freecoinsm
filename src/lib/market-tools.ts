export interface PortfolioHolding {
  coinId: string;
  amount: number;
}

export const PORTFOLIO_STORAGE_KEY = "freecoinsms_market_portfolio_v1";

type ReadStorage = Pick<Storage, "getItem">;
type WriteStorage = Pick<Storage, "setItem">;

export function convertAssetAmount(amount: number, fromUsdPrice: number, toUsdPrice: number): number | null {
  if (!Number.isFinite(amount) || amount < 0 || !Number.isFinite(fromUsdPrice) || fromUsdPrice <= 0 || !Number.isFinite(toUsdPrice) || toUsdPrice <= 0) {
    return null;
  }
  return (amount * fromUsdPrice) / toUsdPrice;
}

export function readPortfolio(storage: ReadStorage): PortfolioHolding[] {
  try {
    const raw = storage.getItem(PORTFOLIO_STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((item): item is PortfolioHolding =>
      typeof item === "object" && item !== null &&
      "coinId" in item && typeof item.coinId === "string" &&
      "amount" in item && typeof item.amount === "number" &&
      Number.isFinite(item.amount) && item.amount > 0,
    );
  } catch {
    return [];
  }
}

export function savePortfolio(storage: WriteStorage, holdings: PortfolioHolding[]): boolean {
  try {
    storage.setItem(PORTFOLIO_STORAGE_KEY, JSON.stringify(holdings));
    return true;
  } catch {
    return false;
  }
}

export function addHolding(holdings: PortfolioHolding[], coinId: string, amount: number): PortfolioHolding[] {
  if (!coinId || !Number.isFinite(amount) || amount <= 0) return holdings;
  const existing = holdings.find((holding) => holding.coinId === coinId);
  if (existing) {
    return holdings.map((holding) => holding.coinId === coinId ? { ...holding, amount: holding.amount + amount } : holding);
  }
  return [...holdings, { coinId, amount }];
}