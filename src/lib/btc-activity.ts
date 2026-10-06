// Real Bitcoin transactions from the public mempool.space API.
export const BTC_API = "https://mempool.space/api";
export const BTC_REFRESH_MS = 10000;
export const BTC_MAX_ENTRIES = 60;

export type BtcStatus = "confirmed" | "unconfirmed";

export interface BtcTx {
  txid: string;
  btc: number;
  feeSats: number;
  time: number; // ms epoch: block time if confirmed, first seen if unconfirmed
  status: BtcStatus;
  blockHeight?: number;
}

export interface BtcFilters {
  minBtc: string;
  maxBtc: string;
  from: string; // datetime-local value
  to: string;
  status: "all" | BtcStatus;
}

export const EMPTY_FILTERS: BtcFilters = { minBtc: "", maxBtc: "", from: "", to: "", status: "all" };

export const txUrl = (txid: string) => `https://mempool.space/tx/${txid}`;

const num = (v: string) => (v.trim() === "" ? null : Number(v));

export function filterTxs(txs: BtcTx[], f: BtcFilters): BtcTx[] {
  const min = num(f.minBtc);
  const max = num(f.maxBtc);
  const from = f.from ? new Date(f.from).getTime() : null;
  const to = f.to ? new Date(f.to).getTime() : null;
  return txs.filter((t) => {
    if (f.status !== "all" && t.status !== f.status) return false;
    if (min !== null && !Number.isNaN(min) && t.btc < min) return false;
    if (max !== null && !Number.isNaN(max) && t.btc > max) return false;
    if (from !== null && !Number.isNaN(from) && t.time < from) return false;
    if (to !== null && !Number.isNaN(to) && t.time > to) return false;
    return true;
  });
}

interface MempoolRecent { txid: string; fee: number; value: number }
interface BlockTx {
  txid: string;
  fee: number;
  vout: { value: number }[];
  status: { block_time?: number; block_height?: number };
}

export async function fetchUnconfirmed(now = Date.now()): Promise<BtcTx[]> {
  const res = await fetch(`${BTC_API}/mempool/recent`);
  if (!res.ok) throw new Error(`mempool ${res.status}`);
  const data: MempoolRecent[] = await res.json();
  return data.map((t) => ({ txid: t.txid, btc: t.value / 1e8, feeSats: t.fee, time: now, status: "unconfirmed" }));
}

export async function fetchLatestBlockTxs(): Promise<BtcTx[]> {
  const hashRes = await fetch(`${BTC_API}/blocks/tip/hash`);
  if (!hashRes.ok) throw new Error(`tip ${hashRes.status}`);
  const hash = (await hashRes.text()).trim();
  const res = await fetch(`${BTC_API}/block/${hash}/txs`);
  if (!res.ok) throw new Error(`block ${res.status}`);
  const data: BlockTx[] = await res.json();
  return data.map((t) => ({
    txid: t.txid,
    btc: t.vout.reduce((s, o) => s + o.value, 0) / 1e8,
    feeSats: t.fee,
    time: (t.status.block_time ?? Date.now() / 1000) * 1000,
    status: "confirmed",
    blockHeight: t.status.block_height,
  }));
}

/** Merge new txs into the list; a confirmed copy replaces an unconfirmed one. */
export function mergeTxs(prev: BtcTx[], incoming: BtcTx[]): BtcTx[] {
  const map = new Map(prev.map((t) => [t.txid, t]));
  for (const t of incoming) {
    const old = map.get(t.txid);
    if (!old || (old.status === "unconfirmed" && t.status === "confirmed")) map.set(t.txid, t);
  }
  return [...map.values()].sort((a, b) => b.time - a.time).slice(0, BTC_MAX_ENTRIES);
}
