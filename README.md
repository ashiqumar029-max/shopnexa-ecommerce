# ShopNexa — Full-Stack E-Commerce Store + Admin Dashboard

![Next.js](https://img.shields.io/badge/Next.js-14-black?logo=nextdotjs)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?logo=tailwindcss)
![License: MIT](https://img.shields.io/badge/License-MIT-green)

A complete e-commerce store built with **Next.js (TypeScript) + Tailwind CSS** — product
catalog, search/filter/sort, cart, **Stripe + Cash on Delivery checkout**, order
confirmation with downloadable invoice, and an **admin dashboard** with sales charts,
orders, inventory and coupons. Supabase-ready: with no keys it runs on local seed/demo
data, and with keys it uses Supabase Postgres + Auth.

> Built by [Umar Ashiq](https://github.com/ashiqumar029-max) — Project 1 of 3 in the
> weekly GitHub series (Mon / Wed / Fri).

## ✨ Features

- **Storefront** — 12 seeded products, search, category filter, price/rating sort, product detail pages with related products
- **Cart** — quantity controls, localStorage persistence, coupon codes (`WELCOME10` 10% off, `SAVE20` 20% over Rs 10,000, `FREESHIP` free delivery), free delivery over Rs 5,000
- **Checkout** — delivery form, Cash on Delivery or Card via Stripe (demo mode: any 12+ digit number, no real charge)
- **Orders** — order confirmation page, downloadable invoice (PDF-ready HTML), order confirmation email text ready for Resend/SMTP
- **Admin dashboard** — revenue / orders / units / average order value, 7-day sales chart, low-stock alerts, orders table with status filter, inventory list, coupons
- **Auth (demo)** — admin `admin@shopnexa.demo` / `admin123`, customer `customer@shopnexa.demo` / `customer123`; Supabase Auth when keys are set
- **SEO** — metadata, Open Graph, `sitemap.ts` with product pages

## 🗂 Structure

```
shopnexa-ecommerce/
├── apps/web/            # Storefront + admin (/admin) — Next.js, http://localhost:3000
├── apps/admin/          # Standalone admin dashboard — Next.js, http://localhost:3001
├── packages/api/        # Shared logic: products, cart, coupons, orders, auth, analytics
├── packages/db/         # Supabase schema.sql + seed.json + seed.js
├── docs/                # Screenshots guide
├── README.md  LICENSE  .gitignore  package.json
└── .env.example
```

## 🚀 Run locally

```bash
npm install
npm run seed          # validates the seed data (12 products, 3 coupons)
npm run dev           # storefront at http://localhost:3000
npm run dev:admin     # standalone admin at http://localhost:3001 (separate terminal)
```

No keys needed — demo mode works out of the box with seed data.

### Try it

1. Browse the store, add products to the cart.
2. Apply coupon `WELCOME10` on the cart page.
3. Checkout with Cash on Delivery (or card `4242 4242 4242 4242` in Stripe demo mode).
4. Download the invoice from the confirmation page.
5. Sign in as admin (`admin@shopnexa.demo` / `admin123`) and open `/admin` — your order is listed there.

## 🔌 Go live with Supabase + Stripe

1. Copy `.env.example` to `.env.local` and fill in:
   - `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `STRIPE_SECRET_KEY`, `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`
2. In the Supabase SQL editor, run `packages/db/schema.sql`, then insert the rows from `packages/db/seed.json`.
3. Deploy to Vercel (`vercel` or import the repo in the Vercel dashboard) and set the same env vars there.

## 📸 Screenshots

See [`docs/screenshots.md`](docs/screenshots.md) — add `storefront.png`, `product.png`,
`cart-checkout.png` and `admin.png` after the first deploy.

## 📄 License

MIT — see [LICENSE](LICENSE).
