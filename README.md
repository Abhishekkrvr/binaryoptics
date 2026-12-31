# Binary Optics

A scroll-driven showcase site for **Binary Optics**, an online store for prescription glasses and sunglasses.

**Live:** https://binaryopticsinshowcase.vercel.app/
**Store:** https://binaryoptics.in

## Highlights

- Pinned hero with a card stack that fans out on scroll (zig-zag grid on mobile and tablet)
- Offers section: a pinned horizontal scroll with Upto 50% off, 3 Free Gifts, Free Shipping and Free Clear Lens
- Catalog with Sunglasses / Eyeglasses tabs, a zoom lightbox and one-tap "Order on WhatsApp"
- "Find your fit" face-shape guide
- Prices section with stacked cards and count-up price animation
- Mobile-first layout with a full-screen animated menu
- Line-grid background, scroll progress bar, back-to-top button, first-visit loader
- SEO: metadata, Open Graph image, JSON-LD, sitemap and robots

## Tech stack

- Next.js 14 (App Router), React 18, TypeScript
- Tailwind CSS 3
- GSAP (ScrollTrigger, SplitText) and Lenis smooth scroll
- Inter Tight Variable via `@fontsource-variable/inter-tight`

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
```

Production build:

```bash
npm run build
npm start
```

## Project structure

```
app/            layout, page, global CSS, sitemap, robots, OG image
components/     one file per section (Hero, Offers, Catalog, Prices, Footer, ...)
lib/data.ts     products, prices, WhatsApp number, site URL
public/img/     product and model images (webp)
```

## Customise

| What | Where |
| --- | --- |
| Products, prices, MRP | `PRODUCTS` in `lib/data.ts` |
| Product and model images | `public/img/` and the `IMG` map in `lib/data.ts` |
| WhatsApp number | `WHATSAPP_NUMBER` and `WHATSAPP_DISPLAY` in `lib/data.ts` |
| Store link used by every shop button | `SITE` in `lib/data.ts` |
| Offer panels | `PANELS` in `components/Offers.tsx` |
| Brand colours | `tailwind.config.ts` (lime `#CDF22B`, blue `#1E45FB`) |

## Deploy (Vercel)

1. Push the repo to GitHub and import it in Vercel (**Add New, then Project**).
2. Add the environment variable `NEXT_PUBLIC_SITE_URL` with the live URL (for example `https://binaryopticsinshowcase.vercel.app`). It is used for the canonical link, Open Graph image and sitemap.
3. Deploy. Every `git push` to `main` redeploys automatically.

## Notes

- Animations respect `prefers-reduced-motion`.
- Use only photos you own or have a licence for.
- Prices and offers shown on the site should match what is live on binaryoptics.in.
