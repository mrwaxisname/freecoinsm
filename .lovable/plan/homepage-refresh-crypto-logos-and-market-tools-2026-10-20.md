# Homepage refresh, crypto logos and market tools

## Outcome
Reorder the full homepage into a clearer path from orientation to live markets, verifiable public Bitcoin activity, safety and platform tools, then learning and contact. Ensure each crypto asset displays its matching logo where it appears, and add practical market tools using the same shared price snapshot as existing widgets.

## Work
- Update homepage section order while preserving existing content and keeping Home, Platform, Markets, Tools, Security and Contact anchors valid in the header/footer.
- Replace unsupported "Trusted By Leading Platforms" claims with an accurate label and recognizable crypto asset logos, avoiding any implication of endorsement or partnership.
- Ensure market ticker, heatmap, and live market widgets each render the correct coin logo with a resilient symbol fallback.
- Add a compact market-tools section with a live-price crypto-to-USD calculator and a visitor-saved watchlist. Keep watchlist data on the visitor's device and label the price feed as live, cached or fallback.
- Extract and test the amount conversion and watchlist persistence helpers where useful.
- Record the shared-market-data and local-only storage decisions in AGENTS.md, update roadmap.md, and verify desktop/mobile rendering plus build/tests.

## Technical details
Use the existing `useMarketData` hook as the only price source. Do not add a backend, exchange execution, claim endorsements/partnerships, or state that any tool sends transactions. Keep UI colors and controls aligned with existing semantic tokens and UI components. Keep live Bitcoin activity sourced from its existing public explorer feed and preserve its verification links.
