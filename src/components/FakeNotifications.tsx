import { useEffect, useState } from "react";
import { CheckCircle2, ArrowUpRight } from "lucide-react";

const names = ["James", "Sarah", "Mohammed", "Elena", "David", "Aisha", "Chen", "Maria", "Alex", "Fatima", "Omar", "Lisa", "Raj", "Anna", "Yuki", "Pedro", "Sophia", "Kwame", "Mia", "Hassan"];
const coins = ["BTC", "ETH", "USDT", "BNB", "SOL", "XRP", "DOGE", "LTC", "MATIC", "ADA"];
const countries = ["🇺🇸", "🇬🇧", "🇦🇪", "🇳🇬", "🇯🇵", "🇩🇪", "🇫🇷", "🇧🇷", "🇮🇳", "🇰🇷", "🇿🇦", "🇪🇸", "🇨🇦", "🇦🇺", "🇸🇬"];

const actions = [
  (coin: string, amount: string) => `just sent ${amount} ${coin}`,
  (coin: string, amount: string) => `flashed ${amount} ${coin} successfully`,
  (coin: string, amount: string) => `received ${amount} ${coin}`,
  (coin: string, _: string) => `connected a ${coin} wallet`,
];

function randomNotification() {
  const name = names[Math.floor(Math.random() * names.length)];
  const coin = coins[Math.floor(Math.random() * coins.length)];
  const country = countries[Math.floor(Math.random() * countries.length)];
  const amount = coin === "USDT" || coin === "BNB"
    ? (Math.random() * 5000 + 100).toFixed(0)
    : (Math.random() * 3 + 0.01).toFixed(coin === "BTC" ? 4 : 3);
  const action = actions[Math.floor(Math.random() * actions.length)];
  return { name, country, text: action(coin, amount), id: Date.now() + Math.random() };
}

const FakeNotifications = () => {
  const [notification, setNotification] = useState<{ name: string; country: string; text: string; id: number } | null>(null);
  const [visible, setVisible] = useState(false);
  const [onlineUsers, setOnlineUsers] = useState(1247);

  useEffect(() => {
    const show = () => {
      setNotification(randomNotification());
      setVisible(true);
      setTimeout(() => setVisible(false), 4000);
    };
    const initial = setTimeout(show, 3000);
    const interval = setInterval(show, 6000 + Math.random() * 5000);
    return () => { clearTimeout(initial); clearInterval(interval); };
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setOnlineUsers((u) => u + Math.floor(Math.random() * 5) - 2);
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      {/* Online users indicator */}
      <div className="fixed top-20 right-4 z-[55] hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full bg-card/80 backdrop-blur-md border border-border text-xs">
        <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
        <span className="text-muted-foreground">
          <span className="text-primary font-display font-bold">{onlineUsers.toLocaleString()}</span> online
        </span>
      </div>

      {/* Notification toast */}
      {notification && (
        <div
          className={`fixed bottom-6 left-6 z-[60] max-w-xs transition-all duration-500 ${
            visible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0 pointer-events-none"
          }`}
        >
          <div className="flex items-center gap-3 bg-card/95 backdrop-blur-md border border-border rounded-xl p-4 shadow-lg shadow-primary/5">
            <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
            <div className="flex-1">
              <p className="text-sm font-semibold text-foreground">
                {notification.country} {notification.name}
              </p>
              <p className="text-xs text-muted-foreground">{notification.text}</p>
            </div>
            <ArrowUpRight className="w-3 h-3 text-primary shrink-0" />
          </div>
        </div>
      )}
    </>
  );
};

export default FakeNotifications;
