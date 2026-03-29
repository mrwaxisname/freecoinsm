import { useState } from "react";
import { motion } from "framer-motion";
import { Code, Copy, CheckCircle, Terminal, Zap, Clock, Shield } from "lucide-react";

const endpoints = [
  { method: "POST", path: "/v1/transactions/send", desc: "Send crypto to any wallet", latency: "~120ms" },
  { method: "GET", path: "/v1/wallet/balance", desc: "Check wallet balance in real-time", latency: "~45ms" },
  { method: "GET", path: "/v1/transactions/status/:id", desc: "Track transaction status", latency: "~30ms" },
  { method: "POST", path: "/v1/wallet/verify", desc: "Verify wallet ownership", latency: "~80ms" },
];

const codeSnippets: Record<string, string> = {
  curl: `curl -X POST https://api.freecoinsms.io/v1/transactions/send \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "to": "0x1a2b3c...receiver",
    "amount": "0.5",
    "currency": "ETH",
    "network": "mainnet"
  }'`,
  python: `import requests

response = requests.post(
    "https://api.freecoinsms.io/v1/transactions/send",
    headers={"Authorization": "Bearer YOUR_API_KEY"},
    json={
        "to": "0x1a2b3c...receiver",
        "amount": "0.5",
        "currency": "ETH",
        "network": "mainnet"
    }
)
print(response.json())`,
  javascript: `const response = await fetch(
  "https://api.freecoinsms.io/v1/transactions/send",
  {
    method: "POST",
    headers: {
      "Authorization": "Bearer YOUR_API_KEY",
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      to: "0x1a2b3c...receiver",
      amount: "0.5",
      currency: "ETH",
      network: "mainnet",
    }),
  }
);
const data = await response.json();`,
};

const stats = [
  { icon: Zap, label: "99.99% Uptime", desc: "SLA guaranteed" },
  { icon: Clock, label: "< 200ms", desc: "Avg response time" },
  { icon: Shield, label: "Rate Limited", desc: "DDoS protected" },
];

const APIPreviewSection = () => {
  const [activeLang, setActiveLang] = useState<keyof typeof codeSnippets>("curl");
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(codeSnippets[activeLang]);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/20 bg-primary/5 text-xs text-primary mb-4">
            <Terminal className="w-3.5 h-3.5" />
            Developer API
          </div>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-3">
            Powerful <span className="text-primary text-glow">REST API</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto text-sm">
            Integrate FREECOINSMS into your applications with our developer-friendly API.
          </p>
        </div>

        {/* API stats */}
        <div className="grid grid-cols-3 gap-4 max-w-md mx-auto mb-10">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <s.icon className="w-5 h-5 text-primary mx-auto mb-1" />
              <p className="font-display font-bold text-foreground text-sm">{s.label}</p>
              <p className="text-muted-foreground text-xs">{s.desc}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Endpoints list */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
              <Code className="w-4 h-4 text-primary" /> Available Endpoints
            </h3>
            {endpoints.map((ep, i) => (
              <motion.div
                key={ep.path}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-4 rounded-xl bg-card border border-border hover:border-primary/30 transition-all"
              >
                <div className="flex items-center gap-3 mb-1">
                  <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded ${
                    ep.method === "POST" ? "bg-primary/15 text-primary" : "bg-accent text-accent-foreground"
                  }`}>
                    {ep.method}
                  </span>
                  <code className="text-xs text-foreground font-mono">{ep.path}</code>
                  <span className="ml-auto text-[10px] text-muted-foreground">{ep.latency}</span>
                </div>
                <p className="text-muted-foreground text-xs pl-14">{ep.desc}</p>
              </motion.div>
            ))}
          </div>

          {/* Code snippet */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
                <Terminal className="w-4 h-4 text-primary" /> Quick Start
              </h3>
              <div className="flex gap-1">
                {Object.keys(codeSnippets).map((lang) => (
                  <button
                    key={lang}
                    onClick={() => setActiveLang(lang as keyof typeof codeSnippets)}
                    className={`px-3 py-1 rounded-lg text-xs font-mono transition-all ${
                      activeLang === lang
                        ? "bg-primary text-primary-foreground"
                        : "bg-secondary text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {lang}
                  </button>
                ))}
              </div>
            </div>
            <div className="relative rounded-xl bg-card border border-border overflow-hidden">
              <div className="flex items-center justify-between px-4 py-2 border-b border-border bg-secondary/30">
                <div className="flex gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-destructive/60" />
                  <span className="w-3 h-3 rounded-full bg-muted-foreground/60" />
                  <span className="w-3 h-3 rounded-full bg-primary/60" />
                </div>
                <button onClick={handleCopy} className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-primary transition-colors">
                  {copied ? <CheckCircle className="w-3.5 h-3.5 text-primary" /> : <Copy className="w-3.5 h-3.5" />}
                  {copied ? "Copied!" : "Copy"}
                </button>
              </div>
              <pre className="p-4 overflow-x-auto text-xs font-mono text-foreground/80 leading-relaxed">
                <code>{codeSnippets[activeLang]}</code>
              </pre>
            </div>

            {/* Response preview */}
            <div className="mt-4 rounded-xl bg-card border border-border p-4">
              <p className="text-xs text-muted-foreground mb-2">Response — 200 OK</p>
              <pre className="text-xs font-mono text-primary/80 leading-relaxed">{`{
  "id": "tx_8f3k2j1...",
  "status": "confirmed",
  "amount": "0.5",
  "currency": "ETH",
  "fee": "0.0002",
  "timestamp": "2026-03-29T14:23:01Z"
}`}</pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default APIPreviewSection;
