"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { CATEGORIES, formatPKR, searchProducts } from "@shopnexa/api";
import { useStore } from "./lib/store";

export default function HomePage() {
  const { add } = useStore();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("featured");
  const [added, setAdded] = useState<string | null>(null);

  const products = useMemo(() => {
    const list = searchProducts(query, category);
    if (sort === "price-asc") return [...list].sort((a, b) => a.price - b.price);
    if (sort === "price-desc") return [...list].sort((a, b) => b.price - a.price);
    if (sort === "rating") return [...list].sort((a, b) => b.rating - a.rating);
    return [...list].sort((a, b) => Number(b.featured || false) - Number(a.featured || false));
  }, [query, category, sort]);

  function handleAdd(id: string) {
    add(id);
    setAdded(id);
    window.setTimeout(() => setAdded((cur) => (cur === id ? null : cur)), 1200);
  }

  return (
    <div>
      <section className="rounded-2xl bg-slate-900 px-6 py-10 text-white sm:px-10">
        <h1 className="max-w-2xl text-3xl font-extrabold leading-tight sm:text-4xl">
          Everything you need. Delivered to your door.
        </h1>
        <p className="mt-3 max-w-xl text-slate-300">
          Shoes, electronics, fashion, home and fitness — with Cash on Delivery,
          free delivery over Rs 5,000, and easy returns.
        </p>
        <p className="mt-4 inline-block rounded-full bg-white/10 px-3 py-1 text-sm">
          Use code <b>WELCOME10</b> for 10% off your first order
        </p>
      </section>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search products…"
          className="w-full rounded-lg border px-3 py-2 sm:max-w-sm"
        />
        <select value={category} onChange={(e) => setCategory(e.target.value)} className="rounded-lg border px-3 py-2">
          <option value="All">All categories</option>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
        <select value={sort} onChange={(e) => setSort(e.target.value)} className="rounded-lg border px-3 py-2">
          <option value="featured">Featured</option>
          <option value="price-asc">Price: low to high</option>
          <option value="price-desc">Price: high to low</option>
          <option value="rating">Top rated</option>
        </select>
        <span className="text-sm text-slate-500">{products.length} products</span>
      </div>

      {products.length === 0 ? (
        <p className="mt-10 rounded-xl border bg-white p-8 text-center text-slate-500">
          No products match your search. Try a different keyword or category.
        </p>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {products.map((p) => (
            <article key={p.id} className="overflow-hidden rounded-xl border bg-white shadow-sm transition hover:shadow-md">
              <Link href={`/product/${p.slug}`}>
                <Image src={p.image} alt={p.name} width={800} height={600} className="h-44 w-full object-cover" />
              </Link>
              <div className="p-4">
                <div className="flex items-start justify-between gap-2">
                  <span className="text-xs font-semibold uppercase tracking-wide text-brand-600">{p.category}</span>
                  {p.badge && <span className="rounded-full bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-800">{p.badge}</span>}
                </div>
                <Link href={`/product/${p.slug}`}>
                  <h2 className="mt-1 font-semibold leading-snug hover:text-brand-600">{p.name}</h2>
                </Link>
                <p className="mt-1 text-sm text-slate-500">
                  ★ {p.rating} ({p.reviews} reviews) · {p.stock > 0 ? `${p.stock} in stock` : "Out of stock"}
                </p>
                <div className="mt-2 flex items-baseline gap-2">
                  <span className="text-lg font-bold">{formatPKR(p.price)}</span>
                  {p.compareAt && <span className="text-sm text-slate-400 line-through">{formatPKR(p.compareAt)}</span>}
                </div>
                <button
                  onClick={() => handleAdd(p.id)}
                  disabled={p.stock <= 0}
                  className="mt-3 w-full rounded-lg bg-brand-600 py-2 text-sm font-semibold text-white hover:bg-brand-700 disabled:cursor-not-allowed disabled:bg-slate-300"
                >
                  {added === p.id ? "Added ✓" : "Add to cart"}
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
