import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X, Send, Loader2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

const WA_NUMBER = "2349059278292";

const autoReplies = [
  "Hi there! 👋 Welcome to FreeCoinSMS. How can I help you today?",
  "Our team typically responds within 2 minutes. In the meantime, feel free to check our FAQ section!",
  "Thanks for reaching out! A support agent will be with you shortly.",
];

const LiveChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ text: string; from: "bot" | "user"; time: string }[]>([]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [unread, setUnread] = useState(1);
  const [forwarding, setForwarding] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setMessages([{
        text: autoReplies[0],
        from: "bot",
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      }]);
    }, 5000);
    return () => clearTimeout(timer);
  }, []);

  const handleSend = () => {
    if (!input.trim()) return;
    const now = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    setMessages((prev) => [...prev, { text: input, from: "user", time: now }]);
    setInput("");
    setIsTyping(true);

    setTimeout(() => {
      setIsTyping(false);
      const reply = autoReplies[Math.floor(Math.random() * autoReplies.length)];
      setMessages((prev) => [...prev, {
        text: reply,
        from: "bot",
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      }]);
    }, 1500 + Math.random() * 2000);
  };

  const userMessages = messages.filter((m) => m.from === "user");

  const continueOnWhatsApp = async () => {
    if (forwarding) return;
    const transcript = userMessages.map((m) => `[${m.time}] ${m.text}`).join("\n");
    const text = transcript
      ? `Hi FREECOINSMS, continuing my chat from the website:\n\n${transcript}`
      : `Hi FREECOINSMS, I have a question about your platform.`;

    setForwarding(true);
    const waWindow = window.open("about:blank", "_blank", "noopener,noreferrer");
    const fallback = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;

    try {
      const { data, error } = await supabase.functions.invoke("submit-order", {
        body: { message: text, source: "live_chat_widget" },
      });
      if (error) throw error;
      toast.success("Chat forwarded to our support inbox.");
      const url = typeof data?.whatsappUrl === "string" ? data.whatsappUrl : fallback;
      if (waWindow) waWindow.location.href = url;
      else window.open(url, "_blank", "noopener,noreferrer");
    } catch (e) {
      console.error("chat forward failed:", e);
      if (waWindow) waWindow.location.href = fallback;
      else window.open(fallback, "_blank", "noopener,noreferrer");
    } finally {
      setForwarding(false);
    }
  };


  return (
    <>
      {/* Chat button */}
      <motion.button
        onClick={() => { setIsOpen(!isOpen); setUnread(0); }}
        className="fixed bottom-6 right-6 z-[70] w-14 h-14 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-lg shadow-primary/30 hover:scale-105 transition-transform"
        whileTap={{ scale: 0.95 }}
      >
        {isOpen ? <X className="w-5 h-5" /> : <MessageCircle className="w-5 h-5" />}
        {unread > 0 && !isOpen && (
          <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-destructive text-destructive-foreground text-[10px] font-bold flex items-center justify-center">
            {unread}
          </span>
        )}
      </motion.button>

      {/* Chat window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-24 right-6 z-[70] w-80 max-h-[420px] rounded-2xl border border-border bg-card shadow-2xl shadow-primary/10 flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="px-4 py-3 border-b border-border bg-card/95">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                <span className="text-sm font-display font-bold text-foreground">Live Support</span>
              </div>
              <p className="text-[10px] text-muted-foreground mt-0.5">Typically replies in under 2 min</p>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-3 space-y-3 min-h-[200px] max-h-[280px]">
              {messages.map((msg, i) => (
                <div key={i} className={`flex ${msg.from === "user" ? "justify-end" : "justify-start"}`}>
                  <div className={`max-w-[80%] px-3 py-2 rounded-xl text-xs leading-relaxed ${
                    msg.from === "user"
                      ? "bg-primary text-primary-foreground rounded-br-sm"
                      : "bg-secondary text-secondary-foreground rounded-bl-sm"
                  }`}>
                    <p>{msg.text}</p>
                    <p className={`text-[9px] mt-1 ${msg.from === "user" ? "text-primary-foreground/60" : "text-muted-foreground"}`}>
                      {msg.time}
                    </p>
                  </div>
                </div>
              ))}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-secondary px-3 py-2 rounded-xl rounded-bl-sm">
                    <div className="flex gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground animate-bounce" style={{ animationDelay: "0ms" }} />
                      <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground animate-bounce" style={{ animationDelay: "150ms" }} />
                      <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground animate-bounce" style={{ animationDelay: "300ms" }} />
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Real hand-off */}
            <div className="px-3 pb-2">
              <button
                onClick={continueOnWhatsApp}
                disabled={forwarding}
                className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-primary text-primary-foreground text-xs font-semibold py-2 hover:opacity-90 transition-opacity disabled:opacity-60"
              >
                {forwarding ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <MessageCircle className="w-3.5 h-3.5" />}
                {forwarding ? "Forwarding…" : "Continue with a real agent on WhatsApp"}
              </button>
              <p className="text-[9px] text-muted-foreground text-center mt-1">
                Sends your messages to our support inbox
              </p>
            </div>


            {/* Input */}
            <div className="px-3 py-2 border-t border-border flex items-center gap-2">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSend()}
                placeholder="Type a message..."
                className="flex-1 bg-transparent text-xs text-foreground placeholder:text-muted-foreground outline-none"
              />
              <button onClick={handleSend} className="text-primary hover:text-primary/80 transition-colors">
                <Send className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default LiveChatWidget;
