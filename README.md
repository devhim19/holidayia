# Holidayia — Minimalist Travel Ideas & Deals

A clean, fast Next.js site for **holidayia.com** with:
- Trip idea generator (no external API by default)
- Deals page with affiliate-ready links
- Google AdSense integration (ads.txt included)
- Newsletter capture (Buttondown/Mailchimp-ready)
- SEO: sitemap & robots
- Legal pages (Terms, Privacy)

## Quick Start

```bash
npm i
cp .env.example .env # fill values
npm run dev
```

## Deploy

- **Vercel** (recommended): Import repo, set env vars from `.env`, deploy. Point `holidayia.com` to Vercel and set it as the Production domain.
- **Netlify/Render**: Build command `npm run build`, Publish directory `.next` with Next adapter.

## AdSense Setup

1. Apply/Sign in to AdSense and add domain `holidayia.com`.
2. Replace `NEXT_PUBLIC_ADSENSE_CLIENT` in `.env` with your `ca-pub-...` ID.
3. Keep `public/ads.txt` and replace `pub-XXXXXXXXXXXXXXXX` with your publisher ID.
4. Place ad units in UI using `<AdSlot slot="YOUR_SLOT_ID" />` (already added on Home/Deals).

## Affiliate Setup (High Monetization)

- Replace placeholder IDs in `data/deals.json` and in generated links (`/api/ideas`) with your params for:
  - Skyscanner, Booking.com, Viator/Klook, PolicyBazaar, Amazon (for travel gear).
- Add more providers easily by editing data files.
- Keep content helpful and human — it improves RPMs and conversions.

## Newsletter

- Create a Buttondown/Mailchimp account.
- For Buttondown: set `BUTTONDOWN_API_KEY` in `.env`. The `/api/subscribe` route will forward emails.
- Alternatively, embed your provider’s HTML form in `components/Newsletter.tsx`.

## Customize

- Styling: Tailwind in `app/globals.css` and utility classes.
- Content: Update `data/destinations.json` and `data/deals.json`.
- SEO: Update `app/layout.tsx` metadata. Add more routes and include them in `sitemap` route.

## Notes

- The generator is deterministic; you can extend `/api/ideas` to call OpenAI if `OPENAI_API_KEY` is set.
- Ad placements are conservative to maintain UX; you can add more `<AdSlot />` blocks on content pages.
- Ensure compliance with AdSense and affiliate program policies.
