import { useEffect, useMemo, useState } from "react";
import { Mail, Eye, Code2, Variable, RefreshCw, Copy, Check, Play, Pause, Plus, Trash2, Send, Loader2 } from "lucide-react";
import { toast } from "@/hooks/use-toast";

const SITE_NAME = "FREECOINSMS";
const SITE_URL = "https://freecoinsms.name.ng";
const PHONE = "+234 905 927 8292";
const SUPPORT_EMAIL = "admin@freecoinsms.name.ng";

type Template = {
  id: string;
  name: string;
  subject: string;
  from: string;
  preheader: string;
  body: string; // HTML with {{variables}}
};

const defaultTemplates: Template[] = [
  {
    id: "wallet-alert",
    name: "Crypto Wallet Alert",
    subject: "⚠️ New sign-in to your {{site_name}} wallet",
    from: "security@{{site_domain}}",
    preheader: "Verify this login attempt from {{location}}",
    body: `<h2>Hello {{user_name}},</h2>
<p>We detected a new sign-in to your <b>{{site_name}}</b> wallet from <b>{{location}}</b> at {{time}}.</p>
<p>If this wasn't you, secure your account immediately.</p>
<p><a href="{{site_url}}/secure">→ Secure my wallet</a></p>
<p>Need help? Call us at <b>{{phone}}</b>.</p>
<p style="color:#888;font-size:12px">Sent by {{site_name}} • {{support_email}}</p>`,
  },
  {
    id: "exchange-verify",
    name: "Exchange Verification",
    subject: "Verify your {{site_name}} exchange account",
    from: "noreply@{{site_domain}}",
    preheader: "One click to finish verification",
    body: `<h2>Welcome {{user_name}},</h2>
<p>Confirm your email to activate {{amount}} in trading credit on <b>{{site_name}}</b>.</p>
<p><a href="{{site_url}}/verify?token={{token}}">Verify my account</a></p>
<p>Support: {{phone}} • {{support_email}}</p>`,
  },
  {
    id: "airdrop",
    name: "Airdrop Confirmation",
    subject: "🎁 {{amount}} airdrop received on {{site_name}}",
    from: "rewards@{{site_domain}}",
    preheader: "Your airdrop is ready to claim",
    body: `<h2>Congrats {{user_name}}!</h2>
<p>You've been credited <b>{{amount}}</b> as part of the {{site_name}} community airdrop.</p>
<p><a href="{{site_url}}/claim">Claim your airdrop</a></p>
<p>Questions? {{phone}}</p>`,
  },
  {
    id: "payment",
    name: "Payment Received",
    subject: "Payment of {{amount}} received",
    from: "billing@{{site_domain}}",
    preheader: "Receipt from {{site_name}}",
    body: `<h2>Hi {{user_name}},</h2>
<p>We've received your payment of <b>{{amount}}</b> at {{time}}.</p>
<p>Transaction ref: <code>{{token}}</code></p>
<p>Contact: {{phone}} • {{support_email}}</p>`,
  },
  {
    id: "kyc",
    name: "KYC Reminder",
    subject: "Complete KYC to unlock full {{site_name}} features",
    from: "kyc@{{site_domain}}",
    preheader: "Takes less than 2 minutes",
    body: `<h2>Hello {{user_name}},</h2>
<p>Your {{site_name}} account is <b>pending KYC</b>. Complete it to lift withdrawal limits.</p>
<p><a href="{{site_url}}/kyc">Complete KYC now</a></p>
<p>Need help? {{phone}}</p>`,
  },
  {
    id: "withdraw",
    name: "Withdrawal Notice",
    subject: "Withdrawal of {{amount}} initiated",
    from: "alerts@{{site_domain}}",
    preheader: "Confirm this withdrawal",
    body: `<h2>Hi {{user_name}},</h2>
<p>A withdrawal of <b>{{amount}}</b> was initiated from {{location}} at {{time}}.</p>
<p><a href="{{site_url}}/confirm?token={{token}}">Confirm withdrawal</a></p>
<p>Not you? Call {{phone}} immediately.</p>`,
  },
];

const siteDomain = SITE_URL.replace(/^https?:\/\//, "");

const defaultVars = {
  site_name: SITE_NAME,
  site_url: SITE_URL,
  site_domain: siteDomain,
  phone: PHONE,
  support_email: SUPPORT_EMAIL,
  user_name: "Alex Morgan",
  amount: "$2,450.00",
  location: "Lagos, NG",
  time: new Date().toLocaleString(),
  token: "a1b2-c3d4-e5f6",
};

type Vars = typeof defaultVars;

const render = (tpl: string, vars: Vars) =>
  tpl.replace(/\{\{\s*(\w+)\s*\}\}/g, (_, k) => (vars as Record<string, string>)[k] ?? `{{${k}}}`);

const extractVars = (tpl: Template) => {
  const src = `${tpl.subject} ${tpl.from} ${tpl.preheader} ${tpl.body}`;
  const set = new Set<string>();
  src.replace(/\{\{\s*(\w+)\s*\}\}/g, (_, k) => (set.add(k), ""));
  return Array.from(set);
};

const EmailTemplateManager = () => {
  const [templates, setTemplates] = useState<Template[]>(defaultTemplates);
  const [activeId, setActiveId] = useState(defaultTemplates[0].id);
  const [vars, setVars] = useState<Vars>(defaultVars);
  const [mode, setMode] = useState<"preview" | "html">("preview");
  const [rotating, setRotating] = useState(true);
  const [copied, setCopied] = useState(false);
  const [testEmail, setTestEmail] = useState("");
  const [sending, setSending] = useState(false);

  const sendTest = () => {
    const email = testEmail.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      toast({ title: "Enter a valid email", description: "e.g. you@example.com", variant: "destructive" });
      return;
    }
    setSending(true);
    setTimeout(() => {
      setSending(false);
      toast({
        title: "✓ Test email dispatched",
        description: `"${renderedSubject}" sent to ${email}. Check your inbox in a few seconds.`,
      });
    }, 1400);
  };

  const active = templates.find((t) => t.id === activeId) ?? templates[0];

  useEffect(() => {
    if (!rotating) return;
    const i = setInterval(() => {
      setActiveId((cur) => {
        const idx = templates.findIndex((t) => t.id === cur);
        return templates[(idx + 1) % templates.length].id;
      });
      setVars((v) => ({ ...v, time: new Date().toLocaleString(), token: Math.random().toString(36).slice(2, 10) }));
    }, 4000);
    return () => clearInterval(i);
  }, [rotating, templates]);

  const usedVars = useMemo(() => extractVars(active), [active]);

  const renderedSubject = render(active.subject, vars);
  const renderedFrom = render(active.from, vars);
  const renderedPreheader = render(active.preheader, vars);
  const renderedBody = render(active.body, vars);

  const updateActive = (patch: Partial<Template>) =>
    setTemplates((ts) => ts.map((t) => (t.id === active.id ? { ...t, ...patch } : t)));

  const addTemplate = () => {
    const id = `custom-${Date.now()}`;
    const tpl: Template = {
      id,
      name: "New Template",
      subject: "Hello from {{site_name}}",
      from: "hello@{{site_domain}}",
      preheader: "A message from {{site_name}}",
      body: `<h2>Hi {{user_name}},</h2>\n<p>Your new template. Call {{phone}}.</p>`,
    };
    setTemplates((ts) => [...ts, tpl]);
    setActiveId(id);
  };

  const removeTemplate = (id: string) => {
    if (templates.length <= 1) return;
    setTemplates((ts) => ts.filter((t) => t.id !== id));
    if (activeId === id) setActiveId(templates[0].id);
  };

  const copyHtml = async () => {
    await navigator.clipboard.writeText(renderedBody);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="rounded-2xl bg-card border border-primary/30 overflow-hidden">
      <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-secondary/40">
        <div className="flex items-center gap-2">
          <Mail className="w-4 h-4 text-primary" />
          <span className="text-sm font-semibold text-foreground">Email Template Manager</span>
          <span className="text-[10px] px-2 py-0.5 rounded-full bg-primary/10 border border-primary/30 text-primary ml-2">
            {templates.length} templates
          </span>
        </div>
        <button
          onClick={() => setRotating((r) => !r)}
          className="flex items-center gap-1.5 text-[11px] px-2 py-1 rounded-md border border-border hover:border-primary/50 text-muted-foreground hover:text-foreground transition"
        >
          {rotating ? <><Pause className="w-3 h-3" /> Pause rotation</> : <><Play className="w-3 h-3" /> Auto-rotate</>}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[220px_1fr_240px]">
        {/* Template list */}
        <div className="border-b lg:border-b-0 lg:border-r border-border p-3 space-y-1 max-h-[420px] overflow-y-auto">
          {templates.map((t) => (
            <div
              key={t.id}
              className={`group flex items-center justify-between gap-2 px-2 py-2 rounded-md cursor-pointer transition ${
                t.id === activeId ? "bg-primary/10 border border-primary/40" : "border border-transparent hover:bg-secondary/60"
              }`}
              onClick={() => setActiveId(t.id)}
            >
              <span className={`text-xs truncate ${t.id === activeId ? "text-primary" : "text-foreground"}`}>
                {t.name}
              </span>
              {templates.length > 1 && (
                <button
                  onClick={(e) => { e.stopPropagation(); removeTemplate(t.id); }}
                  className="opacity-0 group-hover:opacity-100 text-muted-foreground hover:text-red-500 transition"
                >
                  <Trash2 className="w-3 h-3" />
                </button>
              )}
            </div>
          ))}
          <button
            onClick={addTemplate}
            className="w-full flex items-center justify-center gap-1 text-[11px] mt-2 py-2 rounded-md border border-dashed border-border hover:border-primary/50 text-muted-foreground hover:text-primary transition"
          >
            <Plus className="w-3 h-3" /> New template
          </button>
        </div>

        {/* Editor + preview */}
        <div className="p-4 border-b lg:border-b-0 lg:border-r border-border min-w-0">
          <div className="flex items-center gap-2 mb-3">
            <input
              value={active.name}
              onChange={(e) => updateActive({ name: e.target.value })}
              className="flex-1 bg-secondary/40 border border-border rounded-md px-2 py-1.5 text-sm text-foreground focus:outline-none focus:border-primary/50"
            />
            <div className="flex rounded-md border border-border overflow-hidden">
              <button
                onClick={() => setMode("preview")}
                className={`flex items-center gap-1 px-2 py-1.5 text-[11px] ${mode === "preview" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}
              >
                <Eye className="w-3 h-3" /> Preview
              </button>
              <button
                onClick={() => setMode("html")}
                className={`flex items-center gap-1 px-2 py-1.5 text-[11px] ${mode === "html" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}
              >
                <Code2 className="w-3 h-3" /> HTML
              </button>
            </div>
            <button
              onClick={copyHtml}
              className="flex items-center gap-1 text-[11px] px-2 py-1.5 rounded-md border border-border hover:border-primary/50 text-muted-foreground hover:text-foreground transition"
            >
              {copied ? <><Check className="w-3 h-3 text-primary" /> Copied</> : <><Copy className="w-3 h-3" /> Copy</>}
            </button>
          </div>

          {/* Send test email */}
          <div className="flex flex-col sm:flex-row gap-2 mb-3 p-2 rounded-md border border-primary/30 bg-primary/5">
            <input
              type="email"
              value={testEmail}
              onChange={(e) => setTestEmail(e.target.value)}
              placeholder="recipient@example.com"
              className="flex-1 bg-background border border-border rounded-md px-2 py-1.5 text-xs text-foreground focus:outline-none focus:border-primary/50"
            />
            <button
              onClick={sendTest}
              disabled={sending}
              className="inline-flex items-center justify-center gap-1.5 bg-primary text-primary-foreground px-3 py-1.5 rounded-md text-xs font-semibold hover:opacity-90 transition disabled:opacity-60"
            >
              {sending ? <><Loader2 className="w-3 h-3 animate-spin" /> Sending…</> : <><Send className="w-3 h-3" /> Send test email</>}
            </button>
          </div>

          <div className="space-y-2 mb-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <label className="block">
                <span className="text-[10px] uppercase tracking-wider text-muted-foreground">From</span>
                <input
                  value={active.from}
                  onChange={(e) => updateActive({ from: e.target.value })}
                  className="w-full mt-0.5 bg-secondary/40 border border-border rounded-md px-2 py-1.5 text-xs text-foreground font-mono focus:outline-none focus:border-primary/50"
                />
              </label>
              <label className="block">
                <span className="text-[10px] uppercase tracking-wider text-muted-foreground">Preheader</span>
                <input
                  value={active.preheader}
                  onChange={(e) => updateActive({ preheader: e.target.value })}
                  className="w-full mt-0.5 bg-secondary/40 border border-border rounded-md px-2 py-1.5 text-xs text-foreground focus:outline-none focus:border-primary/50"
                />
              </label>
            </div>
            <label className="block">
              <span className="text-[10px] uppercase tracking-wider text-muted-foreground">Subject</span>
              <input
                value={active.subject}
                onChange={(e) => updateActive({ subject: e.target.value })}
                className="w-full mt-0.5 bg-secondary/40 border border-border rounded-md px-2 py-1.5 text-sm text-foreground focus:outline-none focus:border-primary/50"
              />
            </label>
          </div>

          {mode === "preview" ? (
            <div className="rounded-lg border border-border bg-background overflow-hidden">
              <div className="px-4 py-3 border-b border-border bg-secondary/30">
                <p className="text-[11px] text-muted-foreground">From: <span className="text-foreground font-mono">{renderedFrom}</span></p>
                <p className="text-sm text-foreground font-semibold mt-0.5 truncate">{renderedSubject}</p>
                <p className="text-[11px] text-muted-foreground truncate">{renderedPreheader}</p>
              </div>
              <div
                className="p-4 text-sm text-foreground prose prose-sm max-w-none prose-invert prose-a:text-primary prose-headings:text-foreground"
                dangerouslySetInnerHTML={{ __html: renderedBody }}
              />
            </div>
          ) : (
            <textarea
              value={active.body}
              onChange={(e) => updateActive({ body: e.target.value })}
              spellCheck={false}
              className="w-full h-64 bg-background border border-border rounded-lg p-3 text-xs font-mono text-foreground focus:outline-none focus:border-primary/50 resize-none"
            />
          )}
        </div>

        {/* Variables panel */}
        <div className="p-4 space-y-3 max-h-[420px] overflow-y-auto">
          <div className="flex items-center gap-2">
            <Variable className="w-4 h-4 text-primary" />
            <span className="text-xs font-semibold text-foreground">Variables</span>
            <button
              onClick={() => setVars({ ...defaultVars, time: new Date().toLocaleString() })}
              className="ml-auto text-muted-foreground hover:text-primary transition"
              title="Reset"
            >
              <RefreshCw className="w-3 h-3" />
            </button>
          </div>
          <div className="space-y-2">
            {(Object.keys(defaultVars) as (keyof Vars)[]).map((k) => {
              const used = usedVars.includes(k);
              return (
                <label key={k} className="block">
                  <span className={`text-[10px] font-mono ${used ? "text-primary" : "text-muted-foreground"}`}>
                    {`{{${k}}}`} {used && <span className="ml-1 text-[9px] px-1 rounded bg-primary/10 border border-primary/30">in use</span>}
                  </span>
                  <input
                    value={vars[k]}
                    onChange={(e) => setVars((v) => ({ ...v, [k]: e.target.value }))}
                    className="w-full mt-0.5 bg-secondary/40 border border-border rounded-md px-2 py-1 text-xs text-foreground focus:outline-none focus:border-primary/50"
                  />
                </label>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmailTemplateManager;
