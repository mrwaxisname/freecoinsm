import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import AnimatedLogo from "@/components/AnimatedLogo";
import ThemeToggle from "@/components/ThemeToggle";

const LOGIN_URL = "https://freecoinsms.name.ng/login";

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
          {["Home", "Features", "About", "Contact"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={(e) => {
                e.preventDefault();
                const el = document.getElementById(item.toLowerCase());
                if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
              }}
              className="text-muted-foreground hover:text-primary transition-colors text-sm"
            >
              {item}
            </a>
          ))}
          <a href={LOGIN_URL} className="text-muted-foreground hover:text-primary transition-colors text-sm">Login</a>
          <a href={LOGIN_URL} className="bg-primary text-primary-foreground px-5 py-2 rounded-lg font-semibold text-sm hover:opacity-90 transition-opacity">
            Get Started
          </a>
          <ThemeToggle />
        </div>
        <div className="md:hidden flex items-center gap-2">
          <ThemeToggle />
          <button className="text-foreground" onClick={() => setOpen(!open)} aria-label="Toggle menu">
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      {open && (
        <div className="md:hidden bg-background border-t border-border p-4 space-y-3">
          {["Home", "Features", "About", "Contact"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={(e) => {
                e.preventDefault();
                setOpen(false);
                const el = document.getElementById(item.toLowerCase());
                if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
              }}
              className="block text-muted-foreground hover:text-primary text-sm"
            >
              {item}
            </a>
          ))}
          <a href={LOGIN_URL} className="block text-muted-foreground hover:text-primary text-sm">Login</a>
          <a href={LOGIN_URL} className="block w-full bg-primary text-primary-foreground py-2 rounded-lg font-semibold text-sm text-center">Get Started</a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
