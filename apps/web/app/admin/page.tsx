"use client";

import Link from "next/link";
import { useState } from "react";
import { adminStats, DEMO_SALES_7_DAYS, formatPKR, PRODUCTS, COUPONS } from "@shopnexa/api";
import { useStore } from "../lib/store";

export default function AdminPage() {
  const { orders, user } = useStore();
  const [statusFilter, setStatusFilter] = useState("All");
  const stats = adminStats(orders);
  const maxSales = Math.max(...DEMO_SALES_7_DAYS.map((d) => d.sales));
  const visibleOrders = statusFilter === "All" ? orders : orders.filter((o) => o.status === statusFilter);

  if (!user || user.role !== "admin") {
    return (
      <div className="mx-auto max-w-md rounded-xl border bg-white p-8 text-center">
        <h1 className="text-2xl font-bold">Admin only</h1>
        <p className="mt-2 text-slate-500">
          Sign in with the demo admin account to open the dashboard:
          <br /><b>admin@shopnexa.demo</b> / <b>admin123</b>
        </p>
        <Link href="/login" className="mt-5 inline-block rounded-lg bg-brand-600 px-5 py-2.5 font-semibold text-white">Sign in</Link>
      </div>
    );
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold">Admin dashboard</h1>
        <span className="text-sm text-slate-500">Signed in as {user.name} · demo data + your placed orders</span>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {[
          { label: "Revenue (placed orders)", value: formatPKR(stats.revenue) },
          { label: "Orders", value: String(stats.orders) },
          { label: "Units sold", value: String(stats.units) },
          { label: "Avg. order value", value: formatPKR(stats.avgOrder) },
        ].map((s) => (
          <div key={s.label} className="rounded-xl border bg-white p-4">
            <p className="text-sm text-slate-500">{s.label}</p>
            <p className="mt-1 text-2xl font-bold">{s.value}</p>
          </div>
        ))}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <section className="rounded-xl border bg-white p-5">
          <h2 className="font-bold">Sales — last 7 days (demo)</h2>
          <div className="mt-4 flex items-end gap-2" style={{ height: 160 }}>
            {DEMO_SALES_7_DAYS.map((d) => (
              <div key={d.day} className="flex flex-1 flex-col items-center gap-1">
                <span className="text-xs font-semibold">{formatPKR(d.sales)}</span>
                <div className="w-full rounded-t bg-brand-600" style={{ height: `${Math.round((d.sales / maxSales) * 110)}px` }} />
                <span className="text-xs text-slate-500">{d.day}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-xl border bg-white p-5">
          <h2 className="font-bold">Low stock alerts</h2>
          {stats.lowStock.length === 0 ? (
            <p className="mt-3 text-sm text-slate-500">No low-stock products. Good.</p>
          ) : (
            <ul className="mt-3 space-y-2 text-sm">
              {stats.lowStock.map((p) => (
                <li key={p.id} className="flex justify-between rounded-lg bg-amber-50 px-3 py-2">
                  <span>{p.name}</span>
                  <b className="text-amber-800">{p.stock} left — reorder</b>
                </li>
              ))}
            </ul>
          )}
          <h2 className="mt-5 font-bold">Top products by reviews</h2>
          <ul className="mt-2 space-y-1 text-sm text-slate-600">
            {stats.topProducts.map((p) => (
              <li key={p.id} className="flex justify-between"><span>{p.name}</span><span>★ {p.rating} ({p.reviews})</span></li>
            ))}
          </ul>
        </section>
      </div>

      <section className="mt-6 rounded-xl border bg-white p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-bold">Orders ({visibleOrders.length})</h2>
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="rounded-lg border px-3 py-1.5 text-sm">
            {["All", "Processing", "Shipped", "Delivered", "Cancelled"].map((s) => <option key={s}>{s}</option>)}
          </select>
        </div>
        {visibleOrders.length === 0 ? (
          <p className="mt-3 text-sm text-slate-500">
            No orders yet in this browser. Place a test order from the store — it will appear here.
            (Orders are stored locally in demo mode; connect Supabase to persist them.)
          </p>
        ) : (
          <div className="mt-3 overflow-x-auto">
            <table className="w-full text-sm">
              <thead><tr className="border-b text-left text-slate-500"><th className="py-2">Order</th><th>Customer</th><th>Payment</th><th>Total</th><th>Status</th><th>Date</th></tr></thead>
              <tbody>
                {visibleOrders.map((o) => (
                  <tr key={o.id} className="border-b">
                    <td className="py-2 font-mono text-xs">{o.id}</td>
                    <td className="py-2">{o.customer.name}<br /><span className="text-xs text-slate-500">{o.customer.email}</span></td>
                    <td className="py-2">{o.paymentMethod === "cod" ? "COD" : "Card"}</td>
                    <td className="py-2 font-semibold">{formatPKR(o.total)}</td>
                    <td className="py-2">{o.status}</td>
                    <td className="py-2 text-xs text-slate-500">{new Date(o.createdAt).toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <section className="rounded-xl border bg-white p-5">
          <h2 className="font-bold">Inventory</h2>
          <ul className="mt-3 space-y-2 text-sm">
            {PRODUCTS.map((p) => (
              <li key={p.id} className="flex justify-between gap-2">
                <span>{p.name} <span className="text-slate-400">· {p.category}</span></span>
                <span className={p.stock <= 10 ? "font-bold text-amber-700" : ""}>{p.stock} in stock</span>
              </li>
            ))}
          </ul>
        </section>
        <section className="rounded-xl border bg-white p-5">
          <h2 className="font-bold">Coupons</h2>
          <ul className="mt-3 space-y-2 text-sm">
            {COUPONS.map((c) => (
              <li key={c.code} className="flex justify-between gap-2 rounded-lg bg-slate-50 px-3 py-2">
                <span><b>{c.code}</b> — {c.label}</span>
                <span>{c.percent > 0 ? `${c.percent}% off` : "Free shipping"}</span>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xs text-slate-500">Coupons live in packages/api/src/cart.ts and packages/db/seed.json — edit in one place and both stay in sync.</p>
        </section>
      </div>
    </div>
  );
}
