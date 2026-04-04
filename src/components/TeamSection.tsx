import { motion } from "framer-motion";
import { Linkedin, Twitter, Shield } from "lucide-react";

const team = [
  {
    name: "Marcus Chen",
    role: "CEO & Co-Founder",
    bio: "Former VP at Coinbase. 12+ years in fintech & blockchain.",
    avatar: "MC",
  },
  {
    name: "Sarah Al-Rashid",
    role: "CTO",
    bio: "Ex-Google engineer. Led security infrastructure at Binance.",
    avatar: "SA",
  },
  {
    name: "David Okonkwo",
    role: "Head of Compliance",
    bio: "Former SEC advisor. Expert in global crypto regulations.",
    avatar: "DO",
  },
  {
    name: "Elena Volkov",
    role: "VP of Engineering",
    bio: "Built payment systems at Stripe. PhD in Cryptography.",
    avatar: "EV",
  },
];

const advisors = [
  { name: "Dr. James Whitfield", title: "Blockchain Security Advisor", org: "MIT" },
  { name: "Amara Osei", title: "Regulatory Advisor", org: "Deloitte" },
  { name: "Kenji Tanaka", title: "Technical Advisor", org: "Ex-Ethereum Foundation" },
];

const TeamSection = () => {
  return (
    <section className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-semibold mb-4">
            <Shield className="w-3 h-3" />
            Leadership
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-3">
            Meet Our Team
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto text-sm">
            Industry veterans building the future of crypto transactions
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-14">
          {team.map((member, i) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="rounded-xl border border-border bg-card/50 p-6 text-center group hover:border-primary/30 transition-all"
            >
              <div className="w-16 h-16 rounded-full bg-primary/10 border-2 border-primary/30 flex items-center justify-center mx-auto mb-4 text-primary font-display font-bold text-lg group-hover:bg-primary/20 transition-colors">
                {member.avatar}
              </div>
              <h3 className="font-display font-bold text-foreground text-sm">{member.name}</h3>
              <p className="text-primary text-xs font-semibold mt-1">{member.role}</p>
              <p className="text-muted-foreground text-xs mt-3 leading-relaxed">{member.bio}</p>
              <div className="flex items-center justify-center gap-3 mt-4">
                <Linkedin className="w-4 h-4 text-muted-foreground hover:text-primary cursor-pointer transition-colors" />
                <Twitter className="w-4 h-4 text-muted-foreground hover:text-primary cursor-pointer transition-colors" />
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mb-6">
          <h3 className="text-lg font-display font-bold text-foreground">Advisors</h3>
        </div>
        <div className="flex flex-wrap justify-center gap-4">
          {advisors.map((a) => (
            <div key={a.name} className="px-5 py-3 rounded-lg border border-border bg-card/30 text-center">
              <p className="text-sm font-semibold text-foreground">{a.name}</p>
              <p className="text-xs text-muted-foreground">{a.title}</p>
              <p className="text-[10px] text-primary font-semibold mt-1">{a.org}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeamSection;
