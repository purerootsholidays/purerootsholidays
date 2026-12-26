# Pure Roots Holidays

Travel website built with Next.js (App Router), TypeScript and Tailwind CSS. Every page is static and all content lives in plain files.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the production build
npm run lint
```

## Where to change things

| What | Where |
| --- | --- |
| Phone, WhatsApp, email, address, social links, map | `lib/config.ts` |
| Packages, **prices**, itineraries, inclusions | `data/packages.ts` |
| Destinations | `data/destinations.ts` |
| Activities, FAQs, blog, testimonials | `data/*.ts` |
| Photos, alt text and credits | `data/images.ts` and `public/images/` |
| Colours, buttons, form styles | `app/globals.css` |

New packages, destinations and blog posts get their own page, metadata and sitemap entry automatically.

## Before launch

1. **Logo:** in use at `public/images/logo.png` (square). `app/icon.png` and `app/apple-icon.png` are small copies for the browser tab and phone home screen. The registration number is in `registration` in `lib/config.ts`.
2. **Hero photo:** the current one is `public/images/hero/dal-lake-winter.jpg`. To change it, add a landscape photo about 2400 px wide under a new name, then update `hero` and `heroAlt` in `lib/config.ts`. Keep the main subject to the right, as the headline sits on the left.
3. **Prices:** starting prices are in `data/packages.ts`. The North Kashmir price is still a sample: enter the real one and remove `isPriceSample` from that package.
4. **Package details:** check that itineraries, inclusions and exclusions match what you sell.
5. **Domain:** set `NEXT_PUBLIC_SITE_URL` (see below). **Until it is set, the site tells search engines not to index it.**
6. **Legal pages:** add your payment and cancellation rules, and have both pages reviewed.
7. **Testimonials:** add genuine reviews in `data/testimonials.ts` with `isPlaceholder: false`. `rating`, `avatar` and `photos` are optional; copy the rating exactly as the customer gave it. Until there is a genuine review, the live site shows a link to Google Maps in that panel instead.
8. **Favicon:** replace the temporary `app/icon.svg`.

## Environment variables

Copy `.env.example` to `.env.local`, or set these on your host. Rebuild after changing them.

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Live domain, such as `https://www.example.com`. Used for canonical URLs, sitemap and schema, and turns indexing on. |
| `GMAIL_USER`, `GMAIL_APP_PASSWORD`, `INQUIRY_TO_EMAIL` | Inquiry emails: sending account, its Google app password, and where they are delivered. |
| `NEXT_PUBLIC_INQUIRY_ENDPOINT` | Optional: your own API for the form, instead of email. |
| `NEXT_PUBLIC_GA_ID` | Google Analytics 4 ID. |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | Search Console HTML-tag code. |

## Inquiry form

The form posts to `/api/inquiry`, which checks the details and emails them through Gmail. Set `GMAIL_USER`, `GMAIL_APP_PASSWORD` and `INQUIRY_TO_EMAIL` in `.env.local`, and in the hosting provider's settings when you go live. If sending fails, the visitor is told so and offered WhatsApp and email instead.

This needs hosting that runs Node.js (for example Vercel). It does not work on static-only hosting. To use your own API, set `NEXT_PUBLIC_INQUIRY_ENDPOINT`; it receives a JSON `POST`, and any 2xx response counts as success.

## Replacing photos

Give the new file a new name and update `src` in `data/images.ts`. If you reuse a name, delete the `.next` folder and rebuild, otherwise the old optimised copy can keep showing for a few hours.

## Photo licences

The photos come from Wikimedia Commons. Most require attribution, which `/image-credits` provides, so keep that page while they are in use. When you replace a photo with your own, delete its `credit` in `data/images.ts`.
