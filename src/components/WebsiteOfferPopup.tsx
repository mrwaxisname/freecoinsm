import { useCallback, useEffect, useState } from "react";
import { X, Globe, Phone, Check, Sparkles } from "lucide-react";
import { useAutoClose } from "@/hooks/use-auto-close";

const PHONE = "+234 905 927 8292";
const PHONE_HREF = "tel:+2349059278292";
const STORAGE_KEY = "website_offer_popup_dismissed";
const POPUP_DELAY_MS = 15_000;
const ACTIVE_POPUP_KEY = "freecoinsms_active_promo_popup";
const POPUP_CLOSED_EVENT = "freecoinsms-promo-popup-closed";

const WebsiteOfferPopup = () => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem(STORAGE_KEY)) return;

    let timer: ReturnType<typeof setTimeout> | undefined;
    const schedule = () => {
      if (sessionStorage.getItem(STORAGE_KEY)) return;
      timer = setTimeout(() => {
        if (sessionStorage.getItem(ACTIVE_POPUP_KEY)) return;
        sessionStorage.setItem(ACTIVE_POPUP_KEY, "website");
        setOpen(true);
      }, POPUP_DELAY_MS);
    };

    window.addEventListener(POPUP_CLOSED_EVENT, schedule);
    schedule();
    return () => {
      if (timer) clearTimeout(timer);
      window.removeEventListener(POPUP_CLOSED_EVENT, schedule);
    };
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
            <Globe className="w-8 h-8 text-primary" />
          </div>

          <div className="inline-flex items-center gap-1 text-xs text-primary mb-2">
            <Sparkles className="w-3 h-3" /> Limited-time offer
          </div>

          <h3 className="font-display text-2xl font-bold text-foreground mb-2">
            Get Any Website Built — Cheap & Fast
          </h3>
          <p className="text-muted-foreground text-sm mb-5">
            Landing pages, crypto sites, e-commerce, dashboards — professionally built at the lowest rates. Delivered in days, not weeks.
          </p>

          <ul className="w-full text-left space-y-2 mb-5">
            {[
              "Custom design + mobile responsive",
              "SEO ready & lightning fast",
              "Starting from $99 — pay after preview",
            ].map((item) => (
              <li key={item} className="flex items-center gap-2 text-xs text-foreground">
                <Check className="w-4 h-4 text-primary shrink-0" />
                {item}
              </li>
            ))}
          </ul>

          <a
            href={PHONE_HREF}
            className="w-full inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity box-glow"
          >
            <Phone className="w-4 h-4" />
            Call Now: {PHONE}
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

export default WebsiteOfferPopup;
