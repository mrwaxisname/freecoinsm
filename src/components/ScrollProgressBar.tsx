import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const ScrollProgressBar = () => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(h > 0 ? (window.scrollY / h) * 100 : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Modernization: Sleeker top progress bar */}
      <div className="fixed top-0 left-0 right-0 z-[100] h-[4px] bg-secondary/20">
        <motion.div
          className="h-full bg-gradient-to-r from-primary/50 via-primary to-primary shadow-[0_0_15px_rgba(34,197,94,0.5)]"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
        />
      </div>

      <AnimatePresence>
        {progress > 10 && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.8 }}
            className="fixed bottom-8 left-8 z-[60]"
          >
            {/* Back to top button with progress ring */}
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              aria-label="Back to top"
              className="group relative w-12 h-12 rounded-full bg-card/80 backdrop-blur-lg border border-border shadow-2xl flex items-center justify-center text-primary transition-all hover:border-primary hover:scale-110 active:scale-95 overflow-hidden"
            >
              {/* Circular progress background */}
              <svg className="absolute inset-0 w-full h-full -rotate-90">
                <circle
                  cx="24"
                  cy="24"
                  r="22"
                  fill="transparent"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="text-primary/10"
                />
                <circle
                  cx="24"
                  cy="24"
                  r="22"
                  fill="transparent"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeDasharray={2 * Math.PI * 22}
                  strokeDashoffset={2 * Math.PI * 22 * (1 - progress / 100)}
                  className="text-primary transition-all duration-300 ease-out"
                />
              </svg>
              <ArrowUp className="w-5 h-5 relative z-10 group-hover:-translate-y-1 transition-transform" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default ScrollProgressBar;
