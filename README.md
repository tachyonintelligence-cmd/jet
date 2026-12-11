# Jetsetr website

Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · Lucide icons.
Travel agency website for Jetsetr, Bengaluru.

## Run locally (Windows PowerShell)

Requires Node.js 20.9 or later (`node -v` to check).

```powershell
# 1. Extract the ZIP (adjust the path to wherever you saved it)
Expand-Archive -Path "$HOME\Downloads\jetset-r-final.zip" -DestinationPath "$HOME\Projects" -Force
cd "$HOME\Projects\jetset-r-final"

# 2. Install dependencies (npm.cmd avoids PowerShell script-policy errors)
npm.cmd install

# 3. Check the code
npm.cmd run typecheck
npm.cmd run lint

# 4. Development server  ->  http://localhost:3000
npm.cmd run dev

# 5. Production build and run
npm.cmd run build
npm.cmd start
```

An internet connection is needed for step 2 and for the first build (`next/font` downloads
Montserrat and Playfair Display and bundles them with the site).

## Routes

Static: `/`, `/destinations`, `/holidays`, `/cruises`, `/experiences`, `/services`, `/about`, `/contact`,
`/wishlist`, `/visa-assistance` (+ `/e-visa`, `/visa-on-arrival`, `/sticker-visa`), `/group-travel`, `/group-tours`,
`/india-holidays`, `/international-holidays`, `/family-holidays`, `/luxury-travel`, `/budget-holidays`,
`/honeymoon-holidays`, `/destination-wedding-travel`, `/spiritual-journeys`, `/adventure-travel`, `/custom-trips`.

Dynamic (generated from `data/travel.ts`): `/destinations/[slug]` (44), `/packages/[slug]` (12), `/cruises/[slug]` (12).

Aliases kept for existing links: `/domestic-holidays` (canonical `/india-holidays`),
`/plan-your-trip` (canonical `/contact`), `/family-group-travel` (canonical `/group-travel`),
`/packages` and `/holiday-packages` (redirect to `/holidays`).

## Business details (unchanged)

- WhatsApp: +91 99010 56155 (`https://wa.me/919901056155`), catalogue `https://wa.me/c/919901056155`
- Phone: +91 99010 56155, +91 96202 22139
- Email: travel@jetsetr.in
- Instagram: https://www.instagram.com/jetsetr.travel/ · Linktree: https://linktr.ee/jetsetr
- Site: https://www.jetsetr.in

## How enquiries work

The contact / plan-your-trip form validates input, builds a structured message and shows it on screen.
The visitor can edit the message, copy it, or open WhatsApp with it pre-filled. **Nothing is sent to Jetsetr
until the visitor presses Send inside WhatsApp**, and the site never shows a "sent" confirmation.
There is no database, email service or CRM connected. To add one, a server action or API route (with
credentials supplied by you) would need to be added.

## Editing content

All destinations, holiday types and cruise ideas live in `data/travel.ts`.
Detail pages are generated from it by `components/DetailPage.tsx`; richer editorial copy for a destination can be
added to `destinationStories` in that file. Customer review excerpts are in `components/GoogleReviewsMarquee.tsx`
(recheck the rating and count on Google periodically).

## Accuracy rules followed by the site

No live prices, availability, confirmed itineraries, package inclusions, cruise-line partnerships or visa approval
guarantees are claimed. Visa pages are general information and tell visitors to verify requirements with the
official government source.

## Things that need your attention before launch

See `docs/AUDIT-REPORT.md` ("Remaining limitations"). The most important: many destination photographs are
hot-linked from third-party websites (licensing and reliability risk) and should be replaced with licensed or
owned images in `public/images`.

Earlier working notes are kept in `docs/archive/` for reference.
