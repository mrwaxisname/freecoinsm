# Homepage refresh and market tools

## Outcome
Reorder the homepage into a clearer path from orientation to live markets, verifiable public Bitcoin activity, safety and platform tools, then learning and contact. Add practical market tools that use the same shared price snapshot as existing widgets.

## Work
- Review and update the homepage section order while preserving all existing sections and keeping Home, Platform, Markets, Tools, Security and Contact anchors valid in the header/footer.
- Add a compact market-tools section with a live-price crypto-to-USD calculator and a visitor-saved watchlist. Keep watchlist data on the visitor's device and label the price feed as live, cached or fallback.
- Extract and test the amount conversion and watchlist persistence helpers where useful.
- Record the shared-market-data and local-only storage decisions in AGENTS.md, update roadmap.md, and verify desktop/mobile rendering plus build/tests.

## Technical details
Use the existing `useMarketData` hook as the only price source. Do not add a backend, exchange execution, or claim that any tool sends transactions. Keep UI colors and controls aligned with existing semantic tokens and UI components. Keep live Bitcoin activity sourced from its existing public explorer feed and preserve its verification links.
