# Stiche Royale

Online storefront for Stiche Royale, a fashion house in Kano, Nigeria.
Built with React, TypeScript, Vite, Tailwind CSS v4 and React Router.

```bash
npm install
npm run dev       # local development
npm run build     # production build
npm run lint
```

## Add your products

All products live in one array: `src/data/products.ts`.
Copy any object in `products`, give it a new unique `id`, and fill in the fields.

| Field | What it does |
| --- | --- |
| `section` | Which shop page it appears on: `men`, `women`, `native`, `accessories` or `occasion` |
| `collection` | Optional. A collection slug: `new-season`, `the-classics`, `occasion` |
| `isNew` / `isBestSeller` | Lists it under New Arrivals / Best Sellers |
| `compareAtPrice` | Set higher than `price` and the product shows as on sale and appears on `/shop/sale` |
| `gallery` | Extra product photos |
| `inStock: false` | Shows "Sold out" and disables Add to bag |

Shop pages, search, collections, wishlist, cart and checkout all update automatically.
Shop pages with no products show a friendly "Coming soon" message.

Product images are currently Unsplash placeholders. Replace the `image` URLs with your own photos
(put files in `/public` and use paths like `/products/suit-1.jpg`).

## Your details and settings

Edit `src/data/site.ts`: email, phone, WhatsApp number, address, opening hours, Instagram handle,
delivery fees, free-delivery threshold and the return window. These feed the contact page, footer,
FAQ, checkout and policy pages.

## Hero video and next-drop countdown

- Put your video at `public/hero.mp4` (H.264, 10 to 20 seconds, ideally under 8MB, no sound needed).
  An optional `public/hero.webm` is used first by browsers that support it.
  The video plays muted and on a loop, with a pause button. Until a file exists, a photo with a slow zoom shows instead.
- To show a "Next drop in" countdown on the hero, set `nextDrop` in `src/data/site.ts` to a real date,
  for example `"2027-02-01T10:00:00+01:00"`. While it is `null`, or once the date has passed, no countdown shows.
  Please only use a real date.

## Brand colour and logo

- The purple and gold are sampled from your logo and defined in `src/index.css` (`--color-royal`, `--color-royal-deep`, `--color-royal-light`,
  `--color-lilac`). Change those values to match your logo exactly and the whole site follows.
- Your logo files are in `public/logo`. To swap them, replace the PNGs there and keep the same names.
- The browser-tab icon is `public/favicon.png` (and `apple-touch-icon.png` for phones).

## How orders work right now

There is no payment gateway or backend yet. When a customer places an order:

1. The order is saved on their device and shown on a confirmation page.
2. They tap **Send order on WhatsApp**, which opens a message to your number with the full order.
3. You confirm and share bank details (or arrange pay on delivery within Kano).

Bespoke requests also continue on WhatsApp, and the contact form opens the visitor's email app.

### Recommended next steps

- Add a payment provider such as Paystack or Flutterwave for card payments.
- Connect the newsletter form (`src/components/Newsletter.tsx`) to Mailchimp, Brevo or similar.
  At the moment it only shows a thank-you message and does not store the email.
- Add real customer accounts. `/account` is a visual placeholder and stores nothing.
- Replace the placeholder testimonials in `src/data/testimonials.ts` with real client words.
- Have `/privacy` and `/terms` (in `src/data/infoPages.ts`) reviewed by a legal professional.

## Pages

Home, Men / Women / Native / Occasion / Accessories / New / Sale / Best Sellers (`/shop/:slug`), Product
detail, Collections and collection pages, Search, Bespoke, Bag, Checkout, Order confirmation, Wishlist,
Account, Our Story, Journal and articles, Craftsmanship, Careers, Press, Contact, FAQs, Size guide,
Shipping & returns, Care instructions, Privacy, Terms and a 404 page.

## AI chat assistant

The chat bubble talks to `api/chat.ts`, a Vercel serverless function that asks Claude for the reply (it already knows your products from `src/data/products.ts` and your policies from `src/data/site.ts`).

1. Create an API key at console.anthropic.com and set a monthly spend limit there.
2. In Vercel: Project > Settings > Environment Variables, add `ANTHROPIC_API_KEY`, then redeploy.
3. Optional: `CHAT_MODEL` to pick a different model (default `claude-haiku-5-5`, the cheapest).

Until the key is set the bubble opens but replies "can't answer right now" with a WhatsApp link. `npm run dev` does not run `/api`; use `npx vercel dev` to try the chat locally.
