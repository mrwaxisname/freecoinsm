

## Trusted Partner & Exchange Status Strip

### What we're building
A visually polished horizontal strip placed **directly below the Hero section** that displays partner exchange logos/names with animated badges, live uptime chips, and rotating integration signals — logo-first style.

### Component: `TrustedPartnersStrip.tsx`

**Layout:**
- Section header: small "Trusted By" label with a shield icon
- Two rows:
  1. **Partner badge carousel** — auto-scrolling marquee (reusing the `ticker-scroll` animation pattern from `CryptoTicker`) showing ~12 exchange/partner names (Binance, Coinbase, Kraken, Luno, MetaMask, Trust Wallet, Ledger, Chainlink, OKX, Bybit, Crypto.com, Gate.io) as pill-shaped badges with subtle green glow on hover
  2. **Status chips row** — 4-5 small status indicators below the marquee showing rotating integration signals

**Dynamic features:**
- Each partner badge has a small green dot indicator that pulses
- A rotating "integration signal" text cycles through messages like "Binance API: Connected", "Chainlink Oracle: Synced", "MetaMask Bridge: Active" every ~3s using `useState` + `setInterval`
- 3 uptime chips with live-updating values (e.g., "API Uptime: 99.97%", "Node Health: Optimal", "Avg Response: 1.2s") that subtly shift values on intervals
- Framer-motion entrance animations consistent with existing `ScrollReveal` patterns

**Visual style:**
- Dark card background with `border-border`, matching the existing design system
- `font-display` (Orbitron) for numeric values, `gradient-border` for chips
- `bg-secondary/30` pill styling consistent with existing badge patterns

### Page Integration: `Index.tsx`

Insert the new component between `HeroSection` and `HowItWorks`, wrapped in a `ScrollReveal` component:

```text
Hero
  ↓
TrustedPartnersStrip  ← NEW
  ↓
HowItWorks
  ↓
...rest
```

### Files to create/edit
1. **Create** `src/components/TrustedPartnersStrip.tsx`
2. **Edit** `src/pages/Index.tsx` — import and place component

