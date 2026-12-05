# We're all builders

A standalone landing-page prototype for Brenden and Joey's independent learning meetup. The page is designed for `/builders/`, with relative assets for moving it to any static host. No build dependencies.

## Preview

From the repository root, run `python -m http.server 3000`, then visit `/builders/`. You can also open `index.html` directly. Files do not depend on a network connection.

## Signup behavior

This is a clearly labeled demo. It makes no requests, sends no emails, creates no registration, and uses no browser storage, cookies, or tracking. Use fictional entries. Values are discarded when the demo finishes. No-JavaScript mode shows the page and disables form interaction with an explanatory message.

Inline validation, a short pending state, confirmation, and reset work locally. To inspect the simulated failure/retry state, open `/builders/?demo-error=1`; the first valid attempt shows an error and the next succeeds. It still sends nothing. There are no visitor-facing development controls.

Before real signup, choose and configure a submission service, update the form copy and consent, implement actual submission with honest service acceptance/error handling, and verify delivery. Automatic emails need separate configuration. Never put attendee data or service credentials in this folder or GitHub Issues.

## Content to finalize

- Final name and slug; precise Cabin location and permission to name it.
- Dates, start time/time zone, session length, duration, capacity.
- Host bios and contact details.
- Personal laptop platform support; required tools and costs.
- Form-service owner, recipient, data-use notice, and signup status.
- Optional real-account integration feasibility; do not promise free Plaid live access.

Current schedule and location are proposals, not reservations. All financial imagery is illustrative and fictional. The core course uses sample transactions.

## Files and publishing

- `index.html`: content and accessible form structure.
- `styles.css`: responsive, page-local styling and reduced-motion treatment.
- `app.js`: local-only demo interaction.
- `assets/mark.svg`: original simple mark.
- `assets/social-preview.png`: share artwork. The page uses its absolute GitHub Pages URL for social previews.

Hosted in `cassettedeck9/cassettedeck9.github.io` under `builders/` (default branch `master`). The existing GitHub Pages build deploys changes from that branch. Live URL: https://cassettedeck9.github.io/builders/ .

Published as a demonstration page for review; registration is not live. The teaching method follows family-pad's lesson skill; private skill and learning files are not bundled into this public-facing folder.
