import { motion } from "framer-motion";
import { useTheme } from "@/hooks/use-theme";

const LOGO_LIGHT = "/app-icon-192.png";
const LOGO_DARK = "/app-icon-dark-192.png";

interface Props {
  size?: "sm" | "md";
}

const AnimatedLogo = ({ size = "md" }: Props) => {
  const dim = size === "sm" ? 32 : 40;
  const fontSize = size === "sm" ? "text-sm" : "text-base";
  const { theme } = useTheme();
  const logoUrl = theme === "dark" ? LOGO_DARK : LOGO_LIGHT;

  return (
    <a href="/" className="flex items-center gap-2.5 group" aria-label="FREECOINSMS home">
      <motion.div
        className="relative rounded-lg overflow-hidden ring-1 ring-primary/40 shadow-md shadow-primary/20"
        style={{ width: dim, height: dim }}
        whileHover={{ scale: 1.06 }}
        transition={{ type: "spring", stiffness: 300, damping: 18 }}
      >
        <img
          src={logoUrl}
          alt="FREECOINSMS logo"
          width={dim}
          height={dim}
          className="w-full h-full object-cover"
          loading="eager"
        />
        <motion.div
          className="absolute inset-0 rounded-lg ring-2 ring-primary/0 group-hover:ring-primary/60"
          animate={{ opacity: [0.3, 0.7, 0.3] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>
      <div className="flex items-center overflow-hidden">
        {"FREECOINSMS".split("").map((char, i) => (
          <motion.span
            key={i}
            className={`font-display font-bold text-foreground tracking-wider ${fontSize}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.04, duration: 0.3 }}
            whileHover={{ color: "hsl(var(--primary))", y: -2 }}
          >
            {char}
          </motion.span>
        ))}
      </div>
    </a>
  );
};

export default AnimatedLogo;
