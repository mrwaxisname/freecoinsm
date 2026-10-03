import { useCallback, useEffect, useState } from "react";
import { X, Send, Gift, Key } from "lucide-react";
import { useAutoClose } from "@/hooks/use-auto-close";

const TELEGRAM_URL = "https://t.me/freecoinsms";
const STORAGE_KEY = "telegram_popup_dismissed";
const POPUP_DELAY_MS = 15_000;
const ACTIVE_POPUP_KEY = "freecoinsms_active_promo_popup";
const POPUP_CLOSED_EVENT = "freecoinsms-promo-popup-closed";

const TelegramPopup = () => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem(STORAGE_KEY)) return;
    const t = setTimeout(() => {
      if (sessionStorage.getItem(ACTIVE_POPUP_KEY)) return;
      sessionStorage.setItem(ACTIVE_POPUP_KEY, "telegram");
      setOpen(true);
    }, POPUP_DELAY_MS);
    return () => clearTimeout(t);
  }, []);

  const close = useCallback(() => {
    sessionStorage.setItem(STORAGE_KEY, "1");
    sessionStorage.removeItem(ACTIVE_POPUP_KEY);
    setOpen(false);
    window.dispatchEvent(new Event(POPUP_CLOSED_EVENT));
  }, []);

  const left = useAutoClose(open, 15, close);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-background/70 backdrop-blur-sm animate-fade-in"
      onClick={close}
    >
      <div
        className="relative w-full max-w-md rounded-2xl bg-card border border-primary/30 box-glow-strong p-6 md:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={close}
          className="absolute top-3 right-3 text-muted-foreground hover:text-foreground transition-colors"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex flex-col items-center text-center">
          <div className="w-16 h-16 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center mb-4 animate-float">
            <Send className="w-8 h-8 text-primary" />
          </div>

          <h3 className="font-display text-2xl font-bold text-foreground mb-2">
            Join Us on Telegram
          </h3>
          <p className="text-muted-foreground text-sm mb-5">
            Get free updates, exclusive keys & insider alerts straight to your phone.
          </p>

          <div className="grid grid-cols-2 gap-3 w-full mb-6">
            <div className="flex flex-col items-center gap-1 p-3 rounded-lg bg-secondary/50 border border-border">
              <Gift className="w-5 h-5 text-primary" />
              <span className="text-xs text-foreground font-medium">Free Updates</span>
            </div>
            <div className="flex flex-col items-center gap-1 p-3 rounded-lg bg-secondary/50 border border-border">
              <Key className="w-5 h-5 text-primary" />
              <span className="text-xs text-foreground font-medium">Free Keys</span>
            </div>
          </div>

          <a
            href={TELEGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={close}
            className="w-full inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity box-glow"
          >
            <Send className="w-4 h-4" />
            Join Us on Telegram
          </a>

          <button
            onClick={close}
            className="mt-3 text-xs text-muted-foreground hover:text-foreground transition-colors"
          >
            Maybe later · closes in {left}s
          </button>
        </div>
      </div>
    </div>
  );
};

export default TelegramPopup;
