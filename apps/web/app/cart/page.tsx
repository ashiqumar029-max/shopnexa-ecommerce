"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { findCoupon, formatPKR, PRODUCTS } from "@shopnexa/api";
import { useStore } from "../lib/store";

export default function CartPage() {
  const { cart, setQty, remove, totals, applyCoupon, coupon } = useStore();
  const [code, setCode] = useState("");
  const [message, setMessage] = useState("");

  const lines = cart.map((item) => ({ ...item, product: PRODUCTS.find((p) => p.id === item.productId)! })).filter((l) => l.product);

  if (lines.length === 0) {
    return (
      <div className="rounded-xl border bg-white p-10 text-center">
        <h1 className="text-2xl font-bold">Your cart is empty</h1>
        <p className="mt-2 text-slate-500">Add some products from the store to get started.</p>
        <Link href="/" className="mt-5 inline-block rounded-lg bg-brand-600 px-5 py-2.5 font-semibold text-white">Browse products</Link>
      </div>
    );
  }

  function handleApply() {
    const found = findCoupon(code);
    if (!found) { setMessage("That coupon code is not valid."); return; }
    if (totals.subtotal < found.minSubtotal) {
      setMessage(`This coupon needs a subtotal of at least ${formatPKR(found.minSubtotal)}.`);
      return;
    }
    applyCoupon(code);
    setMessage(`Coupon ${found.code} applied — ${found.label}.`);
  }

  return (
    <div>
      <h1 className="text-2xl font-bold">Your cart</h1>
      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-2">
          {lines.map(({ product, qty }) => (
            <div key={product.id} className="flex gap-4 rounded-xl border bg-white p-4">
              <Image src={product.image} alt={product.name} width={120} height={90} className="h-20 w-24 rounded-lg object-cover" />
              <div className="flex-1">
                <Link href={`/product/${product.slug}`} className="font-semibold hover:text-brand-600">{product.name}</Link>
                <p className="text-sm text-slate-500">{formatPKR(product.price)} each</p>
                <div className="mt-2 flex items-center gap-2">
                  <button onClick={() => setQty(product.id, qty - 1)} className="rounded border px-2 py-1">−</button>
                  <span className="w-8 text-center">{qty}</span>
                  <button onClick={() => setQty(product.id, qty + 1)} className="rounded border px-2 py-1">+</button>
                  <button onClick={() => remove(product.id)} className="ml-3 text-sm text-red-600 hover:underline">Remove</button>
                </div>
              </div>
              <p className="font-bold">{formatPKR(product.price * qty)}</p>
            </div>
          ))}
        </div>

        <aside className="h-fit rounded-xl border bg-white p-5">
          <h2 className="font-bold">Order summary</h2>
          <div className="mt-3 flex gap-2">
            <input value={code} onChange={(e) => setCode(e.target.value)} placeholder="Coupon code (e.g. WELCOME10)" className="w-full rounded-lg border px-3 py-2 text-sm" />
            <button onClick={handleApply} className="rounded-lg bg-slate-900 px-3 py-2 text-sm font-semibold text-white">Apply</button>
          </div>
          {message && <p className="mt-2 text-sm text-slate-600">{message}</p>}
          {coupon && totals.couponValid && <p className="mt-2 text-sm font-semibold text-green-700">Applied: {coupon}</p>}
          <dl className="mt-4 space-y-2 text-sm">
            <div className="flex justify-between"><dt>Subtotal</dt><dd>{formatPKR(totals.subtotal)}</dd></div>
            <div className="flex justify-between text-green-700"><dt>Discount</dt><dd>− {formatPKR(totals.discount)}</dd></div>
            <div className="flex justify-between"><dt>Delivery</dt><dd>{totals.delivery === 0 ? "Free" : formatPKR(totals.delivery)}</dd></div>
            <div className="flex justify-between border-t pt-2 text-base font-bold"><dt>Total</dt><dd>{formatPKR(totals.total)}</dd></div>
          </dl>
          {totals.subtotal < 5000 && (
            <p className="mt-3 rounded-lg bg-amber-50 p-2 text-xs text-amber-800">
              Add {formatPKR(5000 - totals.subtotal)} more for free delivery.
            </p>
          )}
          <Link href="/checkout" className="mt-4 block rounded-lg bg-brand-600 py-2.5 text-center font-semibold text-white hover:bg-brand-700">
            Checkout
          </Link>
        </aside>
      </div>
    </div>
  );
}
