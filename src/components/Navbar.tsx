import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import AnimatedLogo from "@/components/AnimatedLogo";
import ThemeToggle from "@/components/ThemeToggle";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const LOGIN_URL = "https://freecoinsms.name.ng/login";
const sections = [
  { label: "Home", id: "home" },
  { label: "Platform", id: "platform" },
  { label: "Markets", id: "markets" },
  { label: "Tools", id: "tools" },
  { label: "Contact", id: "contact" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 border-b ${scrolled ? "bg-background/95 backdrop-blur-2xl border-border shadow-lg shadow-primary/5" : "bg-transparent backdrop-blur-none border-transparent"}`}>
      <div className="container mx-auto flex items-center justify-between h-16 px-4">
        <AnimatedLogo size="md" />
        <div className="hidden md:flex items-center gap-8">
          {sections.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => {
                e.preventDefault();
                const el = document.getElementById(item.id);
                if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
              }}
              className="text-muted-foreground hover:text-primary transition-colors text-sm"
            >
              {item.label}
            </a>
          ))}
          <Link to="/receipt-safety" className="text-muted-foreground hover:text-primary transition-colors text-sm">Receipt safety</Link>
          <a href={LOGIN_URL} className="text-muted-foreground hover:text-primary transition-colors text-sm">Login</a>
          <Button asChild size="sm"><a href={LOGIN_URL}>Get Started</a></Button>
          <ThemeToggle />
        </div>
        <div className="md:hidden flex items-center gap-2">
          <ThemeToggle />
          <Button variant="ghost" size="icon" onClick={() => setOpen(!open)} aria-label="Toggle menu">
            {open ? <X /> : <Menu />}
          </Button>
        </div>
      </div>
      {open && (
        <div className="md:hidden bg-background border-t border-border p-4 space-y-3">
          {sections.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => {
                e.preventDefault();
                setOpen(false);
                const el = document.getElementById(item.id);
                if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
              }}
              className="block text-muted-foreground hover:text-primary text-sm"
            >
              {item.label}
            </a>
          ))}
          <Link to="/receipt-safety" onClick={() => setOpen(false)} className="block text-muted-foreground hover:text-primary text-sm">Receipt safety</Link>
          <a href={LOGIN_URL} className="block text-muted-foreground hover:text-primary text-sm">Login</a>
          <Button asChild className="w-full"><a href={LOGIN_URL}>Get Started</a></Button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
