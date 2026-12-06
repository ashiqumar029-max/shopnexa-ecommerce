"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { formatPKR, type PaymentMethod } from "@shopnexa/api";
import { useStore } from "../lib/store";

export default function CheckoutPage() {
  const { cart, totals, placeOrder, coupon } = useStore();
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [payment, setPayment] = useState<PaymentMethod>("cod");
  const [card, setCard] = useState("");
  const [error, setError] = useState("");

  if (cart.length === 0) {
    return (
      <div className="rounded-xl border bg-white p-10 text-center">
        <h1 className="text-2xl font-bold">Nothing to check out</h1>
        <p className="mt-2 text-slate-500">Your cart is empty.</p>
        <Link href="/" className="mt-5 inline-block rounded-lg bg-brand-600 px-5 py-2.5 font-semibold text-white">Browse products</Link>
      </div>
    );
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !email.includes("@") || !phone.trim() || !address.trim() || !city.trim()) {
      setError("Please fill in all delivery fields with a valid email.");
      return;
    }
    if (payment === "stripe") {
      const digits = card.replace(/\D/g, "");
      if (digits.length < 12) {
        setError("For the demo card payment, enter any 12+ digit card number (no real charge is made).");
        return;
      }
    }
    const order = placeOrder({ name: name.trim(), email: email.trim(), phone: phone.trim(), address: address.trim(), city: city.trim() }, payment);
    router.push(`/order/${order.id}`);
  }

  const input = "w-full rounded-lg border px-3 py-2";

  return (
    <div>
      <h1 className="text-2xl font-bold">Checkout</h1>
      <form onSubmit={submit} className="mt-6 grid gap-6 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-2">
          <section className="rounded-xl border bg-white p-5">
            <h2 className="font-bold">Delivery details</h2>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              <input className={input} placeholder="Full name" value={name} onChange={(e) => setName(e.target.value)} />
              <input className={input} placeholder="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
              <input className={input} placeholder="Phone (e.g. 03xx-xxxxxxx)" value={phone} onChange={(e) => setPhone(e.target.value)} />
              <input className={input} placeholder="City" value={city} onChange={(e) => setCity(e.target.value)} />
              <input className={`${input} sm:col-span-2`} placeholder="Full address" value={address} onChange={(e) => setAddress(e.target.value)} />
            </div>
          </section>

          <section className="rounded-xl border bg-white p-5">
            <h2 className="font-bold">Payment method</h2>
            <label className="mt-3 flex cursor-pointer items-start gap-3 rounded-lg border p-3">
              <input type="radio" name="pay" checked={payment === "cod"} onChange={() => setPayment("cod")} className="mt-1" />
              <span><b>Cash on Delivery</b><br /><span className="text-sm text-slate-500">Pay in cash when your order arrives. No advance payment.</span></span>
            </label>
            <label className="mt-3 flex cursor-pointer items-start gap-3 rounded-lg border p-3">
              <input type="radio" name="pay" checked={payment === "stripe"} onChange={() => setPayment("stripe")} className="mt-1" />
              <span><b>Card — Stripe (demo mode)</b><br /><span className="text-sm text-slate-500">Demo checkout: any 12+ digit number works, no real charge. Live Stripe keys go in .env.local.</span></span>
            </label>
            {payment === "stripe" && (
              <input className={`${input} mt-3`} placeholder="Card number (demo: 4242 4242 4242 4242)" value={card} onChange={(e) => setCard(e.target.value)} />
            )}
          </section>
          {error && <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>}
        </div>

        <aside className="h-fit rounded-xl border bg-white p-5">
          <h2 className="font-bold">Order summary</h2>
          <dl className="mt-3 space-y-2 text-sm">
            <div className="flex justify-between"><dt>Items ({cart.reduce((s, i) => s + i.qty, 0)})</dt><dd>{formatPKR(totals.subtotal)}</dd></div>
            <div className="flex justify-between text-green-700"><dt>Discount{coupon && totals.couponValid ? ` (${coupon})` : ""}</dt><dd>− {formatPKR(totals.discount)}</dd></div>
            <div className="flex justify-between"><dt>Delivery</dt><dd>{totals.delivery === 0 ? "Free" : formatPKR(totals.delivery)}</dd></div>
            <div className="flex justify-between border-t pt-2 text-base font-bold"><dt>Total</dt><dd>{formatPKR(totals.total)}</dd></div>
          </dl>
          <button type="submit" className="mt-4 w-full rounded-lg bg-brand-600 py-2.5 font-semibold text-white hover:bg-brand-700">
            Place order — {formatPKR(totals.total)}
          </button>
          <p className="mt-2 text-xs text-slate-500">Demo mode: orders are saved in your browser (localStorage). Connect Supabase to store them in the database.</p>
        </aside>
      </form>
    </div>
  );
}
