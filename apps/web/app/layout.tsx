import type { Metadata } from "next";
import "./globals.css";
import Header from "./components/Header";
import { StoreProvider } from "./lib/store";

export const metadata: Metadata = {
  title: "ShopNexa — Online Store | Shoes, Electronics, Fashion & More",
  description:
    "ShopNexa is a full-stack e-commerce store: products, cart, Stripe + Cash on Delivery checkout, and an admin dashboard. Free delivery over Rs 5,000.",
  keywords: ["ecommerce", "online store", "shopping", "nextjs", "stripe", "pakistan"],
  openGraph: {
    title: "ShopNexa — Online Store",
    description: "Products, cart, Stripe + COD checkout and admin dashboard.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <StoreProvider>
          <Header />
          <main className="mx-auto min-h-[70vh] max-w-7xl px-4 py-8">{children}</main>
          <footer className="border-t bg-white">
            <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-8 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
              <p>© 2026 ShopNexa — built by Umar Ashiq. Demo store, prices in PKR.</p>
              <p>
                Free delivery over Rs 5,000 · Cash on Delivery available ·{" "}
                <a className="text-brand-600 underline" href="/admin">
                  Admin dashboard
                </a>
              </p>
            </div>
          </footer>
        </StoreProvider>
      </body>
    </html>
  );
}
