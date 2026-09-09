import { useState } from "react";
import { cn } from "@/lib/utils";

type CryptoLogoProps = {
  image: string;
  symbol: string;
  name: string;
  className?: string;
};

const CryptoLogo = ({ image, symbol, name, className }: CryptoLogoProps) => {
  const [failed, setFailed] = useState(false);

  if (!image || failed) {
    return (
      <span
        aria-label={`${name} logo fallback`}
        className={cn(
          "inline-flex shrink-0 items-center justify-center rounded-full border border-border bg-secondary font-display text-primary",
          className,
        )}
      >
        {symbol.slice(0, 2)}
      </span>
    );
  }

  return (
    <img
      src={image}
      alt={`${name} logo`}
      width={40}
      height={40}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={cn("shrink-0 rounded-full object-contain", className)}
    />
  );
};

export default CryptoLogo;
