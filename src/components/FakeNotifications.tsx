import { useEffect, useState } from "react";
import { CheckCircle2 } from "lucide-react";

const names = ["James", "Sarah", "Mohammed", "Elena", "David", "Aisha", "Chen", "Maria", "Alex", "Fatima", "Omar", "Lisa", "Raj", "Anna", "Yuki", "Pedro", "Sophia", "Kwame", "Mia", "Hassan"];
const coins = ["BTC", "ETH", "USDT", "BNB", "SOL", "XRP", "DOGE", "LTC", "MATIC", "ADA"];

function randomNotification() {
  const name = names[Math.floor(Math.random() * names.length)];
  const coin = coins[Math.floor(Math.random() * coins.length)];
  const amount = coin === "USDT" || coin === "BNB"
    ? (Math.random() * 5000 + 100).toFixed(0)
    : (Math.random() * 3 + 0.01).toFixed(coin === "BTC" ? 4 : 3);
  return { name, text: `just sent ${amount} ${coin}`, id: Date.now() + Math.random() };
}

const FakeNotifications = () => {
  const [notification, setNotification] = useState<{ name: string; text: string; id: number } | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const show = () => {
      const n = randomNotification();
      setNotification(n);
      setVisible(true);
      setTimeout(() => setVisible(false), 4000);
    };

    const initial = setTimeout(show, 3000);
    const interval = setInterval(show, 6000 + Math.random() * 5000);

    return () => {
      clearTimeout(initial);
      clearInterval(interval);
    };
  }, []);

  if (!notification) return null;

  return (
    <div
      className={`fixed bottom-6 left-6 z-[60] max-w-xs transition-all duration-500 ${
        visible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0 pointer-events-none"
      }`}
    >
      <div className="flex items-center gap-3 bg-card border border-border rounded-xl p-4 shadow-lg shadow-primary/5">
        <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
        <div>
          <p className="text-sm font-semibold text-foreground">{notification.name}</p>
          <p className="text-xs text-muted-foreground">{notification.text}</p>
        </div>
      </div>
    </div>
  );
};

export default FakeNotifications;
