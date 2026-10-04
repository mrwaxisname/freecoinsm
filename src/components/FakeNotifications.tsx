import { useEffect, useState } from "react";

const names = [
  "James", "Sarah", "Mohammed", "Elena", "David", "Aisha", "Chen", "Maria",
  "Alex", "Fatima", "Omar", "Lisa", "Raj", "Anna", "Yuki", "Pedro", "Sophia",
  "Kwame", "Mia", "Hassan", "Olivia", "Liam", "Noah", "Emma", "Ava", "Lucas",
  "Mason", "Isabella", "Ethan", "Charlotte", "Amelia", "Benjamin", "Harper",
  "Daniel", "Evelyn", "Henry", "Abigail", "Sebastian", "Emily", "Jackson",
  "Adaeze", "Tunde", "Chinedu", "Ngozi", "Bisi", "Yusuf", "Zainab", "Ibrahim",
  "Wei", "Hiroshi", "Sakura", "Min-jun", "Ji-woo", "Arjun", "Priya", "Rohan",
  "Layla", "Khalid", "Amina", "Tariq", "Nadia", "Diego", "Camila", "Mateo",
  "Valentina", "Lucia", "Hugo", "Léa", "Mathis", "Greta", "Lars", "Freja",
  "Oluwaseun", "Chiamaka", "Emeka", "Folake", "Sani", "Halima", "Bola",
  "Kenji", "Mei", "Ravi", "Ananya", "Kabir", "Rania", "Samir", "Zara",
];
const coins = ["BTC", "ETH", "USDT", "BNB", "SOL", "XRP", "DOGE", "LTC", "MATIC", "ADA"];
const countries = ["🇺🇸", "🇬🇧", "🇦🇪", "🇳🇬", "🇯🇵", "🇩🇪", "🇫🇷", "🇧🇷", "🇮🇳", "🇰🇷", "🇿🇦", "🇪🇸", "🇨🇦", "🇦🇺", "🇸🇬"];

const actions = [
  (coin: string, amount: string) => `example: sent ${amount} ${coin}`,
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
  const [nearTop, setNearTop] = useState(true);

  useEffect(() => {
    const onScroll = () => setNearTop(window.scrollY < 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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

  return (
    <>
      {/* Notification toast - top right under navbar */}
      {notification && nearTop && (
        <div
          className={`fixed top-20 right-4 z-[55] max-w-xs transition-all duration-500 ${
            visible ? "translate-y-0 opacity-100" : "-translate-y-4 opacity-0 pointer-events-none"
          }`}
        >
          <div className="bg-card/95 backdrop-blur-md border border-border rounded-xl px-4 py-3 shadow-lg shadow-primary/5">
            <p className="text-xs text-foreground leading-snug">
              <span className="block text-[10px] text-muted-foreground">Illustrative activity</span>
              <span className="font-semibold">{notification.country} {notification.name}</span>
              <span className="text-muted-foreground"> {notification.text}</span>
            </p>
          </div>
        </div>
      )}
    </>
  );
};

export default FakeNotifications;
