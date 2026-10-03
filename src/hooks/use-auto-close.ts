import { useEffect, useState } from "react";

/** Counts down from `seconds` while `open`, calling onDone at zero. */
export function useAutoClose(open: boolean, seconds: number, onDone: () => void) {
  const [left, setLeft] = useState(seconds);
  useEffect(() => {
    if (!open) return;
    setLeft(seconds);
    const i = setInterval(() => setLeft((s) => s - 1), 1000);
    return () => clearInterval(i);
  }, [open, seconds]);
  useEffect(() => {
    if (open && left <= 0) onDone();
  }, [left, open, onDone]);
  return Math.max(0, left);
}
