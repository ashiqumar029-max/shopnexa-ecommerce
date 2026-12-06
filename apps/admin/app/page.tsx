import { COUPONS, DEMO_SALES_7_DAYS, formatPKR, PRODUCTS } from "@shopnexa/api";

const SAMPLE_ORDERS = [
  { id: "SN-DEMO01", customer: "Ayesha Khan", email: "ayesha@example.com", payment: "Cash on Delivery", total: 14998, status: "Processing" },
  { id: "SN-DEMO02", customer: "Bilal Ahmed", email: "bilal@example.com", payment: "Card (Stripe demo)", total: 7499, status: "Shipped" },
  { id: "SN-DEMO03", customer: "Sara Malik", email: "sara@example.com", payment: "Cash on Delivery", total: 23497, status: "Delivered" },
];

export default function AdminHome() {
  const weekRevenue = DEMO_SALES_7_DAYS.reduce((s, d) => s + d.sales, 0);
  const maxSales = Math.max(...DEMO_SALES_7_DAYS.map((d) => d.sales));
  const lowStock = PRODUCTS.filter((p) => p.stock <= 10);

  return (
    <div>
      <h1 className="text-2xl font-bold">Admin dashboard</h1>
      <p className="mt-1 text-sm text-slate-500">
        Standalone admin app. Live orders placed in the storefront appear in the storefront&apos;s own
        /admin page (same browser origin); this app shows demo data so the dashboard works on its own.
      </p>

      <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {[
          { label: "Revenue — last 7 days (demo)", value: formatPKR(weekRevenue) },
          { label: "Products", value: String(PRODUCTS.length) },
          { label: "Low-stock items", value: String(lowStock.length) },
          { label: "Active coupons", value: String(COUPONS.length) },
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
          <ul className="mt-3 space-y-2 text-sm">
            {lowStock.map((p) => (
              <li key={p.id} className="flex justify-between rounded-lg bg-amber-50 px-3 py-2">
                <span>{p.name}</span>
                <b className="text-amber-800">{p.stock} left — reorder</b>
              </li>
            ))}
          </ul>
          <h2 className="mt-5 font-bold">Coupons</h2>
          <ul className="mt-2 space-y-1 text-sm text-slate-600">
            {COUPONS.map((c) => (
              <li key={c.code} className="flex justify-between"><span><b>{c.code}</b> — {c.label}</span><span>{c.percent > 0 ? `${c.percent}% off` : "Free shipping"}</span></li>
            ))}
          </ul>
        </section>
      </div>

      <section className="mt-6 rounded-xl border bg-white p-5">
        <h2 className="font-bold">Sample orders (demo data)</h2>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full text-sm">
            <thead><tr className="border-b text-left text-slate-500"><th className="py-2">Order</th><th>Customer</th><th>Payment</th><th>Total</th><th>Status</th></tr></thead>
            <tbody>
              {SAMPLE_ORDERS.map((o) => (
                <tr key={o.id} className="border-b">
                  <td className="py-2 font-mono text-xs">{o.id}</td>
                  <td className="py-2">{o.customer}<br /><span className="text-xs text-slate-500">{o.email}</span></td>
                  <td className="py-2">{o.payment}</td>
                  <td className="py-2 font-semibold">{formatPKR(o.total)}</td>
                  <td className="py-2">{o.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-6 rounded-xl border bg-white p-5">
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
    </div>
  );
}
