import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Users, Wifi, Gauge, TrendingUp } from "lucide-react";

const FloatingWidgets = () => {
  const [onlineUsers, setOnlineUsers] = useState(2847);
  const [networkSpeed, setNetworkSpeed] = useState(142);
  const [tps, setTps] = useState(1283);
  const [showSpeedPulse, setShowSpeedPulse] = useState(false);
  const [nearTop, setNearTop] = useState(true);

  useEffect(() => {
    const onScroll = () => setNearTop(window.scrollY < 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setOnlineUsers((v) => v + Math.floor(Math.random() * 12) - 4);
      setNetworkSpeed(Math.floor(80 + Math.random() * 120));
      setTps((v) => Math.max(900, v + Math.floor(Math.random() * 100) - 45));
      setShowSpeedPulse(true);
      setTimeout(() => setShowSpeedPulse(false), 600);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  if (!nearTop) return null;

  return (
    <>
      {/* Online Users Badge - top left */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 2, duration: 0.5 }}
        className="fixed top-20 left-4 z-40 flex items-center gap-2 px-3 py-2 rounded-full bg-card/90 border border-border backdrop-blur-xl shadow-lg"
      >
        <span className="relative flex h-2.5 w-2.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-60" />
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-primary" />
        </span>
        <Users className="w-3.5 h-3.5 text-primary" />
        <span className="text-xs font-display font-bold text-foreground">
          {onlineUsers.toLocaleString()}
        </span>
        <span className="text-[10px] text-muted-foreground">demo users</span>
      </motion.div>

      {/* Network Speed - bottom left */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 3, duration: 0.5 }}
        className="fixed bottom-6 left-4 z-40 flex flex-col gap-1 px-3 py-2 rounded-xl bg-card/90 border border-border backdrop-blur-xl shadow-lg"
      >
        <div className="flex items-center gap-2">
          <Wifi className={`w-3.5 h-3.5 ${showSpeedPulse ? "text-primary" : "text-muted-foreground"} transition-colors`} />
          <span className="text-[10px] text-muted-foreground uppercase tracking-wider">Demo network</span>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1">
            <Gauge className="w-3 h-3 text-primary" />
            <span className="text-xs font-display font-bold text-foreground">{networkSpeed}ms</span>
          </div>
          <div className="w-px h-3 bg-border" />
          <div className="flex items-center gap-1">
            <TrendingUp className="w-3 h-3 text-primary" />
            <span className="text-xs font-display font-bold text-foreground">{tps.toLocaleString()}</span>
            <span className="text-[9px] text-muted-foreground">TPS</span>
          </div>
        </div>
        {/* Mini speed bar */}
        <div className="h-1 w-full rounded-full bg-secondary overflow-hidden">
          <motion.div
            className="h-full rounded-full bg-primary"
            animate={{ width: `${Math.min(100, (networkSpeed / 200) * 100)}%` }}
            transition={{ duration: 0.5 }}
          />
        </div>
      </motion.div>
    </>
  );
};

export default FloatingWidgets;
