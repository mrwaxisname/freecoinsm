# Crypto Logos and Realistic Market Features

## Goal
Upgrade the existing market areas with recognizable cryptocurrency branding and credible, transparent live-market behavior without changing the rest of the homepage.

## What will change
- Add a shared top-20 cryptocurrency catalog with official coin logos, names, symbols, and fallback values.
- Replace letter-based placeholders across the price ticker, popular coins list, market heatmap, floating market widget, and alert market list.
- Add a shared live market-data feed for prices, 24-hour movement, volume, market cap, rank, and last-updated time.
- Use one data source across market sections so displayed values remain consistent.
- Keep a labeled fallback mode if live data is unavailable, rather than presenting simulated values as real.
- Expand the main market list to a searchable, sortable top-20 table with price, 24-hour change, market cap, and volume.
- Improve market status details with a live/fallback indicator and refresh timestamp.
- Preserve the current dark neon visual identity and mobile layout.

## Technical details
- Use a public browser-safe market endpoint with periodic refresh and cached fallback values.
- Centralize market types, seed data, formatting, and fetch state in reusable frontend code.
- Load logo URLs supplied by the market response and show a local symbol fallback if an image fails.
- Remove TypeScript non-null assertions from the touched ticker logic.
- Update the roadmap and verify the final page on desktop and mobile, including image loading and browser errors.

## Out of scope
- Trading, wallet connection, deposits, or financial transactions.
- Claims that simulated platform activity is independently verified.
- Automatic WhatsApp delivery, which remains dependent on the optional messaging-provider connection.
