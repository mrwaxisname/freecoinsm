import { describe, it, expect, beforeEach, vi } from "vitest";
import {
  addToWatchlist,
  convertCryptoToUsd,
  convertUsdToCrypto,
  estimateBitcoinFeeSats,
  estimateBitcoinFeeUsd,
  formatUsdValue,
  getBitcoinFeeRate,
  readWatchlist,
  saveWatchlist,
} from "@/lib/market-tools";

describe("crypto conversion", () => {
  it("converts a coin amount to USD at the given price", () => {
    expect(convertCryptoToUsd(0.5, 67234.56)).toBe(33617.28);
  });

  it("converts USD back into a coin amount", () => {
    expect(convertUsdToCrypto(100, 50)).toBe(2);
  });

  it("returns zero when the price is not positive", () => {
    expect(convertUsdToCrypto(100, 0)).toBe(0);
    expect(convertUsdToCrypto(100, -3)).toBe(0);
  });

  it("formats whole-dollar values with two decimals", () => {
    expect(formatUsdValue(33617.28)).toBe("$33,617.28");
  });

  it("formats sub-dollar values with more precision", () => {
    expect(formatUsdValue(0.000018)).toContain("0.0000");
  });
});

describe("Bitcoin network fee estimates", () => {
  it("estimates a 140 vB transaction at the selected live fee rate", () => {
    expect(estimateBitcoinFeeSats(12, 140)).toBe(1680);
  });

  it("converts the estimated satoshi fee using the shared BTC price", () => {
    expect(estimateBitcoinFeeUsd(1680, 67234.56)).toBeCloseTo(1.129540608);
  });

  it("selects the correct recommended fee tier", () => {
    expect(getBitcoinFeeRate({ fastestFee: 30, halfHourFee: 20, hourFee: 12 }, "halfHour")).toBe(20);
  });
});

describe("watchlist storage", () => {
  const btc = { id: "bitcoin", symbol: "BTC", name: "Bitcoin", image: "img" };
  const eth = { id: "ethereum", symbol: "ETH", name: "Ethereum", image: "img2" };

  beforeEach(() => {
    localStorage.clear();
  });

  it("round-trips saved items through localStorage", () => {
    saveWatchlist([btc, eth]);
    expect(readWatchlist()).toEqual([btc, eth]);
  });

  it("does not duplicate a coin already on the list", () => {
    saveWatchlist([btc]);
    const list = addToWatchlist([btc], btc);
    expect(list).toHaveLength(1);
    expect(readWatchlist()).toEqual([btc]);
  });

  it("drops malformed stored entries instead of crashing", () => {
    localStorage.setItem("freecoinsms_watchlist_v1", JSON.stringify([{ nope: true }, "junk", eth]));
    expect(readWatchlist()).toEqual([eth]);
  });

  it("caps the saved list at eight coins", () => {
    const many = Array.from({ length: 12 }, (_, i) => ({
      id: `coin-${i}`,
      symbol: `C${i}`,
      name: `Coin ${i}`,
      image: "",
    }));
    saveWatchlist(many);
    expect(readWatchlist()).toHaveLength(8);
  });

  it("keeps working when localStorage is unavailable", () => {
    const setItem = Storage.prototype.setItem;
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new Error("quota");
    });
    const list = addToWatchlist([], eth);
    expect(list).toEqual([eth]);
    Storage.prototype.setItem = setItem;
    vi.restoreAllMocks();
  });
});
