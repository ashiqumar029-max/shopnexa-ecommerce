import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ShopNexa Admin",
  description: "ShopNexa standalone admin dashboard — sales, orders, inventory and coupons.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="border-b bg-white">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
            <p className="text-xl font-extrabold">Shop<span className="text-brand-600">Nexa</span> <span className="text-sm font-medium text-slate-500">Admin</span></p>
            <p className="text-sm text-slate-500">Standalone dashboard · port 3001</p>
          </div>
        </header>
        <main className="mx-auto max-w-7xl px-4 py-8">{children}</main>
      </body>
    </html>
  );
}
