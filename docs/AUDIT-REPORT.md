# Jetsetr — technical audit and change report

## Verification status (read this first)

The environment this work was done in has **no internet access**, so `npm install` could not download packages.
Consequently **none of these were run**: `npm install`, `npm run typecheck`, `npm run lint`, `npm run build`,
and no browser testing was possible. Nothing below should be read as "build passed".

What *was* run:

| Check | Result |
|---|---|
| TypeScript syntax parse of every `.ts`/`.tsx` file | Passed after fixes (the original had a syntax error, see below) |
| `tsc --strict --noUnusedLocals` against hand-written stand-in typings for React/Next/Lucide | Passed apart from stand-in artefacts. This is an approximation: it catches undefined names, typos, unused imports and obvious type errors in project code, but **is not a substitute for the real `npm run typecheck`** |
| Route audit: 101 routes (including 44 destination, 12 holiday and 12 cruise pages) | 61 internal links checked, 0 unresolved |
| Relative imports and `/images/*` references | 0 missing |
| Slugs unique; every destination has an image | Yes (after fix below) |

Please run `npm install`, `npm run typecheck`, `npm run lint`, `npm run build` locally (commands in README) and
treat any failure as a bug to send back.

## Errors discovered and fixed

| # | Problem | Fix |
|---|---|---|
| 1 | **Build-breaking syntax error** in `DiscoveryGrid.tsx`: a literal `\n` sequence in the source (`useState("");\n const …`) stopped the destination, holiday and cruise pages compiling | Removed; also removed the unused `interest` state and an unused data array |
| 2 | **Visa guide steps rendered as single characters.** The three visa pages used Python-style tuples (`('Title','Text')`), which JavaScript evaluates as a comma expression, so `step[0]`/`step[1]` read the first and second *letters* of the text | Converted to real arrays (verified by evaluating each guide object: 6 steps each, title + text) |
| 3 | `npm run lint` could not run: ESLint 9 had no config file | Added `eslint.config.mjs` (Next core-web-vitals + TypeScript) and the `@eslint/eslintrc` dev dependency it needs |
| 4 | Cruise preference form (`CruiseEnquiryFilters`) was imported but never rendered | Rendered on `/cruises` |
| 5 | "Finland & Lapland" destination had no photo (image key did not match its slug) | Key corrected |
| 6 | Enquiry form opened WhatsApp immediately; the visitor could not review the message | New review step: editable message, copy button, explicit "Open WhatsApp" link (no pop-up blocking) |
| 7 | Enquiry form: `Holiday style` could be set to a value not in the list; phone/email/date validation was weak; errors were a single line | Value mapping fixed; phone needs 8–15 digits; email checked; past departure dates and return-before-departure rejected; per-field errors with focus on the first one; control characters stripped; notes capped at 800 characters; message capped at 1,600 characters |
| 8 | Visa-assistance cards computed an icon but never showed it | Icon now rendered |
| 9 | Home page destination tiles all linked to the generic `/destinations` page, and five of six "ways to travel" cards linked to the form | Each tile opens its destination page; each card opens its matching holiday page (or `/cruises`) |
| 10 | Destination detail pages showed the same planning points twice ("A few things worth knowing" duplicated "A thoughtful way to plan") | Duplicate section removed |
| 11 | Destinations without researched copy showed generic stock photographs captioned as if they were that destination | Those "moments" are now shown only where destination-specific content exists |
| 12 | Alt text claimed "Real photograph of …" for stock/third-party images | Decorative images now have empty alt; informative ones are described neutrally |
| 13 | Brand name was inconsistent ("Jetsetr" / "Jetset R" / "Jetset R.") | Standardised to **Jetsetr** in all copy, metadata and structured data |
| 14 | If scripts failed, `html.intro-pending` kept the whole page `visibility:hidden` forever | CSS failsafe reveals the page after 4 s regardless |
| 15 | Broken remote image = broken-image icon | New `SafeImage` shows a branded fallback tile |
| 16 | Hero slideshow downloaded all six 2200 px photos immediately, ignored reduced motion, had conflicting ARIA | Slides mount just-in-time, pause when the tab is hidden, stop under reduced motion; single labelled image role |
| 17 | Review carousel duplicate set was `aria-hidden` but still keyboard-focusable | Duplicate set is now `inert`; carousel pauses on keyboard focus; scrolls instead of animating under reduced motion |
| 18 | Wishlist used raw `<a>` tags, did not validate stored data, did not sync between tabs | Uses `Link`, validates localStorage contents, syncs across tabs, adds loading state and an "enquire about saved places" action |
| 19 | Quick search sent unlisted places to the destination grid; no form semantics | Exact match opens the destination page; unlisted place opens the enquiry form pre-filled; real `<form role="search">`, Esc closes suggestions |
| 20 | WhatsApp widget set its page label in an effect (hydration flash) | Uses `usePathname` |
| 21 | Stale files: `DestinationExplorer.tsx` (unused, duplicate hard-coded data), `tsconfig.tsbuildinfo`, `.env.example` and notes for an "Ask Jetsetr" OpenAI route that does not exist in the code | Component, build info and env file removed; notes moved to `docs/archive/` |

## Components and pages improved

- **Header/navigation**: closes on route change, locks background scroll on mobile, `aria-expanded/controls/current`, collapses to the mobile menu at 900 px (was 650 px, which crowded 651–900 px screens), 44–52 px touch targets, logo through `next/image`.
- **Footer**: wishlist link; `next/image` logo.
- **Home page**: added domestic/international split and a travel-services strip; local Bali photograph instead of a remote one; secondary hero action now opens the trip planner.
- **Contact / Plan your trip**: described above.
- **Detail pages**: breadcrumb is a labelled `nav`; strong typing instead of `any`; hero image treated as decorative.
- **Root layout**: skip-to-content link, `next/font` (replaces a render-blocking CSS `@import`), viewport/theme colour, canonical URLs (`alternates.canonical: "./"`), Open Graph and Twitter metadata, `suppressHydrationWarning` on `<html>` (the pre-paint script adds a class).
- **SEO**: per-page canonical and Open Graph for destination, holiday and cruise pages; alias routes canonicalised and removed from the sitemap; wishlist set to `noindex`.
- **Design system layer** (end of `globals.css`): spacing/container/radius/shadow tokens, AA-contrast muted text colour, consistent focus ring, shared button variants, form field styling.
- **Security headers** in `next.config.ts`.

## Performance

Fonts self-hosted via `next/font`; hero slides lazy-mounted; logo and local photographs optimised by `next/image`;
first-load hero no longer fetches six large photos. These are expected improvements, not measured ones — no
Lighthouse run was possible.

## Remaining limitations

1. **Not built or browser-tested** (see top). Responsive behaviour, animation smoothness, mega-menu positioning and
   all pages should be checked on real devices after `npm run build`.
2. **Third-party hot-linked photographs.** ~35 destination/cruise/hero images point at other organisations' websites
   (news sites, hotels, Pinterest, tour operators). They may be copyright-restricted, can disappear or block
   hot-linking (the fallback tile will then show), and are not optimised. Replace with licensed or owned photos in
   `public/images` and update `data/travel.ts`. `docs/archive/PHOTO-SOURCES.md` lists them.
3. **Unsplash photo IDs were not re-verified** (no network). Several generic photos are reused across destinations.
4. **Destination content is intentionally generic** except Rajasthan, Kashmir, Kerala and Bali. No attractions, FAQs
   with facts, prices or travel rules were invented; add verified copy to `destinationStories`.
5. **Enquiries are WhatsApp-handoff only** — no database, email or CRM. This needs credentials and a backend that
   have not been supplied.
6. **Google reviews** (5.0 from 19 reviews, six excerpts) are static, from a snapshot dated 20 Nov 2026 in the
   earlier notes. They will not update automatically; there is no Places API integration.
7. **Saturday hours** on the contact page read "1 AM–1 PM" and are labelled "listed; please verify". They look
   like a typo for another time; confirm with the business and edit `app/contact/page.tsx`.
8. Most page copy sits in long single-line files carried over from the original project; behaviour was preserved
   rather than reformatting every file.
9. No privacy policy or terms pages exist; add before launch, especially if a form backend is added.
10. Parallax/scroll-reveal motion is retained (disabled for reduced-motion users) but was not profiled.
