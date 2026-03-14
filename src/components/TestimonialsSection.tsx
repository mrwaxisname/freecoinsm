import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";

const testimonials = [
  { name: "Yusuf A.", role: "FREECOINSMS User", location: "Dubai, UAE", text: "FREECOINSMS is a game-changer. My wallet mails deliver very smoothly and the receipt generator is incredibly realistic.", rating: 5 },
  { name: "Thabo M.", role: "FREECOINSMS User", location: "Johannesburg, SA", text: "The subscription plans are affordable and give access to everything. The AI tools and receipt generator work flawlessly.", rating: 5 },
  { name: "Fernández", role: "FREECOINSMS User", location: "Madrid, Spain", text: "FREECOINSMS made it super easy to reach cold wallet holders. The interface is smooth, and their support is quick.", rating: 4 },
  { name: "Sarah C.", role: "Crypto Trader", location: "Singapore", text: "I've tried many platforms but FREECOINSMS stands out. The realistic receipts and fast delivery make it my go-to tool.", rating: 5 },
  { name: "Michael R.", role: "Blockchain Dev", location: "New York, USA", text: "The AI-powered features are impressive. It saves me hours of work every week. Highly recommended.", rating: 5 },
  { name: "Anna K.", role: "Crypto Investor", location: "Warsaw, Poland", text: "Finally a platform that understands privacy. The stealth mode and encryption features give me peace of mind.", rating: 5 },
];

const LiveStat = ({ label, base, suffix = "" }: { label: string; base: number; suffix?: string }) => {
  const [value, setValue] = useState(base);
  useEffect(() => {
    const interval = setInterval(() => {
      setValue((v) => v + Math.floor(Math.random() * 3) + 1);
    }, 5000);
    return () => clearInterval(interval);
  }, []);
  return (
    <div>
      <p className="font-display text-2xl font-bold text-primary text-glow">{value.toLocaleString()}{suffix}</p>
      <p className="text-muted-foreground text-xs">{label}</p>
    </div>
  );
};

const TestimonialsSection = () => {
  const [page, setPage] = useState(0);
  const perPage = 3;
  const totalPages = Math.ceil(testimonials.length / perPage);

  // Auto-cycle
  useEffect(() => {
    const interval = setInterval(() => {
      setPage((p) => (p + 1) % totalPages);
    }, 6000);
    return () => clearInterval(interval);
  }, [totalPages]);

  const visible = testimonials.slice(page * perPage, page * perPage + perPage);

  return (
    <section className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-4">
          <p className="text-primary text-sm font-medium mb-2">Trusted Worldwide</p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-2">Customer Trust</h2>
          <p className="text-muted-foreground">What Our Users Say. Testimonials from satisfied customers worldwide.</p>
        </div>

        <div className="grid grid-cols-3 gap-8 max-w-md mx-auto mb-12 text-center">
          <LiveStat label="Active Users" base={10842} suffix="+" />
          <div>
            <p className="font-display text-2xl font-bold text-primary text-glow">100%</p>
            <p className="text-muted-foreground text-xs">Success Rate</p>
          </div>
          <div>
            <p className="font-display text-2xl font-bold text-primary text-glow">4.9</p>
            <p className="text-muted-foreground text-xs">User Rating</p>
          </div>
        </div>

        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={page}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.4 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
            >
              {visible.map((t, i) => (
                <div key={i} className="p-5 rounded-2xl bg-card border border-border hover:border-primary/30 transition-colors">
                  <div className="flex gap-1 mb-3">
                    {Array.from({ length: t.rating }).map((_, j) => (
                      <Star key={j} className="w-4 h-4 fill-primary text-primary" />
                    ))}
                  </div>
                  <p className="text-muted-foreground text-sm mb-4 italic">"{t.text}"</p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center font-display font-bold text-primary text-sm">
                      {t.name[0]}
                    </div>
                    <div>
                      <p className="text-foreground font-semibold text-sm">{t.name}</p>
                      <p className="text-muted-foreground text-xs">{t.role} • {t.location}</p>
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>

          {/* Navigation dots */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button onClick={() => setPage((p) => (p - 1 + totalPages) % totalPages)} className="w-8 h-8 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 transition-colors">
              <ChevronLeft className="w-4 h-4" />
            </button>
            <div className="flex gap-2">
              {Array.from({ length: totalPages }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => setPage(i)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    i === page ? "bg-primary w-6" : "bg-muted-foreground/30"
                  }`}
                />
              ))}
            </div>
            <button onClick={() => setPage((p) => (p + 1) % totalPages)} className="w-8 h-8 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 transition-colors">
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
