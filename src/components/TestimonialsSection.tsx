const testimonials = [
  { name: "Yusuf", role: "FREECOINSMS User", location: "Dubai, UAE", text: "FREECOINSMS is a game-changer. My wallet mails deliver very smoothly and the receipt generator is incredibly realistic." },
  { name: "Thabo Mokoena", role: "FREECOINSMS User", location: "Johannesburg, SA", text: "The subscription plans are affordable and give access to everything. The AI tools and receipt generator work flawlessly." },
  { name: "Fernández", role: "FREECOINSMS User", location: "Madrid, Spain", text: "FREECOINSMS made it super easy to reach cold wallet holders. The interface is smooth, and their support is quick." },
  { name: "Sarah Chen", role: "Crypto Trader", location: "Singapore", text: "I've tried many platforms but FREECOINSMS stands out. The realistic receipts and fast delivery make it my go-to tool." },
  { name: "Michael Ross", role: "Blockchain Developer", location: "New York, USA", text: "The AI-powered features are impressive. It saves me hours of work every week. Highly recommended." },
  { name: "Anna Kowalski", role: "Crypto Investor", location: "Warsaw, Poland", text: "Finally a platform that understands privacy. The stealth mode and encryption features give me peace of mind." },
];

const TestimonialsSection = () => {
  return (
    <section className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-4">
          <p className="text-primary text-sm font-medium mb-2">Trusted Worldwide</p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-2">Customer Trust</h2>
          <p className="text-muted-foreground">What Our Users Say. Testimonials from satisfied customers worldwide.</p>
        </div>

        <div className="grid grid-cols-3 gap-8 max-w-md mx-auto mb-12 text-center">
          {[
            { value: "10,000+", label: "Active Users" },
            { value: "100%", label: "Success Rate" },
            { value: "4.9", label: "User Rating" },
          ].map((s) => (
            <div key={s.label}>
              <p className="font-display text-2xl font-bold text-primary text-glow">{s.value}</p>
              <p className="text-muted-foreground text-xs">{s.label}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {testimonials.map((t, i) => (
            <div key={i} className="p-5 rounded-2xl bg-card border border-border">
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
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
