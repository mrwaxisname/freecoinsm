import { useQuery } from "@tanstack/react-query";

export type MarketCoin = {
  id: string;
  symbol: string;
  name: string;
  price: number;
  change24h: number;
  volume24h: number;
  marketCap: number;
  rank: number;
  image: string;
};

export type MarketSource = "live" | "cached" | "fallback";

type MarketSnapshot = {
  coins: MarketCoin[];
  source: MarketSource;
  updatedAt: number;
};

type CoinGeckoMarket = {
  id: string;
  symbol: string;
  name: string;
  current_price: number | null;
  price_change_percentage_24h: number | null;
  total_volume: number | null;
  market_cap: number | null;
  market_cap_rank: number | null;
  image: string | null;
};

const CACHE_KEY = "freecoinsms_market_snapshot_v1";

export const FALLBACK_MARKETS: MarketCoin[] = [
  { id: "bitcoin", symbol: "BTC", name: "Bitcoin", price: 67234.56, change24h: 2.34, volume24h: 28_400_000_000, marketCap: 1_327_000_000_000, rank: 1, image: "" },
  { id: "ethereum", symbol: "ETH", name: "Ethereum", price: 3456.78, change24h: 1.78, volume24h: 14_200_000_000, marketCap: 415_000_000_000, rank: 2, image: "" },
  { id: "tether", symbol: "USDT", name: "Tether", price: 1, change24h: 0.02, volume24h: 52_100_000_000, marketCap: 112_000_000_000, rank: 3, image: "" },
  { id: "binancecoin", symbol: "BNB", name: "BNB", price: 589.12, change24h: 0.42, volume24h: 1_900_000_000, marketCap: 87_000_000_000, rank: 4, image: "" },
  { id: "solana", symbol: "SOL", name: "Solana", price: 178.9, change24h: 4.2, volume24h: 4_800_000_000, marketCap: 83_000_000_000, rank: 5, image: "" },
  { id: "usd-coin", symbol: "USDC", name: "USDC", price: 1, change24h: -0.01, volume24h: 6_900_000_000, marketCap: 32_000_000_000, rank: 6, image: "" },
  { id: "ripple", symbol: "XRP", name: "XRP", price: 0.62, change24h: 3.1, volume24h: 1_800_000_000, marketCap: 34_000_000_000, rank: 7, image: "" },
  { id: "dogecoin", symbol: "DOGE", name: "Dogecoin", price: 0.12, change24h: 5.6, volume24h: 990_000_000, marketCap: 17_000_000_000, rank: 8, image: "" },
  { id: "toncoin", symbol: "TON", name: "Toncoin", price: 7.24, change24h: 1.14, volume24h: 420_000_000, marketCap: 17_600_000_000, rank: 9, image: "" },
  { id: "cardano", symbol: "ADA", name: "Cardano", price: 0.45, change24h: -1.2, volume24h: 510_000_000, marketCap: 16_000_000_000, rank: 10, image: "" },
  { id: "avalanche-2", symbol: "AVAX", name: "Avalanche", price: 38.4, change24h: -2.1, volume24h: 460_000_000, marketCap: 15_300_000_000, rank: 11, image: "" },
  { id: "shiba-inu", symbol: "SHIB", name: "Shiba Inu", price: 0.000018, change24h: 2.7, volume24h: 380_000_000, marketCap: 10_600_000_000, rank: 12, image: "" },
  { id: "tron", symbol: "TRX", name: "TRON", price: 0.14, change24h: -0.4, volume24h: 390_000_000, marketCap: 12_100_000_000, rank: 13, image: "" },
  { id: "wrapped-bitcoin", symbol: "WBTC", name: "Wrapped Bitcoin", price: 67190, change24h: 2.29, volume24h: 310_000_000, marketCap: 10_300_000_000, rank: 14, image: "" },
  { id: "chainlink", symbol: "LINK", name: "Chainlink", price: 15.8, change24h: 3.9, volume24h: 540_000_000, marketCap: 9_300_000_000, rank: 15, image: "" },
  { id: "polkadot", symbol: "DOT", name: "Polkadot", price: 7.2, change24h: 0.9, volume24h: 240_000_000, marketCap: 10_100_000_000, rank: 16, image: "" },
  { id: "bitcoin-cash", symbol: "BCH", name: "Bitcoin Cash", price: 382, change24h: -0.7, volume24h: 260_000_000, marketCap: 7_500_000_000, rank: 17, image: "" },
  { id: "near", symbol: "NEAR", name: "NEAR Protocol", price: 5.42, change24h: 2.2, volume24h: 310_000_000, marketCap: 5_900_000_000, rank: 18, image: "" },
  { id: "matic-network", symbol: "MATIC", name: "Polygon", price: 0.72, change24h: 2.7, volume24h: 290_000_000, marketCap: 7_100_000_000, rank: 19, image: "" },
  { id: "litecoin", symbol: "LTC", name: "Litecoin", price: 82.6, change24h: -0.3, volume24h: 340_000_000, marketCap: 6_200_000_000, rank: 20, image: "" },
];

const fallbackSnapshot: MarketSnapshot = {
  coins: FALLBACK_MARKETS,
  source: "fallback",
  updatedAt: 0,
};

const readCache = (): MarketSnapshot | null => {
  try {
    const parsed = JSON.parse(localStorage.getItem(CACHE_KEY) ?? "null") as MarketSnapshot | null;
    if (!parsed || !Array.isArray(parsed.coins) || parsed.coins.length < 10) return null;
    return { ...parsed, source: "cached" };
  } catch {
    return null;
  }
};

const fetchMarkets = async (): Promise<MarketSnapshot> => {
  try {
    const response = await fetch(
      "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=20&page=1&sparkline=false&price_change_percentage=24h",
      { headers: { Accept: "application/json" } },
    );
    if (!response.ok) throw new Error(`Market feed returned ${response.status}`);
    const payload = (await response.json()) as CoinGeckoMarket[];
    if (!Array.isArray(payload) || payload.length < 10) throw new Error("Market feed returned incomplete data");
    const snapshot: MarketSnapshot = {
      coins: payload.map((coin, index) => ({
        id: coin.id,
        symbol: coin.symbol.toUpperCase(),
        name: coin.name,
        price: coin.current_price ?? 0,
        change24h: coin.price_change_percentage_24h ?? 0,
        volume24h: coin.total_volume ?? 0,
        marketCap: coin.market_cap ?? 0,
        rank: coin.market_cap_rank ?? index + 1,
        image: coin.image ?? "",
      })),
      source: "live",
      updatedAt: Date.now(),
    };
    localStorage.setItem(CACHE_KEY, JSON.stringify(snapshot));
    return snapshot;
  } catch {
    return readCache() ?? fallbackSnapshot;
  }
};

export const useMarketData = () => {
  const query = useQuery({
    queryKey: ["top-crypto-markets"],
    queryFn: fetchMarkets,
    placeholderData: readCache() ?? fallbackSnapshot,
    refetchInterval: 60_000,
    staleTime: 45_000,
    refetchOnWindowFocus: true,
  });

  const snapshot = query.data ?? fallbackSnapshot;
  return {
    coins: snapshot.coins,
    source: snapshot.source,
    updatedAt: snapshot.updatedAt,
    isRefreshing: query.isFetching,
  };
};

export const formatMarketPrice = (price: number) => {
  if (price < 0.001) return `$${price.toLocaleString(undefined, { maximumFractionDigits: 8 })}`;
  if (price < 1) return `$${price.toFixed(4)}`;
  return `$${price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
};

export const formatCompactUsd = (value: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    notation: "compact",
    maximumFractionDigits: 2,
  }).format(value);
