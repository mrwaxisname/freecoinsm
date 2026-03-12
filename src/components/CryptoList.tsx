const cryptos = [
  { symbol: "BTC", name: "BITCOIN", price: "$67,234.56", change: "+2.34%", up: true, letter: "B" },
  { symbol: "ETH", name: "ETHEREUM", price: "$3,456.78", change: "-1.23%", up: false, letter: "E" },
  { symbol: "USDT", name: "USDT", price: "$1.00", change: "+0.01%", up: true, letter: "U" },
  { symbol: "SOL", name: "SOLANA", price: "$178.90", change: "+5.67%", up: true, letter: "S" },
  { symbol: "BNB", name: "BNB", price: "$589.12", change: "+0.89%", up: true, letter: "B" },
];

const CryptoList = () => {
  return (
    <section className="py-20 px-4">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-2">Popular Cryptocurrencies</h2>
          <p className="text-muted-foreground">Every Coin Available. Support for all major cryptocurrencies and tokens with seamless integration.</p>
        </div>

        <div className="space-y-3 mb-8">
          {cryptos.map((c) => (
            <div key={c.symbol} className="flex items-center justify-between p-4 rounded-xl bg-card border border-border hover:border-primary/30 transition-colors">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center font-display font-bold text-primary text-sm">
                  {c.letter}
                </div>
                <div>
                  <span className="text-foreground font-semibold text-sm">{c.name}</span>
                  <span className="text-muted-foreground text-xs ml-2">{c.symbol}</span>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-foreground font-medium text-sm">{c.price}</span>
                <span className={`text-sm ${c.up ? "text-primary" : "text-destructive"}`}>{c.change}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <button className="bg-primary text-primary-foreground px-8 py-3 rounded-lg font-semibold box-glow hover:opacity-90 transition-opacity">
            Flash Now
          </button>
        </div>
      </div>
    </section>
  );
};

export default CryptoList;
