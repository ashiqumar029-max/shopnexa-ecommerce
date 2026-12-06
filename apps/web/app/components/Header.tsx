"use client";

import Link from "next/link";
import { useStore } from "../lib/store";

export default function Header() {
  const { cart, user, logout } = useStore();
  const count = cart.reduce((s, i) => s + i.qty, 0);

  return (
    <header className="sticky top-0 z-10 border-b bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3">
        <Link href="/" className="text-xl font-extrabold tracking-tight text-slate-900">
          Shop<span className="text-brand-600">Nexa</span>
        </Link>
        <nav className="hidden items-center gap-4 text-sm text-slate-600 md:flex">
          <Link href="/" className="hover:text-slate-900">Store</Link>
          <Link href="/cart" className="hover:text-slate-900">Cart</Link>
          <Link href="/admin" className="hover:text-slate-900">Admin</Link>
        </nav>
        <div className="ml-auto flex items-center gap-3">
          {user ? (
            <>
              <span className="hidden text-sm text-slate-600 sm:inline">
                {user.name} ({user.role})
              </span>
              <button onClick={logout} className="rounded-lg border px-3 py-1.5 text-sm hover:bg-slate-50">
                Sign out
              </button>
            </>
          ) : (
            <Link href="/login" className="rounded-lg border px-3 py-1.5 text-sm hover:bg-slate-50">
              Sign in
            </Link>
          )}
          <Link href="/cart" className="rounded-lg bg-brand-600 px-3 py-1.5 text-sm font-semibold text-white hover:bg-brand-700">
            Cart ({count})
          </Link>
        </div>
      </div>
    </header>
  );
}
