# Project architecture

- Keep homepage section destinations synchronized between the homepage, header, and footer so in-page navigation lands on real sections.
- Use the shared market-data hook for all market-facing widgets so prices and alert evaluations refer to the same snapshot.
- Keep receipt verification and legitimate invoice requests on a separate route, not in the market or simulated activity sections, so payment safety guidance remains distinct.
- Load the public Smartsupp chat once from the document and do not mount a second chat widget, so visitors see one support entry point.
- Keep homepage navigation labels and destinations in one shared section list so the header and footer always stay synchronized.
- Use `useMarketData` as the source for new market tools, and keep personal watchlist data in the visitor's browser rather than storing it centrally.