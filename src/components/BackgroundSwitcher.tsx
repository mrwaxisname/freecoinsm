import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Binary, Grid3X3, Layers } from "lucide-react";
import { useState } from "react";

export type BgMode = "particles" | "matrix" | "grid" | "none";

const options: { mode: BgMode; icon: typeof Sparkles; label: string }[] = [
  { mode: "particles", icon: Sparkles, label: "Particles" },
  { mode: "matrix", icon: Binary, label: "Matrix" },
  { mode: "grid", icon: Grid3X3, label: "Grid" },
  { mode: "none", icon: Layers, label: "Clean" },
];

interface Props {
  current: BgMode;
  onChange: (mode: BgMode) => void;
}

const BackgroundSwitcher = ({ current, onChange }: Props) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.div
      className="fixed bottom-24 right-6 z-50 flex flex-col-reverse items-end gap-2"
      onHoverStart={() => setExpanded(true)}
      onHoverEnd={() => setExpanded(false)}
    >
      {/* Toggle button */}
      <motion.button
        onClick={() => setExpanded(!expanded)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="w-12 h-12 rounded-full bg-card border border-border flex items-center justify-center shadow-lg shadow-primary/10 hover:border-primary/50 transition-colors"
        title="Switch Background"
      >
        <Layers className="w-5 h-5 text-primary" />
      </motion.button>

      {/* Options */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.9 }}
            transition={{ duration: 0.2 }}
            className="flex flex-col gap-1.5 p-2 rounded-xl bg-card/95 border border-border backdrop-blur-xl shadow-xl"
          >
            {options.map((opt) => {
              const Icon = opt.icon;
              const active = current === opt.mode;
              return (
                <motion.button
                  key={opt.mode}
                  onClick={() => {
                    onChange(opt.mode);
                    setExpanded(false);
                  }}
                  whileHover={{ x: -4 }}
                  className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                    active
                      ? "bg-primary/15 text-primary border border-primary/30"
                      : "text-muted-foreground hover:text-foreground hover:bg-secondary/60 border border-transparent"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {opt.label}
                  {active && (
                    <motion.span
                      layoutId="bg-active"
                      className="w-1.5 h-1.5 rounded-full bg-primary ml-auto"
                    />
                  )}
                </motion.button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default BackgroundSwitcher;
