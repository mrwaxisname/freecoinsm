import { useEffect, useState } from "react";
import { AudioLines, PhoneCall, Video } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

const NOTICE_DELAY_MS = 2_000;
const SESSION_KEY = "freecoinsms-service-update-seen";
const ACTIVE_POPUP_KEY = "freecoinsms_active_promo_popup";
const POPUP_CLOSED_EVENT = "freecoinsms-promo-popup-closed";
const PHONE_DISPLAY = "09059278292";
const PHONE_HREF = "tel:+2349059278292";

const ServiceUpdateNotice = () => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem(SESSION_KEY)) return;

    const timer = window.setTimeout(() => {
      if (sessionStorage.getItem(ACTIVE_POPUP_KEY)) return;
      sessionStorage.setItem(ACTIVE_POPUP_KEY, "service-update");
      setOpen(true);
    }, NOTICE_DELAY_MS);
    return () => window.clearTimeout(timer);
  }, []);

  const handleOpenChange = (nextOpen: boolean) => {
    setOpen(nextOpen);
    if (!nextOpen) {
      sessionStorage.setItem(SESSION_KEY, "1");
      sessionStorage.removeItem(ACTIVE_POPUP_KEY);
      window.dispatchEvent(new Event(POPUP_CLOSED_EVENT));
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="!left-0 !top-0 !h-dvh !w-screen !max-w-none !translate-x-0 !translate-y-0 gap-0 overflow-y-auto rounded-none border-0 p-0">
        <div className="flex min-h-full w-full flex-col items-center justify-center px-6 py-16 text-center sm:px-10">
          <div className="mb-8 flex size-20 items-center justify-center rounded-full border border-primary/30 bg-primary/10 text-primary">
            <Video aria-hidden="true" className="size-10" />
          </div>

          <DialogHeader className="mx-auto max-w-3xl items-center space-y-4">
            <p className="text-sm font-semibold uppercase tracking-normal text-primary">Service update</p>
            <DialogTitle className="font-display text-3xl font-bold leading-tight text-foreground sm:text-5xl">
              Phone video calls are now available
            </DialogTitle>
            <DialogDescription className="max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Contact the admin for details about video calls and the voice changer with background changer, available at a cheaper rate.
            </DialogDescription>
          </DialogHeader>

          <div className="my-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm text-foreground">
            <span className="inline-flex items-center gap-2"><Video aria-hidden="true" className="size-4 text-primary" /> Phone video calls</span>
            <span className="inline-flex items-center gap-2"><AudioLines aria-hidden="true" className="size-4 text-primary" /> Voice + background changer</span>
          </div>

          <div className="flex w-full max-w-sm flex-col gap-3">
            <Button asChild size="lg" className="w-full">
              <a href={PHONE_HREF}>
                <PhoneCall aria-hidden="true" />
                Contact admin: {PHONE_DISPLAY}
              </a>
            </Button>
            <Button type="button" variant="ghost" size="lg" onClick={() => handleOpenChange(false)}>
              Continue to website
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ServiceUpdateNotice;