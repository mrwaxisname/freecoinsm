import { useState, useEffect } from "react";
import AnimatedLogo from "@/components/AnimatedLogo";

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
    <footer className="border-t border-border py-12 px-4 relative">
      <div className="container mx-auto max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="mb-4">
              <AnimatedLogo size="sm" />
            </div>
            <p className="text-muted-foreground text-xs leading-relaxed">
              The most advanced AI-powered crypto wallet mailer. Send, flash, and generate receipts with complete privacy.
            </p>
          </div>
          <div>
            <h4 className="text-foreground font-semibold text-sm mb-3">Quick Links</h4>
            <div className="space-y-2">
              {["Home", "Features", "About"].map((item) => (
                <a key={item} href={`#${item.toLowerCase()}`} className="block text-muted-foreground text-xs hover:text-primary transition-colors">{item}</a>
              ))}
              <a href={LOGIN_URL} className="block text-muted-foreground text-xs hover:text-primary transition-colors">Login</a>
            </div>
          </div>
          <div>
            <h4 className="text-foreground font-semibold text-sm mb-3">Platform</h4>
            <div className="space-y-2">
              {["Wallet Mailer", "Receipt Generator", "AI Tools", "API Access"].map((item) => (
                <a key={item} href={LOGIN_URL} className="block text-muted-foreground text-xs hover:text-primary transition-colors">{item}</a>
              ))}
            </div>
          </div>
          <div>
            <h4 className="text-foreground font-semibold text-sm mb-3">Network Stats</h4>
            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <span className="text-muted-foreground">Total Transactions</span>
                <span className="text-primary font-display">{totalTx.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-muted-foreground">Network Status</span>
                <span className="text-primary flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                  Online
                </span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-muted-foreground">Uptime</span>
                <span className="text-primary font-display">99.99%</span>
              </div>
              <div className="flex justify-between text-xs pt-2 border-t border-border/50 mt-2">
                <span className="text-muted-foreground">Support</span>
                <a href="tel:+2348165211547" className="text-primary font-display hover:underline">+234 816 521 1547</a>
              </div>
            </div>
          </div>
        </div>
        <div className="border-t border-border pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-muted-foreground text-xs">© 2026 FREECOINSMS. All rights reserved.</p>
          <div className="flex gap-4">
            {["Privacy", "Terms", "Support"].map((item) => (
              <a key={item} href={LOGIN_URL} className="text-muted-foreground text-xs hover:text-primary transition-colors">{item}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
