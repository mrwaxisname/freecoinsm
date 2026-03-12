const Footer = () => {
  return (
    <footer className="border-t border-border py-8 px-4">
      <div className="container mx-auto max-w-6xl flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-primary flex items-center justify-center font-display font-bold text-primary-foreground text-xs">F</div>
          <span className="font-display font-bold text-foreground tracking-wider text-sm">FREECOINSMS</span>
        </div>
        <p className="text-muted-foreground text-xs">© 2026 FREECOINSMS. Demo platform only.</p>
      </div>
    </footer>
  );
};

export default Footer;
