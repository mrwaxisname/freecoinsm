import { useEffect, useState } from "react";
import { GraduationCap, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const EducationalDisclaimer = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem("eduDisclaimerClosed")) return;
    const t = setTimeout(() => setVisible(true), 1200);
    return () => clearTimeout(t);
  }, []);

  const close = () => {
    setVisible(false);
    sessionStorage.setItem("eduDisclaimerClosed", "1");
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 60, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 60, opacity: 0 }}
          transition={{ type: "spring", stiffness: 220, damping: 24 }}
          className="fixed bottom-0 left-0 right-0 z-[55] border-t border-primary/30 bg-card/95 backdrop-blur-xl px-4 py-3"
        >
          <div className="container mx-auto flex items-center gap-3 max-w-5xl">
            <GraduationCap className="w-5 h-5 text-primary shrink-0" />
            <p className="text-xs text-muted-foreground leading-relaxed flex-1">
              <span className="text-foreground font-semibold">For educational purposes only.</span>{" "}
              All metrics, activity feeds, simulations and demos on this site are illustrative and
              do not represent real financial data, advice, or guaranteed outcomes.
            </p>
            <button
              onClick={close}
              aria-label="Dismiss educational notice"
              className="shrink-0 text-muted-foreground hover:text-foreground"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export const EducationBadge = ({ className = "" }: { className?: string }) => (
  <span
    className={`inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-[10px] font-display uppercase tracking-widest text-primary ${className}`}
  >
    <GraduationCap className="w-3 h-3" />
    Educational demo
  </span>
);

export default EducationalDisclaimer;
