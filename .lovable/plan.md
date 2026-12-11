# Consent-first OBS promotion and homepage refresh

## What will change
- Replace the rejected image with an original, responsive OBS Studio promotion focused on transparent virtual-camera setup and informed consent. Do not depict fake calls, impersonation, or a real person's likeness.
- Place the promotion next to the website and digital-services offer, with descriptive alt text and a clear contact action using the current official number.
- Add a small interactive OBS setup checklist that helps visitors prepare a disclosed, consent-based camera and audio setup. It will run locally and make no compatibility or service guarantees.
- Reorder the homepage's existing sections into a clear flow from platform overview, through live market tools and services, to security, learning, and contact. Keep current section IDs and header/footer destinations valid.
- Verify the banner and key page destinations at mobile and desktop sizes, and run the relevant checks.

## Technical details
- Generate the new image with the Lovable media CLI and store it using the project asset-pointer workflow.
- Reuse the existing semantic design tokens and Button components. Avoid changing existing prices, order processing, market data, or unrelated features.
