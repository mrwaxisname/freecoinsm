import { useMemo, useState } from "react";
import { ArrowUpRight, Bookmark, BookOpen, Calendar, Check, Clock3, Search, ShieldCheck, Share2, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { toast } from "sonner";
import { NEWS_ARTICLES, formatNewsDate, readSavedArticles, saveArticles, type NewsArticle, type NewsCategory } from "@/lib/news";

const categories: Array<"All" | NewsCategory> = ["All", "Markets", "Security", "Networks", "Guides", "Platform"];

const BlogNewsSection = () => {
  const [activeCategory, setActiveCategory] = useState<(typeof categories)[number]>("All");
  const [query, setQuery] = useState("");
  const [savedOnly, setSavedOnly] = useState(false);
  const [savedIds, setSavedIds] = useState<string[]>(readSavedArticles);
  const [selectedArticle, setSelectedArticle] = useState<NewsArticle | null>(null);

  const filteredArticles = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase();
    return NEWS_ARTICLES.filter((article) => {
      const matchesCategory = activeCategory === "All" || article.category === activeCategory;
      const matchesSaved = !savedOnly || savedIds.includes(article.id);
      const searchable = `${article.title} ${article.excerpt} ${article.category} ${article.body.join(" ")}`.toLocaleLowerCase();
      return matchesCategory && matchesSaved && (!normalizedQuery || searchable.includes(normalizedQuery));
    }).sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
  }, [activeCategory, query, savedOnly, savedIds]);

  const toggleSaved = (article: NewsArticle) => {
    const next = savedIds.includes(article.id)
      ? savedIds.filter((id) => id !== article.id)
      : [...savedIds, article.id];
    setSavedIds(next);
    saveArticles(next);
    toast.success(next.includes(article.id) ? "Saved to your reading list" : "Removed from your reading list");
  };

  const shareArticle = async (article: NewsArticle) => {
    const shareUrl = new URL(window.location.href);
    shareUrl.hash = `news-${article.id}`;
    try {
      await navigator.clipboard.writeText(shareUrl.toString());
      toast.success("Article link copied");
    } catch {
      toast.error("Could not copy the link on this device");
    }
  };

  const featured = filteredArticles[0];
  const remaining = filteredArticles.slice(1);

  return (
    <section id="blog-news" aria-labelledby="news-heading" className="px-4 py-16 md:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex flex-col gap-5 border-b border-border pb-7 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
              <BookOpen className="h-4 w-4" /> Learning desk
            </div>
            <h2 id="news-heading" className="font-display text-3xl font-bold text-foreground md:text-4xl">News, guides &amp; security notes</h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
              Educational explainers and platform notices, with references to original sources. Not financial advice.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
            <ShieldCheck className="h-4 w-4 text-primary" />
            <span>Sources linked on every article</span>
          </div>
        </div>

        <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex gap-2 overflow-x-auto pb-1" role="group" aria-label="Filter articles by topic">
            {categories.map((category) => (
              <Button
                key={category}
                type="button"
                size="sm"
                variant={activeCategory === category ? "default" : "outline"}
                aria-pressed={activeCategory === category}
                onClick={() => setActiveCategory(category)}
                className="shrink-0"
              >
                {category}
              </Button>
            ))}
          </div>
          <div className="flex w-full gap-2 lg:w-auto">
            <label className="relative min-w-0 flex-1 lg:w-64">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search news and guides"
                aria-label="Search news and guides"
                className="pl-9"
              />
            </label>
            <Button
              type="button"
              variant={savedOnly ? "default" : "outline"}
              aria-pressed={savedOnly}
              onClick={() => setSavedOnly((current) => !current)}
              className="shrink-0"
            >
              <Bookmark className="h-4 w-4" />
              Saved <span className="tabular-nums">{savedIds.length}</span>
            </Button>
          </div>
        </div>

        {featured ? (
          <>
            <article className="mb-6 grid overflow-hidden border border-border bg-card md:grid-cols-[1.1fr_1fr]">
              <button
                type="button"
                onClick={() => setSelectedArticle(featured)}
                className="group relative aspect-[16/10] overflow-hidden text-left md:aspect-auto md:min-h-72"
                aria-label={`Read ${featured.title}`}
              >
                <img src={featured.image} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
                <span className="absolute left-4 top-4"><Badge variant="secondary">Editor’s pick</Badge></span>
              </button>
              <div className="flex flex-col justify-center p-5 md:p-8">
                <div className="mb-3 flex flex-wrap items-center gap-2">
                  <Badge variant="outline">{featured.category}</Badge>
                  <span className="inline-flex items-center gap-1 text-xs text-muted-foreground"><Calendar className="h-3.5 w-3.5" />{formatNewsDate(featured.publishedAt)}</span>
                  <span className="inline-flex items-center gap-1 text-xs text-muted-foreground"><Clock3 className="h-3.5 w-3.5" />{featured.readMinutes} min</span>
                </div>
                <button type="button" onClick={() => setSelectedArticle(featured)} className="text-left">
                  <h3 className="font-display text-xl font-bold leading-tight text-foreground hover:text-primary md:text-2xl">{featured.title}</h3>
                </button>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{featured.excerpt}</p>
                <div className="mt-6 flex flex-wrap items-center gap-2">
                  <Button type="button" onClick={() => setSelectedArticle(featured)}>Read article <ArrowUpRight className="h-4 w-4" /></Button>
                  <Button type="button" variant="outline" size="icon" onClick={() => toggleSaved(featured)} aria-label={savedIds.includes(featured.id) ? "Remove featured article from saved" : "Save featured article"}>
                    {savedIds.includes(featured.id) ? <Check className="h-4 w-4" /> : <Bookmark className="h-4 w-4" />}
                  </Button>
                </div>
              </div>
            </article>

            {remaining.length > 0 ? (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {remaining.map((article) => (
                  <article key={article.id} className="flex min-w-0 flex-col border border-border bg-card">
                    <button type="button" onClick={() => setSelectedArticle(article)} className="group relative aspect-[16/9] overflow-hidden text-left" aria-label={`Read ${article.title}`}>
                      <img src={article.image} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
                    </button>
                    <div className="flex flex-1 flex-col p-4">
                      <div className="mb-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted-foreground">
                        <Badge variant="outline">{article.category}</Badge>
                        <span>{formatNewsDate(article.publishedAt)}</span>
                        <span className="inline-flex items-center gap-1"><Clock3 className="h-3 w-3" />{article.readMinutes} min</span>
                      </div>
                      <button type="button" onClick={() => setSelectedArticle(article)} className="text-left">
                        <h3 className="font-display text-base font-semibold leading-snug text-foreground hover:text-primary">{article.title}</h3>
                      </button>
                      <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{article.excerpt}</p>
                      <div className="mt-4 flex items-center justify-between border-t border-border pt-3">
                        <Button type="button" variant="link" className="h-auto px-0" onClick={() => setSelectedArticle(article)}>Read article <ArrowUpRight className="h-4 w-4" /></Button>
                        <div className="flex gap-1">
                          <Button type="button" variant="ghost" size="icon" onClick={() => toggleSaved(article)} aria-label={savedIds.includes(article.id) ? `Remove ${article.title} from saved` : `Save ${article.title}`}>
                            {savedIds.includes(article.id) ? <Check className="h-4 w-4" /> : <Bookmark className="h-4 w-4" />}
                          </Button>
                          <Button type="button" variant="ghost" size="icon" onClick={() => void shareArticle(article)} aria-label={`Copy link to ${article.title}`}>
                            <Share2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <p className="border border-dashed border-border px-5 py-10 text-center text-sm text-muted-foreground">No other articles match these filters.</p>
            )}
          </>
        ) : (
          <div className="border border-dashed border-border px-5 py-12 text-center">
            <p className="font-medium text-foreground">No articles found</p>
            <p className="mt-1 text-sm text-muted-foreground">Try another topic or search phrase.</p>
            <Button type="button" variant="link" onClick={() => { setQuery(""); setActiveCategory("All"); setSavedOnly(false); }} className="mt-2">Clear filters <X className="h-4 w-4" /></Button>
          </div>
        )}

        <Dialog open={selectedArticle !== null} onOpenChange={(open) => { if (!open) setSelectedArticle(null); }}>
          {selectedArticle && (
            <DialogContent className="max-h-[88vh] overflow-y-auto sm:max-w-2xl">
              <DialogHeader className="pr-8 text-left">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="outline">{selectedArticle.category}</Badge>
                  <span className="text-xs text-muted-foreground">{formatNewsDate(selectedArticle.publishedAt)}</span>
                  <span className="inline-flex items-center gap-1 text-xs text-muted-foreground"><Clock3 className="h-3 w-3" />{selectedArticle.readMinutes} min read</span>
                </div>
                <DialogTitle className="pt-2 font-display text-xl leading-tight sm:text-2xl">{selectedArticle.title}</DialogTitle>
                <DialogDescription className="text-sm leading-relaxed">{selectedArticle.excerpt}</DialogDescription>
              </DialogHeader>
              <div className="space-y-5 text-sm leading-relaxed text-foreground">
                <img src={selectedArticle.image} alt="" className="max-h-64 w-full object-cover" />
                {selectedArticle.body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                <div className="border-l-2 border-primary pl-4">
                  <h4 className="mb-2 font-semibold">Key points</h4>
                  <ul className="list-disc space-y-1 pl-5 text-muted-foreground">
                    {selectedArticle.takeaways.map((point) => <li key={point}>{point}</li>)}
                  </ul>
                </div>
                <div className="border-t border-border pt-4">
                  <h4 className="mb-2 font-semibold">References</h4>
                  <ul className="space-y-2">
                    {selectedArticle.sources.map((source) => (
                      <li key={source.href}><a href={source.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-primary underline-offset-4 hover:underline">{source.label}<ArrowUpRight className="h-3.5 w-3.5" /></a></li>
                    ))}
                  </ul>
                </div>
                <p className="text-xs text-muted-foreground">Educational information only; not financial, legal, or investment advice. Verify important details directly with the linked source.</p>
              </div>
              <div className="flex flex-wrap gap-2 border-t border-border pt-4">
                <Button type="button" variant="outline" onClick={() => toggleSaved(selectedArticle)}>
                  {savedIds.includes(selectedArticle.id) ? <Check className="h-4 w-4" /> : <Bookmark className="h-4 w-4" />}
                  {savedIds.includes(selectedArticle.id) ? "Saved" : "Save for later"}
                </Button>
                <Button type="button" variant="outline" onClick={() => void shareArticle(selectedArticle)}><Share2 className="h-4 w-4" />Copy link</Button>
              </div>
            </DialogContent>
          )}
        </Dialog>
      </div>
    </section>
  );
};

export default BlogNewsSection;
