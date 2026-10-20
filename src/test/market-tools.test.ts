import { describe, expect, it } from "vitest";
import { convertAssetAmount, parseWatchlist, toggleWatchlistItem } from "@/lib/market-tools";

describe("market tool calculations and watchlist", () => {
  it("converts an amount using the source and destination prices", () => {
    expect(convertAssetAmount(0.1, 50_000, 2_500)).toBe(2);
  });

  it("rejects negative amounts and invalid market prices", () => {
    expect(convertAssetAmount(-1, 50_000, 2_500)).toBeNull();
    expect(convertAssetAmount(1, 50_000, 0)).toBeNull();
  });

  it("loads unique saved asset ids and ignores malformed storage", () => {
    expect(parseWatchlist('["bitcoin","ethereum","bitcoin",4]')).toEqual(["bitcoin", "ethereum"]);
    expect(parseWatchlist("not json")).toEqual([]);
  });

  it("adds and removes an asset without duplicating it", () => {
    expect(toggleWatchlistItem(["bitcoin"], "ethereum")).toEqual(["bitcoin", "ethereum"]);
    expect(toggleWatchlistItem(["bitcoin", "ethereum"], "ethereum")).toEqual(["bitcoin"]);
  });
});