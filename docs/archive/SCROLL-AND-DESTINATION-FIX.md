# Destination image and navigation scroll fixes

- Reworked route-change scrolling to align the actual `.page-intro` text below the sticky header instead of aligning the outer `.page-body` wrapper (whose 95px top padding left a large blank gap).
- Added the detail-page intro bands and visa/contact content as explicit scroll targets.
- Preserved URL hash navigation, including the trip planner anchor.
- Added a consistent centered width and left-aligned intro text for destination, holiday, cruise and services landing pages.
- Reduced the gap between the page introduction, filter/sort controls and the first grid row.
- Added individual image overrides for key destinations so Kashmir, Lakshadweep, Andaman, Goa, Kerala, Rajasthan, Arunachal Pradesh, Assam, Japan, Bali, Dubai and Maldives do not all reuse the same generic image.

## Validation
- CSS parsed with zero syntax errors.
- TypeScript parser reported no TS1xxx syntax diagnostics.
- Full Next.js typecheck/build could not be completed because dependencies are not installed in this environment.
- Please run `npm.cmd install`, `npm.cmd run typecheck`, and `npm.cmd run build` locally.
