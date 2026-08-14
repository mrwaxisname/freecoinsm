import { useEffect, useState } from "react";
import { Download, X, Share } from "lucide-react";

type BIPEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
};

const InstallAppPrompt = () => {
  const [deferred, setDeferred] = useState<BIPEvent | null>(null);
  const [visible, setVisible] = useState(false);
  const [isIOS, setIsIOS] = useState(false);

  useEffect(() => {
    const standalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      (window.navigator as unknown as { standalone?: boolean }).standalone === true;
    if (standalone || sessionStorage.getItem("installPromptClosed")) return;

    const ios = /iphone|ipad|ipod/i.test(window.navigator.userAgent);
    setIsIOS(ios);
    if (ios) {
      const t = setTimeout(() => setVisible(true), 8000);
      return () => clearTimeout(t);
    }

    const onPrompt = (e: Event) => {
      e.preventDefault();
      setDeferred(e as BIPEvent);
      setVisible(true);
    };
    window.addEventListener("beforeinstallprompt", onPrompt);
    return () => window.removeEventListener("beforeinstallprompt", onPrompt);
  }, []);

  const close = () => {
    setVisible(false);
    sessionStorage.setItem("installPromptClosed", "1");
  };

  const install = async () => {
    if (!deferred) return;
    await deferred.prompt();
    await deferred.userChoice;
    setDeferred(null);
    close();
  };

  if (!visible) return null;

  return (
    <div className="fixed bottom-4 left-4 right-4 z-[60] mx-auto max-w-md rounded-2xl border border-border bg-card/95 backdrop-blur-xl p-4 shadow-2xl shadow-primary/10">
      <button
        onClick={close}
        aria-label="Dismiss install prompt"
        className="absolute top-2 right-2 text-muted-foreground hover:text-foreground"
      >
        <X className="w-4 h-4" />
      </button>
      <div className="flex items-center gap-3">
        <img src="/app-icon-192.png" alt="FREECOINSMS app icon" width={48} height={48} className="w-12 h-12 rounded-xl" />
        <div className="flex-1 min-w-0">
          <p className="font-display font-bold text-sm text-foreground">Install FREECOINSMS</p>
          <p className="text-xs text-muted-foreground">
            {isIOS ? "Tap Share, then Add to Home Screen." : "Add it to your home screen for instant access."}
          </p>
        </div>
        {isIOS ? (
          <Share className="w-5 h-5 text-primary shrink-0" />
        ) : (
          <button
            onClick={install}
            className="shrink-0 inline-flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-lg font-semibold text-sm hover:opacity-90 transition-opacity"
          >
            <Download className="w-4 h-4" />
            Install
          </button>
        )}
      </div>
    </div>
  );
};

export default InstallAppPrompt;
