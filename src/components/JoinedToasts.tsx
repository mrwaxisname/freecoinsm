import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { UserPlus, CheckCircle2 } from "lucide-react";

const names = [
  "Michael", "Sarah", "James", "Aisha", "Carlos", "Yuki", "Liam", "Fatima",
  "David", "Emma", "Ahmed", "Sofia", "Daniel", "Priya", "Lucas", "Chloe",
  "Ethan", "Zara", "Noah", "Mia", "Oliver", "Layla", "Jacob", "Amara",
];
const countries = ["🇺🇸", "🇬🇧", "🇳🇬", "🇩🇪", "🇫🇷", "🇯🇵", "🇧🇷", "🇨🇦", "🇦🇺", "🇮🇳", "🇿🇦", "🇰🇷", "🇪🇸", "🇲🇽"];
const actions = [
  "just signed up",
  "purchased a license",
  "activated V2.0",
  "joined the platform",
  "verified their wallet",
  "upgraded to Pro",
];

type Toast = { id: number; name: string; flag: string; action: string };

const JoinedToasts = () => {
  const [toasts, setToasts] = useState<Toast[]>([]);

  useEffect(() => {
    let mounted = true;
    const spawn = () => {
      if (!mounted) return;
      const id = Date.now() + Math.random();
      const toast: Toast = {
        id,
        name: names[Math.floor(Math.random() * names.length)],
        flag: countries[Math.floor(Math.random() * countries.length)],
        action: actions[Math.floor(Math.random() * actions.length)],
      };
      setToasts((t) => [...t, toast]);
      setTimeout(() => {
        setToasts((t) => t.filter((x) => x.id !== id));
      }, 4500);
    };

    const initial = setTimeout(spawn, 4000);
    const interval = setInterval(spawn, 8000);
    return () => {
      mounted = false;
      clearTimeout(initial);
      clearInterval(interval);
    };
  }, []);

  return (
    <div className="fixed bottom-24 left-4 z-40 flex flex-col gap-2 pointer-events-none">
      <AnimatePresence>
        {toasts.map((t) => (
          <motion.div
            key={t.id}
            initial={{ opacity: 0, x: -50, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -50, scale: 0.9 }}
            transition={{ type: "spring", stiffness: 200, damping: 20 }}
            className="flex items-center gap-3 px-4 py-2.5 rounded-xl bg-card/95 border border-primary/30 backdrop-blur-xl shadow-lg max-w-xs"
          >
            <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
              <UserPlus className="w-4 h-4 text-primary" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-semibold text-foreground flex items-center gap-1">
                <span>{t.flag}</span> {t.name}
              </p>
              <p className="text-[10px] text-muted-foreground truncate">{t.action}</p>
            </div>
            <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};

export default JoinedToasts;
