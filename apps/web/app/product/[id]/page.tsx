"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { formatPKR, getProduct, PRODUCTS } from "@shopnexa/api";
import { useStore } from "../../lib/store";

export default function ProductPage({ params }: { params: { id: string } }) {
  const product = getProduct(params.id);
  const { add } = useStore();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  if (!product) {
    return (
      <div className="rounded-xl border bg-white p-8 text-center">
        <h1 className="text-xl font-bold">Product not found</h1>
        <p className="mt-2 text-slate-500">This product does not exist or was removed.</p>
        <Link href="/" className="mt-4 inline-block rounded-lg bg-brand-600 px-4 py-2 text-white">Back to store</Link>
      </div>
    );
  }

  const related = PRODUCTS.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);

  return (
    <div>
      <div className="grid gap-8 md:grid-cols-2">
        <Image src={product.image} alt={product.name} width={800} height={600} className="w-full rounded-xl border object-cover" />
        <div>
          <span className="text-sm font-semibold uppercase tracking-wide text-brand-600">{product.category}</span>
          {product.badge && <span className="ml-2 rounded-full bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-800">{product.badge}</span>}
          <h1 className="mt-2 text-3xl font-extrabold">{product.name}</h1>
          <p className="mt-2 text-slate-500">★ {product.rating} · {product.reviews} reviews · {product.stock} in stock</p>
          <div className="mt-4 flex items-baseline gap-3">
            <span className="text-3xl font-bold">{formatPKR(product.price)}</span>
            {product.compareAt && (
              <>
                <span className="text-lg text-slate-400 line-through">{formatPKR(product.compareAt)}</span>
                <span className="rounded bg-green-100 px-2 py-0.5 text-sm font-semibold text-green-800">
                  Save {formatPKR(product.compareAt - product.price)}
                </span>
              </>
            )}
          </div>
          <p className="mt-4 leading-relaxed text-slate-600">{product.description}</p>
          <div className="mt-6 flex items-center gap-3">
            <label className="text-sm font-medium">Qty</label>
            <input type="number" min={1} max={product.stock} value={qty} onChange={(e) => setQty(Math.max(1, Math.min(product.stock, Number(e.target.value) || 1)))} className="w-20 rounded-lg border px-3 py-2" />
            <button
              onClick={() => { add(product.id, qty); setAdded(true); }}
              disabled={product.stock <= 0}
              className="rounded-lg bg-brand-600 px-5 py-2.5 font-semibold text-white hover:bg-brand-700 disabled:bg-slate-300"
            >
              {added ? "Added to cart ✓" : "Add to cart"}
            </button>
            <Link href="/cart" className="rounded-lg border px-5 py-2.5 font-semibold hover:bg-slate-50">View cart</Link>
          </div>
          <ul className="mt-6 space-y-1 text-sm text-slate-600">
            <li>✓ Free delivery over Rs 5,000</li>
            <li>✓ Cash on Delivery available</li>
            <li>✓ 7-day easy returns</li>
          </ul>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-12">
          <h2 className="text-xl font-bold">You may also like</h2>
          <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((p) => (
              <Link key={p.id} href={`/product/${p.slug}`} className="overflow-hidden rounded-xl border bg-white hover:shadow-md">
                <Image src={p.image} alt={p.name} width={800} height={600} className="h-36 w-full object-cover" />
                <div className="p-3">
                  <p className="font-semibold">{p.name}</p>
                  <p className="text-sm text-slate-500">{formatPKR(p.price)}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
