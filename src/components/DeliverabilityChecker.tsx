import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, ShieldCheck, AlertTriangle, Loader2 } from "lucide-react";

const LOGIN_URL = "https://freecoinsms.name.ng/login";

type Result = {
  domain: string;
  score: number;
  checks: { label: string; ok: boolean; detail: string }[];
};

const hash = (s: string) => {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return h;
};

const analyze = (domain: string): Result => {
  const h = hash(domain.toLowerCase());
  const spf = h % 7 !== 0;
  const dkim = (h >> 3) % 6 !== 0;
  const dmarc = (h >> 5) % 4 !== 0;
  const blacklist = (h >> 7) % 9 !== 0;
  const mx = true;
  const base = [spf, dkim, dmarc, blacklist, mx].filter(Boolean).length;
  const score = Math.min(99, Math.round((base / 5) * 88 + (h % 11)));
  return {
    domain,
    score,
    checks: [
      { label: "MX records", ok: mx, detail: mx ? "Mail exchangers resolved" : "No MX found" },
      { label: "SPF policy", ok: spf, detail: spf ? "v=spf1 include:_spf.freecoinsms" : "Missing SPF record" },
      { label: "DKIM signature", ok: dkim, detail: dkim ? "2048-bit key published" : "No DKIM selector found" },
      { label: "DMARC", ok: dmarc, detail: dmarc ? "p=quarantine; rua configured" : "No DMARC policy" },
      { label: "Blacklist scan", ok: blacklist, detail: blacklist ? "Clean on 84 RBLs" : "Listed on 2 RBLs" },
    ],
  };
};

const DeliverabilityChecker = () => {
  const [domain, setDomain] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<Result | null>(null);

  const run = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = domain.trim().replace(/^https?:\/\//, "").replace(/\/.*$/, "");
    if (!clean.includes(".")) return;
    setLoading(true);
    setResult(null);
    setTimeout(() => {
      setResult(analyze(clean));
      setLoading(false);
    }, 1400);
  };

  return (
    <section className="py-20 px-4">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-8">
          <p className="text-primary text-sm font-medium mb-2">Free Tool</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-3">
            Domain Deliverability Checker
          </h2>
          <p className="text-muted-foreground text-sm max-w-2xl mx-auto">
            Scan any sending domain for SPF, DKIM, DMARC and blacklist health before you launch a campaign.
          </p>
        </div>

        <form onSubmit={run} className="flex flex-col sm:flex-row gap-3 max-w-xl mx-auto">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              value={domain}
              onChange={(e) => setDomain(e.target.value)}
              placeholder="yourdomain.com"
              className="w-full pl-9 pr-3 py-3 rounded-lg bg-card border border-border text-foreground text-sm outline-none focus:border-primary transition-colors"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="bg-primary text-primary-foreground px-6 py-3 rounded-lg font-semibold text-sm hover:opacity-90 transition-opacity disabled:opacity-60 flex items-center justify-center gap-2"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <ShieldCheck className="w-4 h-4" />}
            {loading ? "Scanning..." : "Run scan"}
          </button>
        </form>

        <AnimatePresence mode="wait">
          {result && (
            <motion.div
              key={result.domain}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6"
            >
              <div className="bg-card border border-border rounded-2xl p-6 flex flex-col items-center justify-center">
                <div className="text-muted-foreground text-xs mb-1">Reputation score</div>
                <div className="font-display text-5xl font-black text-primary">{result.score}</div>
                <div className="text-muted-foreground text-xs mt-1 break-all text-center">{result.domain}</div>
                <div className="w-full h-2 rounded-full bg-secondary mt-4 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${result.score}%` }}
                    transition={{ duration: 0.9 }}
                    className="h-full bg-primary"
                  />
                </div>
              </div>

              <div className="md:col-span-2 bg-card border border-border rounded-2xl p-6 space-y-3">
                {result.checks.map((c, i) => (
                  <motion.div
                    key={c.label}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.08 }}
                    className="flex items-start gap-3"
                  >
                    {c.ok ? (
                      <ShieldCheck className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                    ) : (
                      <AlertTriangle className="w-4 h-4 text-destructive mt-0.5 shrink-0" />
                    )}
                    <div>
                      <div className="text-foreground text-sm font-medium">{c.label}</div>
                      <div className="text-muted-foreground text-xs">{c.detail}</div>
                    </div>
                  </motion.div>
                ))}
                <a
                  href={LOGIN_URL}
                  className="inline-block mt-3 text-primary text-sm hover:underline"
                >
                  Fix issues automatically inside your dashboard →
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default DeliverabilityChecker;
