export type NewsCategory = "Markets" | "Security" | "Networks" | "Guides" | "Platform";

export type NewsArticle = {
  id: string;
  category: NewsCategory;
  title: string;
  excerpt: string;
  publishedAt: string;
  readMinutes: number;
  image: string;
  body: string[];
  takeaways: string[];
  sources: { label: string; href: string }[];
};

export const NEWS_ARTICLES: NewsArticle[] = [
  {
    id: "bitcoin-market-basics",
    category: "Markets",
    title: "What a Bitcoin price move can — and cannot — tell you",
    excerpt: "Price changes are only one signal. Learn how time frame, liquidity, and volume help put a market move in context.",
    publishedAt: "2026-11-12",
    readMinutes: 4,
    image: "https://images.unsplash.com/photo-1518546305927-5a555bb7020d?w=900&q=85",
    body: [
      "A sharp move on a price chart can feel urgent, but a single number rarely explains what is happening across the market. Always check the time frame: a one-hour change can look very different from a monthly trend.",
      "Trading volume and liquidity add context. Volume measures activity over a period, while liquidity describes how easily an asset can be bought or sold without a large price impact. Neither is a promise about what happens next.",
      "Compare more than one reputable source, be cautious of headlines that predict a guaranteed outcome, and make decisions only after considering your own circumstances and risk tolerance."
    ],
    takeaways: ["Check the time frame before interpreting a percentage move.", "Volume and liquidity describe different things.", "Past performance does not predict future results."],
    sources: [{ label: "U.S. SEC: Crypto Asset Risks", href: "https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-alerts/crypto-asset" }, { label: "CFTC: Customer Advisory on Virtual Currencies", href: "https://www.cftc.gov/LearnAndProtect/AdvisoriesAndArticles/CustomerAdvisory_CautionaryVirtualCurrency.html" }]
  },
  {
    id: "wallet-safety-checklist",
    category: "Security",
    title: "A practical checklist for protecting a crypto wallet",
    excerpt: "Small habits make it easier to spot risky links, protect recovery phrases, and verify where a transfer is going.",
    publishedAt: "2026-11-09",
    readMinutes: 5,
    image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=900&q=85",
    body: [
      "Treat a wallet recovery phrase like the master key to the funds it controls. Do not enter it into a website, send it in a message, or store it in a cloud document. A legitimate support agent should not need it.",
      "Before connecting a wallet, check the domain carefully and understand the permissions being requested. For transfers, verify the recipient address and network using a trusted source; crypto transfers are often difficult or impossible to reverse.",
      "Use unique passwords and multi-factor authentication where available. Keep devices and wallet software updated, and test unfamiliar processes with a small amount only when appropriate."
    ],
    takeaways: ["Never share your recovery phrase, even with support.", "Check website addresses and wallet permissions.", "Verify both the address and network before sending."],
    sources: [{ label: "CISA: Secure Our World", href: "https://www.cisa.gov/secure-our-world" }, { label: "FTC: What To Know About Cryptocurrency and Scams", href: "https://consumer.ftc.gov/articles/what-know-about-cryptocurrency-and-scams" }]
  },
  {
    id: "bitcoin-fees-explained",
    category: "Networks",
    title: "Why Bitcoin transaction fees change throughout the day",
    excerpt: "Network fees respond to demand for block space, not simply to the amount of bitcoin being sent.",
    publishedAt: "2026-11-06",
    readMinutes: 4,
    image: "https://images.unsplash.com/photo-1639762681057-408e52192e55?w=900&q=85",
    body: [
      "Bitcoin transactions compete for limited space in each block. When many people are waiting to have transactions included, senders may choose a higher fee rate to seek faster confirmation.",
      "The fee is influenced by transaction size in virtual bytes and the fee rate offered, not just by the value being transferred. Wallets may show an estimate for different confirmation targets, but network conditions can change after the estimate is made.",
      "Check the fee estimate in your wallet before confirming. If a transaction is not time-sensitive, you may be able to choose a lower fee, depending on wallet options and current network conditions."
    ],
    takeaways: ["Fee rates reflect competition for block space.", "A fee is not simply a percentage of the amount sent.", "Estimates can change as network demand changes."],
    sources: [{ label: "Bitcoin Developer Guide: Transactions", href: "https://developer.bitcoin.org/devguide/transactions.html" }, { label: "Mempool.space: Bitcoin Explorer", href: "https://mempool.space/" }]
  },
  {
    id: "stablecoin-basics",
    category: "Guides",
    title: "Stablecoins explained: what the name does not guarantee",
    excerpt: "Understand pegs, reserves, redemption terms, and the risks that can remain even when a token targets a stable value.",
    publishedAt: "2026-11-03",
    readMinutes: 6,
    image: "https://images.unsplash.com/photo-1621416894569-0f39ed31d247?w=900&q=85",
    body: [
      "A stablecoin is designed to track the value of another asset, often a national currency. The design, backing, and redemption process differ between issuers, so the label alone does not tell you how the peg is maintained.",
      "Read the issuer's disclosures to understand reserve assets, independent reporting, redemption conditions, and who can redeem directly. A token can trade above or below its target, and access to redemption may be limited.",
      "Stablecoins also carry technology, operational, regulatory, and counterparty risks. Consider these factors before holding or transferring one, and do not assume that a target price is a guarantee."
    ],
    takeaways: ["Stablecoin designs and reserve arrangements vary.", "Check redemption terms and independent disclosures.", "A target value is not a guarantee of value or access."],
    sources: [{ label: "BIS: The regulatory landscape for stablecoins", href: "https://www.bis.org/fsi/fsisummaries/stablecoins.htm" }, { label: "U.S. Treasury: Stablecoins Report", href: "https://home.treasury.gov/system/files/136/StableCoinReport_Nov1_508.pdf" }]
  },
  {
    id: "avoid-investment-scams",
    category: "Security",
    title: "Red flags that can help you recognize an investment scam",
    excerpt: "Guaranteed returns, pressure to act now, and demands for extra fees are warning signs worth checking carefully.",
    publishedAt: "2026-10-30",
    readMinutes: 5,
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=900&q=85",
    body: [
      "Be wary of anyone promising a guaranteed return, claiming there is no risk, or pressuring you to move quickly. Scammers may impersonate public figures, companies, or people you know.",
      "Unexpected messages asking for crypto, recovery phrases, or a fee to unlock supposed profits deserve extra scrutiny. Search for the company independently and contact it using details from its official website, not a link in the message.",
      "If you have already sent money, contact your bank or exchange promptly and report the incident to the relevant authorities. Be cautious of people who promise to recover lost crypto for an upfront payment."
    ],
    takeaways: ["Guaranteed returns and urgency are major warning signs.", "Verify organizations through independently found contact details.", "Beware of recovery services that request advance payment."],
    sources: [{ label: "FTC: Cryptocurrency Scams", href: "https://consumer.ftc.gov/articles/what-know-about-cryptocurrency-and-scams" }, { label: "Investor.gov: Crypto Asset Scams", href: "https://www.investor.gov/protect-your-investments/fraud/types-fraud/crypto-asset-scams" }]
  },
  {
    id: "verify-crypto-transfers",
    category: "Guides",
    title: "How to verify a crypto transfer using a block explorer",
    excerpt: "A public transaction page can confirm network details, but it cannot prove who controls an address or why funds moved.",
    publishedAt: "2026-10-27",
    readMinutes: 4,
    image: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=900&q=85",
    body: [
      "A block explorer lets you inspect public network data such as a transaction identifier, sending and receiving addresses, amount, fee, and confirmation status. Use an explorer that matches the network used for the transfer.",
      "Check that the transaction identifier and destination address match the details you expected. Confirmations show that a transaction has been included in blocks, but the number considered sufficient depends on the network and the context.",
      "Explorer data does not identify the real-world owner of an address, and a screenshot can be altered. For a payment, verify through your own wallet or account and follow the recipient's official confirmation process."
    ],
    takeaways: ["Use an explorer for the same network as the transfer.", "Match the transaction ID and destination carefully.", "On-chain data does not prove a person's identity or payment purpose."],
    sources: [{ label: "Bitcoin Developer Guide: Block Chain", href: "https://developer.bitcoin.org/devguide/block_chain.html" }, { label: "Ethereum: Block Explorers", href: "https://ethereum.org/en/developers/docs/data-and-analytics/block-explorers/" }]
  },
  {
    id: "platform-update-news",
    category: "Platform",
    title: "A clearer way to explore market tools and Bitcoin network activity",
    excerpt: "The homepage now brings market tools, fee estimates, and verifiable public Bitcoin activity into one learning flow.",
    publishedAt: "2026-10-24",
    readMinutes: 2,
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=900&q=85",
    body: [
      "FREECOINSMS has grouped its market tools and network information to make the learning experience easier to browse. Market-facing widgets share a common price snapshot, while Bitcoin network activity links to public transaction details.",
      "Public blockchain activity is not activity from or to FREECOINSMS. Market information can be delayed or unavailable, and educational tools are not investment recommendations.",
      "For important decisions, verify information independently and consult qualified professionals where appropriate."
    ],
    takeaways: ["Market and network tools are informational.", "Public blockchain records are not platform payment records.", "Independently verify important information."],
    sources: [{ label: "Bitcoin: Transactions", href: "https://bitcoin.org/en/how-it-works" }]
  },
  {
    id: "crypto-custody-basics",
    category: "Guides",
    title: "Custodial and self-custody wallets: key differences",
    excerpt: "Who holds the keys affects how you access funds, recover an account, and manage security responsibilities.",
    publishedAt: "2026-10-20",
    readMinutes: 5,
    image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=900&q=85",
    body: [
      "With a custodial service, a provider controls the private keys on your behalf and may offer account recovery or customer support. You rely on the provider's security, policies, and ability to process withdrawals.",
      "With self-custody, you control the keys and are responsible for protecting them. Losing access or exposing a recovery phrase can put funds at risk, and there may be no central party able to restore access.",
      "The right arrangement depends on personal needs and risk tolerance. Understand the provider's terms or the wallet's recovery process before transferring assets."
    ],
    takeaways: ["Custody determines who controls the private keys.", "Each model has different recovery and security responsibilities.", "Understand the terms before moving assets."],
    sources: [{ label: "CFTC: Customer Advisory on Virtual Currencies", href: "https://www.cftc.gov/LearnAndProtect/AdvisoriesAndArticles/CustomerAdvisory_CautionaryVirtualCurrency.html" }]
  }
];

const SAVED_KEY = "freecoinsms_saved_news_v1";

export function readSavedArticles(): string[] {
  try {
    const value: unknown = JSON.parse(localStorage.getItem(SAVED_KEY) ?? "[]");
    return Array.isArray(value) ? value.filter((item): item is string => typeof item === "string" && NEWS_ARTICLES.some((article) => article.id === item)) : [];
  } catch {
    return [];
  }
}

export function saveArticles(ids: string[]): void {
  try {
    localStorage.setItem(SAVED_KEY, JSON.stringify([...new Set(ids.filter((id) => NEWS_ARTICLES.some((article) => article.id === id)))]));
  } catch {
    // Keep the reading experience available if local storage is blocked.
  }
}

export function formatNewsDate(date: string): string {
  return new Date(`${date}T12:00:00`).toLocaleDateString("en", { month: "short", day: "numeric", year: "numeric" });
}
