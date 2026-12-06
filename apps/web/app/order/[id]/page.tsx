"use client";

import Link from "next/link";
import { formatPKR, invoiceHtml, orderEmailText, type Order } from "@shopnexa/api";
import { useStore } from "../../lib/store";

export default function OrderPage({ params }: { params: { id: string } }) {
  const { orders } = useStore();
  const order = orders.find((o) => o.id === params.id);

  if (!order) {
    return (
      <div className="rounded-xl border bg-white p-10 text-center">
        <h1 className="text-2xl font-bold">Order not found</h1>
        <p className="mt-2 text-slate-500">This order is not in this browser — orders are saved locally in demo mode.</p>
        <Link href="/" className="mt-5 inline-block rounded-lg bg-brand-600 px-5 py-2.5 font-semibold text-white">Back to store</Link>
      </div>
    );
  }

  function downloadInvoice(o: Order) {
    const blob = new Blob([invoiceHtml(o)], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `invoice-${o.id}.html`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="mx-auto max-w-2xl">
      <div className="rounded-xl border bg-white p-8 text-center">
        <p className="text-4xl">✓</p>
        <h1 className="mt-2 text-2xl font-bold">Order placed!</h1>
        <p className="mt-2 text-slate-600">
          Thank you, {order.customer.name}. Your order <b>{order.id}</b> is {order.status.toLowerCase()}.
        </p>
        <p className="mt-1 text-sm text-slate-500">
          {order.paymentMethod === "cod" ? "Pay in cash when your order arrives." : "Paid by card (Stripe demo — no real charge)."}
          {" "}A confirmation email would be sent to {order.customer.email} when email is wired (see README).
        </p>
        <p className="mt-3 text-sm text-slate-500">Delivery to: {order.customer.address}, {order.customer.city}</p>
      </div>

      <div className="mt-6 rounded-xl border bg-white p-5">
        <h2 className="font-bold">Items</h2>
        <ul className="mt-3 space-y-2 text-sm">
          {order.lines.map((l) => (
            <li key={l.productId} className="flex justify-between">
              <span>{l.name} × {l.qty}</span>
              <span>{formatPKR(l.price * l.qty)}</span>
            </li>
          ))}
        </ul>
        <dl className="mt-4 space-y-1 border-t pt-3 text-sm">
          <div className="flex justify-between"><dt>Subtotal</dt><dd>{formatPKR(order.subtotal)}</dd></div>
          <div className="flex justify-between"><dt>Discount</dt><dd>− {formatPKR(order.discount)}</dd></div>
          <div className="flex justify-between"><dt>Delivery</dt><dd>{formatPKR(order.delivery)}</dd></div>
          <div className="flex justify-between text-base font-bold"><dt>Total</dt><dd>{formatPKR(order.total)}</dd></div>
        </dl>
        <div className="mt-5 flex flex-wrap gap-3">
          <button onClick={() => downloadInvoice(order)} className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white">Download invoice (PDF-ready HTML)</button>
          <Link href="/" className="rounded-lg border px-4 py-2 text-sm font-semibold">Continue shopping</Link>
          <Link href="/admin" className="rounded-lg border px-4 py-2 text-sm font-semibold">View in admin</Link>
        </div>
        <details className="mt-4 text-xs text-slate-500">
          <summary className="cursor-pointer font-semibold">Confirmation email preview (demo)</summary>
          <pre className="mt-2 whitespace-pre-wrap rounded bg-slate-50 p-3">{orderEmailText(order)}</pre>
        </details>
      </div>
    </div>
  );
}
