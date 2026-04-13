import { Calendar, ArrowUpRight, TrendingUp, Megaphone, Shield, Zap } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";

type Article = {
  category: "Market Update" | "Platform News" | "Security" | "Product";
  icon: React.ReactNode;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  image: string;
  featured?: boolean;
};

const articles: Article[] = [
  {
    category: "Market Update",
    icon: <TrendingUp className="w-3.5 h-3.5" />,
    title: "Bitcoin Surges Past $72K as Institutional Demand Hits Record Highs",
    excerpt:
      "Spot ETF inflows topped $1.2B this week, fueling a rally that pushed BTC to new all-time highs. Analysts expect continued momentum heading into the halving cycle.",
    date: "Apr 11, 2026",
    readTime: "4 min read",
    image:
      "https://images.unsplash.com/photo-1639762681057-408e52192e55?w=600&q=80",
    featured: true,
  },
  {
    category: "Platform News",
    icon: <Megaphone className="w-3.5 h-3.5" />,
    title: "FREECOINSMS V2.1 — Instant Withdrawals & 15 New Tokens",
    excerpt:
      "Our latest release enables near-instant withdrawals across all supported networks and adds 15 trending tokens including PEPE, ARB, and OP.",
    date: "Apr 8, 2026",
    readTime: "3 min read",
    image:
      "https://images.unsplash.com/photo-1620321023374-d1a68fbc720d?w=600&q=80",
  },
  {
    category: "Security",
    icon: <Shield className="w-3.5 h-3.5" />,
    title: "Q1 2026 Security Audit — Zero Critical Findings",
    excerpt:
      "Our quarterly audit by CertiK confirmed zero critical or high-severity vulnerabilities. Full report is available in our transparency center.",
    date: "Apr 4, 2026",
    readTime: "2 min read",
    image:
      "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=600&q=80",
  },
  {
    category: "Market Update",
    icon: <TrendingUp className="w-3.5 h-3.5" />,
    title: "Ethereum Layer-2 Activity Doubles — What It Means for Gas Fees",
    excerpt:
      "Arbitrum and Optimism have seen transaction volumes double in Q1, dramatically reducing mainnet congestion and gas costs for end users.",
    date: "Mar 29, 2026",
    readTime: "5 min read",
    image:
      "https://images.unsplash.com/photo-1622630998477-20aa696ecb05?w=600&q=80",
  },
  {
    category: "Product",
    icon: <Zap className="w-3.5 h-3.5" />,
    title: "New Feature: AI-Powered Portfolio Insights Now Live",
    excerpt:
      "Get personalized portfolio analysis, risk scoring, and rebalancing suggestions powered by our proprietary AI engine — available on all plans.",
    date: "Mar 22, 2026",
    readTime: "3 min read",
    image:
      "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=600&q=80",
  },
  {
    category: "Platform News",
    icon: <Megaphone className="w-3.5 h-3.5" />,
    title: "FREECOINSMS Partners with Ledger for Hardware Wallet Integration",
    excerpt:
      "Securely connect your Ledger device directly to FREECOINSMS for cold-storage trading — no browser extension required.",
    date: "Mar 15, 2026",
    readTime: "2 min read",
    image:
      "https://images.unsplash.com/photo-1559526324-593bc073d938?w=600&q=80",
  },
];

const categoryColor: Record<string, string> = {
  "Market Update": "bg-primary/15 text-primary border-primary/20",
  "Platform News": "bg-blue-500/15 text-blue-400 border-blue-500/20",
  Security: "bg-amber-500/15 text-amber-400 border-amber-500/20",
  Product: "bg-violet-500/15 text-violet-400 border-violet-500/20",
};

const BlogNewsSection = () => {
  const featured = articles[0];
  const rest = articles.slice(1);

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

        {/* Featured Article */}
        <motion.a
          href="#"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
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
                <Badge
                  variant="outline"
                  className={`gap-1 text-[10px] ${categoryColor[featured.category]}`}
                >
                  {featured.icon}
                  {featured.category}
                </Badge>
                <span className="text-[10px] text-muted-foreground">
                  Featured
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
                  {featured.date}
                </span>
                <span>·</span>
                <span>{featured.readTime}</span>
              </div>
            </div>
          </div>
        </motion.a>

        {/* Article Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {rest.map((article, i) => (
            <motion.a
              key={article.title}
              href="#"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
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
                <Badge
                  variant="outline"
                  className={`gap-1 text-[10px] w-fit ${categoryColor[article.category]}`}
                >
                  {article.icon}
                  {article.category}
                </Badge>
                <h4 className="text-sm font-display font-semibold text-foreground group-hover:text-primary transition-colors leading-snug line-clamp-2">
                  {article.title}
                </h4>
                <p className="text-muted-foreground text-xs leading-relaxed line-clamp-3 flex-1">
                  {article.excerpt}
                </p>
                <div className="flex items-center justify-between text-[10px] text-muted-foreground pt-1 border-t border-border/50">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {article.date}
                  </span>
                  <span className="flex items-center gap-1 group-hover:text-primary transition-colors">
                    Read more <ArrowUpRight className="w-3 h-3" />
                  </span>
                </div>
              </div>
            </motion.a>
          ))}
        </div>

        {/* View All CTA */}
        <div className="text-center mt-10">
          <a
            href="#"
            className="inline-flex items-center gap-2 text-sm text-primary font-medium hover:underline"
          >
            View all articles <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default BlogNewsSection;
