import { useState, useEffect } from "react";
import AnimatedLogo from "@/components/AnimatedLogo";
import { Globe, Shield, Terminal, Zap } from "lucide-react";
import { Link } from "react-router-dom";
import { HOMEPAGE_SECTIONS } from "@/lib/homepage-sections";

const LOGIN_URL = "https://freecoinsms.name.ng/login";

const Footer = () => {
  const [totalTx, setTotalTx] = useState(1458923);

  useEffect(() => {
    const interval = setInterval(() => {
      setTotalTx((v) => v + Math.floor(Math.random() * 10) + 1);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <footer className="border-t border-border/50 py-20 px-4 relative overflow-hidden bg-secondary/5">
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />
      
      <div className="container mx-auto max-w-6xl relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <div className="mb-4">
              <AnimatedLogo size="md" />
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-xs">
              Pioneering the next generation of AI-driven crypto wallet control and secure transaction protocols.
            </p>
            <div className="flex gap-4">
              {[Terminal, Shield, Globe, Zap].map((Icon, i) => (
                <div key={i} className="w-10 h-10 rounded-xl bg-card border border-border flex items-center justify-center text-primary/60 hover:text-primary transition-colors hover:border-primary/40 cursor-pointer">
                  <Icon className="w-5 h-5" />
                </div>
              ))}
            </div>
          </div>
          
          <div>
            <h4 className="text-foreground font-black uppercase tracking-[0.2em] text-xs mb-6">Navigation</h4>
            <ul className="space-y-4">
              {[["Home", "home"], ["Platform", "platform"], ["Markets", "markets"], ["Tools", "tools"], ["Security", "security"], ["Contact", "contact"]].map(([label, id]) => (
                <li key={id}>
                  <a href={`#${id}`} className="text-muted-foreground text-sm font-medium hover:text-primary transition-all flex items-center gap-2 group">
                    <span className="w-1 h-px bg-primary/0 group-hover:w-3 group-hover:bg-primary transition-all" />
                    {label}
                  </a>
                </li>
              ))}
              <li><Link to="/receipt-safety" className="text-muted-foreground text-sm font-medium hover:text-primary">Receipt verification & invoices</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-foreground font-black uppercase tracking-[0.2em] text-xs mb-6">Ecosystem</h4>
            <ul className="space-y-4">
              {["Wallet Mailer", "AI Diagnostics", "API Core", "Mobile Beta"].map((item) => (
                <li key={item}>
                  <a href={LOGIN_URL} className="text-muted-foreground text-sm font-medium hover:text-primary transition-all flex items-center gap-2 group">
                    <span className="w-1 h-px bg-primary/0 group-hover:w-3 group-hover:bg-primary transition-all" />
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-card/50 backdrop-blur-sm border border-border/50 rounded-[2rem] p-8">
            <h4 className="text-foreground font-black uppercase tracking-[0.2em] text-xs mb-6">Network Health</h4>
            <div className="space-y-5">
              <div className="space-y-1">
                <span className="text-muted-foreground text-[10px] font-bold uppercase tracking-widest">Total Processes</span>
                <p className="text-primary font-display font-black text-xl tabular-nums">{totalTx.toLocaleString()}</p>
              </div>
              <div className="flex justify-between items-center text-xs pt-4 border-t border-border/50">
                <span className="text-muted-foreground font-medium">Core Status</span>
                <span className="text-primary flex items-center gap-2 font-bold">
                  <span className="w-2 h-2 rounded-full bg-primary animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.6)]" />
                  Operational
                </span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-muted-foreground font-medium">API Latency</span>
                <span className="text-primary font-bold">14ms</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-border/50 pt-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col items-center md:items-start gap-1">
            <p className="text-muted-foreground text-xs font-medium">© 2026 FREECOINSMS PROTOCOL. All rights reserved.</p>
            <p className="text-[10px] text-muted-foreground/60 font-mono tracking-tighter">v2.0.84-stable • build:8f3a2c</p>
          </div>
          
          <div className="flex gap-8">
            {["Security Audit", "Privacy Policy", "Legal"].map((item) => (
              <a key={item} href={LOGIN_URL} className="text-muted-foreground text-xs font-bold uppercase tracking-widest hover:text-primary transition-colors">{item}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
