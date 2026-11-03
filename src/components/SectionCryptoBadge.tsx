import { useMemo } from "react";
import { motion } from "framer-motion";
import CryptoLogo from "@/components/CryptoLogo";
import { useMarketData } from "@/hooks/use-market-data";

type SectionCryptoBadgeProps = {
  seed: number;
  label: string;
  className?: string;
};

/** A per-section accent badge: each top-level section shows its own live crypto logo. */
const SectionCryptoBadge = ({ seed, label, className }: SectionCryptoBadgeProps) => {
  const { coins } = useMarketData();
  const coin = useMemo(() => coins[(seed + coins.length) % Math.max(coins.length, 1)], [coins, seed]);

  return (
    <div className={`flex items-center justify-center gap-3 ${className ?? ""}`}>
      <span className="relative flex h-12 w-12 items-center justify-center">
        <motion.span
          aria-hidden="true"
          className="absolute inset-0 rounded-full border border-primary/40"
          animate={{ scale: [1, 1.15, 1], opacity: [0.4, 0.8, 0.4] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        />
        <CryptoLogo
          image={coin?.image ?? ""}
          symbol={coin?.symbol ?? "FC"}
          name={coin?.name ?? "Freecoins"}
          className="h-9 w-9 text-[10px] box-glow"
        />
      </span>
      <span className="font-display text-xs font-black uppercase tracking-[0.3em] text-primary text-glow">
        {label}
      </span>
    </div>
  );
};

export default SectionCryptoBadge;
