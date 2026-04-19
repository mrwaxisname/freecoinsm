import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, ArrowRight, CheckCircle, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";

const NewsletterSection = () => {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim().toLowerCase();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      toast.error("Please enter a valid email address");
      return;
    }
    if (trimmed.length > 255) {
      toast.error("Email is too long");
      return;
    }

    setStatus("loading");

    // 1. Save subscriber to DB
    const { error: dbError } = await supabase
      .from("newsletter_subscribers")
      .insert({ email: trimmed, source: "landing_page", status: "confirmed", confirmed_at: new Date().toISOString() });

    if (dbError) {
      if (dbError.code === "23505") {
        toast.success("You're already subscribed! 🎉");
        setStatus("success");
        setEmail("");
        setTimeout(() => setStatus("idle"), 3000);
        return;
      }
      console.error("Subscribe error:", dbError);
      toast.error("Something went wrong. Please try again.");
      setStatus("idle");
      return;
    }

    // 2. Trigger confirmation email (best-effort — won't block success)
    try {
      await supabase.functions.invoke("send-newsletter-welcome", {
        body: { email: trimmed },
      });
    } catch (err) {
      console.warn("Welcome email dispatch failed:", err);
    }

    setStatus("success");
    toast.success("You're on the list! Check your inbox 🎉");
    setEmail("");
    setTimeout(() => setStatus("idle"), 3000);
  };

  return (
    <section className="py-20 px-4">
      <div className="container mx-auto max-w-2xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="rounded-2xl border border-primary/20 bg-card p-8 md:p-12 text-center relative overflow-hidden"
        >
          {/* Glow effect */}
          <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-64 h-64 bg-primary/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/20 bg-primary/5 text-xs text-primary mb-5">
              <Mail className="w-3.5 h-3.5" />
              Stay Updated
            </div>
            <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-3">
              Get the Latest <span className="text-primary text-glow">Updates</span>
            </h2>
            <p className="text-muted-foreground text-sm mb-8 max-w-md mx-auto">
              Subscribe to our newsletter for exclusive insights, feature releases, and market analysis.
            </p>

            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                maxLength={255}
                className="flex-1 px-4 py-3 rounded-xl bg-secondary border border-border text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/30 transition-all"
                disabled={status === "loading"}
              />
              <motion.button
                type="submit"
                disabled={status === "loading" || status === "success"}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="px-6 py-3 rounded-xl bg-primary text-primary-foreground font-semibold text-sm flex items-center justify-center gap-2 disabled:opacity-70 transition-all box-glow hover:box-glow-strong"
              >
                {status === "idle" && (
                  <>
                    Subscribe <ArrowRight className="w-4 h-4" />
                  </>
                )}
                {status === "loading" && (
                  <Loader2 className="w-4 h-4 animate-spin" />
                )}
                {status === "success" && (
                  <>
                    Subscribed <CheckCircle className="w-4 h-4" />
                  </>
                )}
              </motion.button>
            </form>

            <p className="text-muted-foreground text-xs mt-4">
              No spam, unsubscribe anytime. We respect your privacy.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default NewsletterSection;
