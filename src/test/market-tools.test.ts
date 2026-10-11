import { describe, expect, it } from "vitest";
import {
  addHolding,
  convertAssetAmount,
  PORTFOLIO_STORAGE_KEY,
  readPortfolio,
  savePortfolio,
  type PortfolioHolding,
} from "@/lib/market-tools";

const memoryStorage = (initial: Record<string, string> = {}) => {
  const values = new Map(Object.entries(initial));
  return {
    getItem: (key: string) => values.get(key) ?? null,
    setItem: (key: string, value: string) => values.set(key, value),
  };
};

describe("market tools", () => {
  it("converts an amount between assets using their USD prices", () => {
    expect(convertAssetAmount(2, 2000, 100)).toBe(40);
  });

  it("rejects invalid or zero conversion prices", () => {
    expect(convertAssetAmount(2, 2000, 0)).toBeNull();
    expect(convertAssetAmount(-1, 2000, 100)).toBeNull();
  });

  it("adds amounts to an existing portfolio holding", () => {
    const current: PortfolioHolding[] = [{ coinId: "bitcoin", amount: 0.5 }];
    expect(addHolding(current, "bitcoin", 0.25)).toEqual([{ coinId: "bitcoin", amount: 0.75 }]);
  });

  it("saves and reads portfolio holdings from visitor storage", () => {
    const storage = memoryStorage();
    const holdings: PortfolioHolding[] = [{ coinId: "ethereum", amount: 1.25 }];
    expect(savePortfolio(storage, holdings)).toBe(true);
    expect(storage.getItem(PORTFOLIO_STORAGE_KEY)).toBe(JSON.stringify(holdings));
    expect(readPortfolio(storage)).toEqual(holdings);
  });

  it("ignores malformed portfolio storage", () => {
    expect(readPortfolio(memoryStorage({ [PORTFOLIO_STORAGE_KEY]: "not-json" }))).toEqual([]);
    expect(readPortfolio(memoryStorage({ [PORTFOLIO_STORAGE_KEY]: JSON.stringify([{ coinId: "btc", amount: -3 }]) }))).toEqual([]);
  });
});