import { ExternalLink } from "lucide-react";

const transactions = [
  { platform: "Binance", letter: "B", amount: "8.96 ETH", email: "no••••••••@gmail.com" },
  { platform: "Binance", letter: "B", amount: "140 USDT", email: "do••••••••@gmail.com" },
  { platform: "Luno", letter: "L", amount: "0.06676 BTC", email: "ok••••••••@gmail.com" },
  { platform: "Binance", letter: "B", amount: "18702 USDT", email: "om••••••••@gmail.com" },
  { platform: "Binance", letter: "B", amount: "1406 USDT", email: "la••••••••@gmail.com" },
  { platform: "Crypto", letter: "C", amount: "0.28300151 BTC", email: "wu••••••••@icloud.com" },
  { platform: "Coinbase", letter: "C", amount: "3.44705298 BTC", email: "da••••••••@gmail.com" },
  { platform: "Binance", letter: "B", amount: "403 USDT", email: "sa••••••••@gmail.com" },
];

const LiveActivity = () => {
  return (
    <section className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full gradient-border bg-secondary/30 text-xs text-primary mb-4">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            Live Network
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-2">Live Activity</h2>
          <p className="text-muted-foreground">Real-time crypto transactions across the globe</p>
        </div>

        <div className="grid grid-cols-3 gap-4 max-w-md mx-auto mb-8">
          {[
            { label: "24h Volume", value: "$2,458,408" },
            { label: "Active Users", value: "1,247" },
            { label: "Avg Time", value: "<2s" },
          ].map((s) => (
            <div key={s.label} className="text-center">
              <p className="text-primary font-display font-bold text-lg">{s.value}</p>
              <p className="text-muted-foreground text-xs">{s.label}</p>
            </div>
          ))}
        </div>

        <div className="space-y-3 max-w-2xl mx-auto">
          {transactions.map((tx, i) => (
            <div key={i} className="flex items-center gap-4 p-4 rounded-xl bg-card border border-border hover:border-primary/30 transition-colors">
              <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center font-display font-bold text-primary text-sm">
                {tx.letter}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-foreground text-sm">{tx.platform}</span>
                  <span className="text-primary font-display font-bold text-sm">{tx.amount}</span>
                </div>
                <p className="text-muted-foreground text-xs">Sent to {tx.email}</p>
              </div>
              <span className="text-xs text-primary bg-primary/10 px-2 py-1 rounded-full">completed</span>
              <div className="text-xs text-muted-foreground flex items-center gap-1">
                Just now
                <ExternalLink className="w-3 h-3 text-primary" />
              </div>
            </div>
          ))}
        </div>

        <p className="text-center text-xs text-muted-foreground mt-6">
          Verified by <span className="text-primary">Fauxchain.io</span> • Secured by <span className="text-primary">Chainlink</span>
        </p>
      </div>
    </section>
  );
};

export default LiveActivity;
