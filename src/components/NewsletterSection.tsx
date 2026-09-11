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
      toast.error("Something went wrong. Please try again.");
      setStatus("idle");
      return;
    }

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
    <section className="py-24 px-4 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="container mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="rounded-[2.5rem] border border-primary/20 bg-card/60 backdrop-blur-xl p-10 md:p-16 text-center relative overflow-hidden shadow-2xl shadow-primary/5"
        >
          {/* Internal Glow */}
          <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-80 h-80 bg-primary/20 rounded-full blur-[100px] pointer-events-none" />

          <div className="relative z-10">
            <motion.div 
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-primary/30 bg-primary/10 text-xs text-primary font-black uppercase tracking-[0.2em] mb-8"
            >
              <Mail className="w-4 h-4" />
              Insider Access
            </motion.div>
            <h2 className="font-display text-4xl md:text-5xl font-black text-foreground mb-6 tracking-tight">
              Stay Ahead of the <span className="text-primary text-glow">Market</span>
            </h2>
            <p className="text-muted-foreground text-lg mb-10 max-w-xl mx-auto leading-relaxed">
              Join 50,000+ crypto enthusiasts receiving exclusive insights, early feature access, and real-time security alerts.
            </p>

            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your secure email"
                maxLength={255}
                className="flex-[2] px-6 py-4 rounded-2xl bg-secondary/50 border border-border/80 text-foreground placeholder:text-muted-foreground text-base focus:outline-none focus:border-primary/50 focus:ring-4 focus:ring-primary/10 transition-all backdrop-blur-md"
                disabled={status === "loading"}
              />
              <motion.button
                type="submit"
                disabled={status === "loading" || status === "success"}
                whileHover={{ scale: 1.05, translateY: -2 }}
                whileTap={{ scale: 0.95 }}
                className="flex-1 px-8 py-4 rounded-2xl bg-primary text-primary-foreground font-black text-base flex items-center justify-center gap-3 disabled:opacity-70 transition-all box-glow shadow-lg shadow-primary/20"
              >
                {status === "idle" && (
                  <>
                    Join Now <ArrowRight className="w-5 h-5" />
                  </>
                )}
                {status === "loading" && (
                  <Loader2 className="w-5 h-5 animate-spin" />
                )}
                {status === "success" && (
                  <>
                    Welcome <CheckCircle className="w-5 h-5" />
                  </>
                )}
              </motion.button>
            </form>

            <motion.p 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-muted-foreground text-[10px] uppercase font-bold tracking-widest mt-8 flex items-center justify-center gap-2"
            >
              <span className="w-1 h-1 rounded-full bg-primary" />
              Encrypted Privacy Guarantee
              <span className="w-1 h-1 rounded-full bg-primary" />
            </motion.p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default NewsletterSection;
