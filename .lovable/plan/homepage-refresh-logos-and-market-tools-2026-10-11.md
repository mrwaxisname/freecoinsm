# Homepage refresh, logos and market tools

## Outcome
Reorder the homepage into a clearer visitor journey, refresh the trusted-platform strip, consistently show each coin's own logo, and add practical market tools that use the same shared price snapshot as existing widgets.

## Work
- Reorganize the homepage around orientation, platform overview, live markets and verified Bitcoin activity, practical tools, safety/trust, learning and contact while preserving sections.
- Synchronize Home, Platform, Markets, Tools, Security and Contact destinations between the header and footer, including the appropriate scroll offsets.
- Refresh the trusted-platform strip to clearly present compatible ecosystem names/logos without implying endorsement or fabricated live integration status.
- Ensure crypto symbols are paired with their own market-feed logos anywhere new market tools list assets.
- Add a compact live-price converter and a visitor-saved portfolio/watchlist. Keep watchlist data on the visitor's device and label the price feed as live, cached or fallback.
- Extract and test the amount conversion and watchlist persistence helpers where useful.
- Record the shared-market-data and local-only storage decisions in AGENTS.md, update roadmap.md, and verify desktop/mobile rendering plus build/tests.

## Technical details
Use the existing `useMarketData` hook as the only price source. Do not add a backend, exchange execution, or claim that any tool sends transactions. Keep UI colors and controls aligned with existing semantic tokens and UI components. Keep live Bitcoin activity sourced from its existing public explorer feed and preserve its verification links. Do not claim partner endorsement or portray simulated telemetry as verified platform performance.
