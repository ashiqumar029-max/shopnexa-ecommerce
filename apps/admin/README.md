# ShopNexa Admin (standalone)

This is the standalone admin dashboard app. It runs on **port 3001** and shows
sales charts, low-stock alerts, coupons, inventory and sample orders from the
shared `@shopnexa/api` package — so the dashboard works even without the
storefront running.

```bash
npm run dev:admin   # from the repo root — http://localhost:3001
```

Live orders placed in the storefront are stored in the storefront's browser
storage and appear in the storefront's own `/admin` page (same origin).
Once Supabase is connected, both apps read orders from the same database
(see `packages/db/schema.sql`).
