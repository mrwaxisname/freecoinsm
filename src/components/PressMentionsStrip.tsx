import { motion } from "framer-motion";

const publications = [
  { name: "Forbes", accent: true },
  { name: "Bloomberg", accent: false },
  { name: "CoinDesk", accent: true },
  { name: "TechCrunch", accent: false },
  { name: "CoinTelegraph", accent: true },
  { name: "The Block", accent: false },
  { name: "Decrypt", accent: true },
  { name: "Yahoo Finance", accent: false },
];

const PressMentionsStrip = () => {
  return (
    <section className="py-10 px-4">
      <div className="max-w-6xl mx-auto text-center">
        <p className="text-xs text-muted-foreground uppercase tracking-widest mb-6">
          As Featured In
        </p>
        <div className="flex flex-wrap items-center justify-center gap-6 md:gap-10">
          {publications.map((pub, i) => (
            <motion.span
              key={pub.name}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className={`text-lg md:text-xl font-display font-bold ${
                pub.accent ? "text-foreground/60" : "text-foreground/40"
              } hover:text-primary/80 transition-colors cursor-default`}
            >
              {pub.name}
            </motion.span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PressMentionsStrip;
