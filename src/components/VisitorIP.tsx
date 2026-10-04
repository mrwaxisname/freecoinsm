import { useEffect, useState } from "react";
import { Globe } from "lucide-react";

const VisitorIP = () => {
  const [ip, setIp] = useState<string>("Detecting…");
  const [nearTop, setNearTop] = useState(true);

  useEffect(() => {
    const onScroll = () => setNearTop(window.scrollY < 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ctrl = new AbortController();
    fetch("https://api.ipify.org?format=json", { signal: ctrl.signal })
      .then((r) => r.json())
      .then((d) => setIp(d.ip ?? "Unavailable"))
      .catch(() => !ctrl.signal.aborted && setIp("Unavailable"));
    return () => ctrl.abort();
  }, []);

  if (!nearTop) return null;

  return (
    <div className="fixed top-32 left-4 z-40 flex items-center gap-2 px-3 py-2 rounded-full bg-card/90 border border-border backdrop-blur-xl shadow-lg">
      <Globe className="w-3.5 h-3.5 text-primary" />
      <span className="text-[10px] text-muted-foreground">Your IP</span>
      <span className="text-xs font-display font-bold text-foreground">{ip}</span>
    </div>
  );
};

export default VisitorIP;
