import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const LOGIN_URL = "https://freecoinsms.site/login";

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
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center font-display font-bold text-primary-foreground text-sm">F</div>
          <span className="font-display font-bold text-foreground tracking-wider">FREECOINSMS</span>
        </div>
        <div className="hidden md:flex items-center gap-8">
          {["Home", "Features", "About", "Contact"].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="text-muted-foreground hover:text-primary transition-colors text-sm">
              {item}
            </a>
          ))}
          <a href={LOGIN_URL} className="text-muted-foreground hover:text-primary transition-colors text-sm">Login</a>
          <a href={LOGIN_URL} className="bg-primary text-primary-foreground px-5 py-2 rounded-lg font-semibold text-sm hover:opacity-90 transition-opacity">
            Get Started
          </a>
        </div>
        <button className="md:hidden text-foreground" onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <div className="md:hidden bg-background border-t border-border p-4 space-y-3">
          {["Home", "Features", "About", "Contact"].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="block text-muted-foreground hover:text-primary text-sm">{item}</a>
          ))}
          <a href={LOGIN_URL} className="block text-muted-foreground hover:text-primary text-sm">Login</a>
          <a href={LOGIN_URL} className="block w-full bg-primary text-primary-foreground py-2 rounded-lg font-semibold text-sm text-center">Get Started</a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
