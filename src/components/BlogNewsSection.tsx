import { useState, useEffect, useCallback, useMemo } from "react";
import { Calendar, ArrowUpRight, TrendingUp, Megaphone, Shield, Zap, ChevronLeft, ChevronRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { motion, AnimatePresence } from "framer-motion";

type ArticleData = {
  category: "Market Update" | "Platform News" | "Security" | "Product";
  iconType: "trending" | "megaphone" | "shield" | "zap";
  title: string;
  excerpt: string;
  daysAgo: number;
  readTime: string;
  image: string;
};

const iconMap = {
  trending: <TrendingUp className="w-3.5 h-3.5" />,
  megaphone: <Megaphone className="w-3.5 h-3.5" />,
  shield: <Shield className="w-3.5 h-3.5" />,
  zap: <Zap className="w-3.5 h-3.5" />,
};

const allArticles: ArticleData[] = [
  {
    category: "Market Update",
    iconType: "trending",
    title: "Bitcoin Surges Past $72K as Institutional Demand Hits Record Highs",
    excerpt: "Spot ETF inflows topped $1.2B this week, fueling a rally that pushed BTC to new all-time highs. Analysts expect continued momentum heading into the halving cycle.",
    daysAgo: 0,
    readTime: "4 min read",
    image: "https://images.unsplash.com/photo-1639762681057-408e52192e55?w=600&q=80",
  },
  {
    category: "Platform News",
    iconType: "megaphone",
    title: "FREECOINSMS V2.1 — Instant Withdrawals & 15 New Tokens",
    excerpt: "Our latest release enables near-instant withdrawals across all supported networks and adds 15 trending tokens including PEPE, ARB, and OP.",
    daysAgo: 2,
    readTime: "3 min read",
    image: "https://images.unsplash.com/photo-1620321023374-d1a68fbc720d?w=600&q=80",
  },
  {
    category: "Security",
    iconType: "shield",
    title: "Q1 2026 Security Audit — Zero Critical Findings",
    excerpt: "Our quarterly audit by CertiK confirmed zero critical or high-severity vulnerabilities. Full report is available in our transparency center.",
    daysAgo: 5,
    readTime: "2 min read",
    image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=600&q=80",
  },
  {
    category: "Market Update",
    iconType: "trending",
    title: "Ethereum Layer-2 Activity Doubles — What It Means for Gas Fees",
    excerpt: "Arbitrum and Optimism have seen transaction volumes double in Q1, dramatically reducing mainnet congestion and gas costs for end users.",
    daysAgo: 8,
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1622630998477-20aa696ecb05?w=600&q=80",
  },
  {
    category: "Product",
    iconType: "zap",
    title: "New Feature: AI-Powered Portfolio Insights Now Live",
    excerpt: "Get personalized portfolio analysis, risk scoring, and rebalancing suggestions powered by our proprietary AI engine — available on all plans.",
    daysAgo: 12,
    readTime: "3 min read",
    image: "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=600&q=80",
  },
  {
    category: "Platform News",
    iconType: "megaphone",
    title: "FREECOINSMS Partners with Ledger for Hardware Wallet Integration",
    excerpt: "Securely connect your Ledger device directly to FREECOINSMS for cold-storage trading — no browser extension required.",
    daysAgo: 16,
    readTime: "2 min read",
    image: "https://images.unsplash.com/photo-1559526324-593bc073d938?w=600&q=80",
  },
  {
    category: "Market Update",
    iconType: "trending",
    title: "Solana Hits 100K TPS Milestone in Mainnet Stress Test",
    excerpt: "The Solana network achieved a new throughput record during a coordinated stress test, reinforcing its position as the fastest L1 blockchain.",
    daysAgo: 19,
    readTime: "4 min read",
    image: "https://images.unsplash.com/photo-1640340434855-6084b1f4901c?w=600&q=80",
  },
  {
    category: "Security",
    iconType: "shield",
    title: "Two-Factor Authentication Now Mandatory for Withdrawals",
    excerpt: "To further protect user funds, all withdrawal requests now require 2FA verification. Users can set up via authenticator app or SMS.",
    daysAgo: 22,
    readTime: "2 min read",
    image: "https://images.unsplash.com/photo-1614064641938-3bbee52942c7?w=600&q=80",
  },
  {
    category: "Product",
    iconType: "zap",
    title: "Recurring Buy Feature — Dollar-Cost Average Automatically",
    excerpt: "Set up automated recurring purchases for any supported token. Choose your frequency, amount, and funding source — we handle the rest.",
    daysAgo: 25,
    readTime: "3 min read",
    image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=600&q=80",
  },
  {
    category: "Platform News",
    iconType: "megaphone",
    title: "FREECOINSMS Expands to 12 New Countries in Latin America",
    excerpt: "We're now available in Brazil, Mexico, Argentina, and 9 more LATAM markets with local payment methods and native language support.",
    daysAgo: 28,
    readTime: "3 min read",
    image: "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?w=600&q=80",
  },
  {
    category: "Market Update",
    iconType: "trending",
    title: "DeFi TVL Crosses $200B as Real-World Asset Tokenization Surges",
    excerpt: "Total value locked in DeFi protocols has reached a new milestone, driven largely by the tokenization of treasuries, real estate, and commodities.",
    daysAgo: 30,
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1642790106117-e829e14a795f?w=600&q=80",
  },
  {
    category: "Product",
    iconType: "zap",
    title: "Dark Mode Redesign — Sleeker, Faster, Easier on the Eyes",
    excerpt: "Our new dark theme features improved contrast ratios, reduced eye strain, and faster rendering. Toggle it from your profile settings.",
    daysAgo: 33,
    readTime: "2 min read",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&q=80",
  },
];

function formatDate(daysAgo: number): string {
  const d = new Date();
  d.setDate(d.getDate() - daysAgo);
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

function getRelativeTime(daysAgo: number): string {
  if (daysAgo === 0) return "Today";
  if (daysAgo === 1) return "Yesterday";
  if (daysAgo < 7) return `${daysAgo} days ago`;
  if (daysAgo < 14) return "1 week ago";
  return `${Math.floor(daysAgo / 7)} weeks ago`;
}

const categoryColor: Record<string, string> = {
  "Market Update": "bg-primary/15 text-primary border-primary/20",
  "Platform News": "bg-blue-500/15 text-blue-400 border-blue-500/20",
  Security: "bg-amber-500/15 text-amber-400 border-amber-500/20",
  Product: "bg-violet-500/15 text-violet-400 border-violet-500/20",
};

const ARTICLES_PER_PAGE = 6;
const ROTATE_INTERVAL = 8000;

const BlogNewsSection = () => {
  const [page, setPage] = useState(0);
  const totalPages = Math.ceil(allArticles.length / ARTICLES_PER_PAGE);

  const nextPage = useCallback(() => {
    setPage((p) => (p + 1) % totalPages);
  }, [totalPages]);

  const prevPage = useCallback(() => {
    setPage((p) => (p - 1 + totalPages) % totalPages);
  }, [totalPages]);

  // Auto-rotate
  useEffect(() => {
    const timer = setInterval(nextPage, ROTATE_INTERVAL);
    return () => clearInterval(timer);
  }, [nextPage]);

  const visibleArticles = useMemo(() => {
    const start = page * ARTICLES_PER_PAGE;
    return allArticles.slice(start, start + ARTICLES_PER_PAGE);
  }, [page]);

  const featured = visibleArticles[0];
  const rest = visibleArticles.slice(1);

  return (
    <section className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-14 space-y-3">
          <span className="text-xs font-display tracking-[0.3em] uppercase text-primary">
            Blog & Updates
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground">
            Latest <span className="text-primary text-glow">News</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto text-sm">
            Stay informed with crypto market insights, platform updates, and
            security bulletins from the FREECOINSMS team.
          </p>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={page}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.4 }}
          >
            {/* Featured Article */}
            {featured && (
              <a
                href="#"
                className="group block mb-10 rounded-2xl border border-border bg-card overflow-hidden hover:border-primary/40 transition-colors"
              >
                <div className="grid md:grid-cols-2">
                  <div className="aspect-video md:aspect-auto overflow-hidden">
                    <img
                      src={featured.image}
                      alt={featured.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-6 md:p-8 flex flex-col justify-center space-y-4">
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className={`gap-1 text-[10px] ${categoryColor[featured.category]}`}>
                        {iconMap[featured.iconType]}
                        {featured.category}
                      </Badge>
                      <span className="text-[10px] text-primary/70 font-medium">
                        {getRelativeTime(featured.daysAgo)}
                      </span>
                    </div>
                    <h3 className="text-xl md:text-2xl font-display font-bold text-foreground group-hover:text-primary transition-colors leading-tight">
                      {featured.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {featured.excerpt}
                    </p>
                    <div className="flex items-center gap-3 text-[11px] text-muted-foreground pt-1">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {formatDate(featured.daysAgo)}
                      </span>
                      <span>·</span>
                      <span>{featured.readTime}</span>
                    </div>
                  </div>
                </div>
              </a>
            )}

            {/* Article Grid */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {rest.map((article) => (
                <a
                  key={article.title}
                  href="#"
                  className="group flex flex-col rounded-xl border border-border bg-card overflow-hidden hover:border-primary/40 transition-colors"
                >
                  <div className="aspect-video overflow-hidden">
                    <img
                      src={article.image}
                      alt={article.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-5 flex flex-col flex-1 space-y-3">
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className={`gap-1 text-[10px] w-fit ${categoryColor[article.category]}`}>
                        {iconMap[article.iconType]}
                        {article.category}
                      </Badge>
                      <span className="text-[10px] text-muted-foreground">
                        {getRelativeTime(article.daysAgo)}
                      </span>
                    </div>
                    <h4 className="text-sm font-display font-semibold text-foreground group-hover:text-primary transition-colors leading-snug line-clamp-2">
                      {article.title}
                    </h4>
                    <p className="text-muted-foreground text-xs leading-relaxed line-clamp-3 flex-1">
                      {article.excerpt}
                    </p>
                    <div className="flex items-center justify-between text-[10px] text-muted-foreground pt-1 border-t border-border/50">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {formatDate(article.daysAgo)}
                      </span>
                      <span className="flex items-center gap-1 group-hover:text-primary transition-colors">
                        Read more <ArrowUpRight className="w-3 h-3" />
                      </span>
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Pagination Controls */}
        <div className="flex items-center justify-center gap-4 mt-10">
          <button
            onClick={prevPage}
            className="p-2 rounded-full border border-border hover:border-primary/40 text-muted-foreground hover:text-primary transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <div className="flex gap-2">
            {Array.from({ length: totalPages }).map((_, i) => (
              <button
                key={i}
                onClick={() => setPage(i)}
                className={`w-2 h-2 rounded-full transition-all ${
                  i === page ? "bg-primary w-6" : "bg-muted-foreground/30 hover:bg-muted-foreground/50"
                }`}
              />
            ))}
          </div>
          <button
            onClick={nextPage}
            className="p-2 rounded-full border border-border hover:border-primary/40 text-muted-foreground hover:text-primary transition-colors"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default BlogNewsSection;
