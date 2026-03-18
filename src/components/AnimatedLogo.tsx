import { motion } from "framer-motion";

interface Props {
  size?: "sm" | "md";
}

const AnimatedLogo = ({ size = "md" }: Props) => {
  const dim = size === "sm" ? 28 : 34;
  const fontSize = size === "sm" ? "text-sm" : "text-base";

  return (
    <div className="flex items-center gap-2.5">
      {/* Animated hexagon logo mark */}
      <div className="relative" style={{ width: dim, height: dim }}>
        {/* Outer glow ring */}
        <motion.div
          className="absolute inset-0 rounded-lg bg-primary/20"
          animate={{
            scale: [1, 1.4, 1],
            opacity: [0.4, 0, 0.4],
          }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
        />
        {/* Spinning border */}
        <motion.div
          className="absolute inset-0"
          animate={{ rotate: 360 }}
          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
        >
          <div
            className="w-full h-full rounded-lg"
            style={{
              background: `conic-gradient(from 0deg, hsl(var(--primary)), transparent 30%, transparent 70%, hsl(var(--primary)))`,
              padding: 1.5,
            }}
          >
            <div className="w-full h-full rounded-lg bg-background" />
          </div>
        </motion.div>
        {/* Inner icon */}
        <motion.div
          className="absolute inset-0 flex items-center justify-center"
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        >
          <span
            className="font-display font-black text-primary text-glow"
            style={{ fontSize: dim * 0.48 }}
          >
            F
          </span>
        </motion.div>
        {/* Corner accent dots */}
        {["-top-0.5 -right-0.5", "-bottom-0.5 -left-0.5"].map((pos, i) => (
          <motion.span
            key={i}
            className={`absolute ${pos} w-1 h-1 rounded-full bg-primary`}
            animate={{ opacity: [1, 0.3, 1] }}
            transition={{ duration: 2, repeat: Infinity, delay: i * 1 }}
          />
        ))}
      </div>
      {/* Animated text */}
      <div className="flex items-center overflow-hidden">
        {"FREECOINSMS".split("").map((char, i) => (
          <motion.span
            key={i}
            className={`font-display font-bold text-foreground tracking-wider ${fontSize}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05, duration: 0.3 }}
            whileHover={{ color: "hsl(var(--primary))", y: -2 }}
          >
            {char}
          </motion.span>
        ))}
      </div>
    </div>
  );
};

export default AnimatedLogo;
