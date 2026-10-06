import { describe, expect, it } from "vitest";
import { EMPTY_FILTERS, filterTxs, mergeTxs, type BtcTx } from "@/lib/btc-activity";

const t = (txid: string, btc: number, time: string, status: BtcTx["status"]): BtcTx => ({
  txid, btc, feeSats: 100, time: new Date(time).getTime(), status,
});
const txs = [
  t("a", 0.01, "2026-10-01T10:00", "confirmed"),
  t("b", 2, "2026-10-03T10:00", "unconfirmed"),
  t("c", 0.5, "2026-10-05T10:00", "confirmed"),
];

describe("bitcoin feed filters", () => {
  it("filters by minimum and maximum BTC amount", () => {
    expect(filterTxs(txs, { ...EMPTY_FILTERS, minBtc: "0.1", maxBtc: "1" }).map((x) => x.txid)).toEqual(["c"]);
  });
  it("filters by date range", () => {
    expect(filterTxs(txs, { ...EMPTY_FILTERS, from: "2026-10-02T00:00", to: "2026-10-04T00:00" }).map((x) => x.txid)).toEqual(["b"]);
  });
  it("filters by confirmation status", () => {
    expect(filterTxs(txs, { ...EMPTY_FILTERS, status: "unconfirmed" }).map((x) => x.txid)).toEqual(["b"]);
    expect(filterTxs(txs, { ...EMPTY_FILTERS, status: "confirmed" })).toHaveLength(2);
  });
  it("replaces an unconfirmed transaction once it confirms", () => {
    const merged = mergeTxs([t("b", 2, "2026-10-03T10:00", "unconfirmed")], [t("b", 2, "2026-10-03T11:00", "confirmed")]);
    expect(merged[0].status).toBe("confirmed");
  });
});
