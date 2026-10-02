# Project architecture

- Keep homepage section destinations synchronized between the homepage, header, and footer so in-page navigation lands on real sections.
- Use the shared market-data hook for all market-facing widgets so prices and alert evaluations refer to the same snapshot.
- Keep receipt verification and legitimate invoice requests on a separate route, not in the market or simulated activity sections, so payment safety guidance remains distinct.