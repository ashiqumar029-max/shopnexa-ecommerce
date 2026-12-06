"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { demoLogin } from "@shopnexa/api";
import { useStore } from "../lib/store";

export default function LoginPage() {
  const { login } = useStore();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const user = demoLogin(email, password);
    if (!user) {
      setError("Wrong email or password. Try a demo account below.");
      return;
    }
    login(user);
    router.push(user.role === "admin" ? "/admin" : "/");
  }

  return (
    <div className="mx-auto max-w-md">
      <div className="rounded-xl border bg-white p-6">
        <h1 className="text-2xl font-bold">Sign in</h1>
        <p className="mt-1 text-sm text-slate-500">Demo mode — use one of the demo accounts. Real auth is Supabase Auth (see README).</p>
        <form onSubmit={submit} className="mt-4 space-y-3">
          <input className="w-full rounded-lg border px-3 py-2" placeholder="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
          <input className="w-full rounded-lg border px-3 py-2" placeholder="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
          {error && <p className="rounded-lg bg-red-50 p-2 text-sm text-red-700">{error}</p>}
          <button className="w-full rounded-lg bg-brand-600 py-2.5 font-semibold text-white hover:bg-brand-700">Sign in</button>
        </form>
        <div className="mt-4 rounded-lg bg-slate-50 p-3 text-sm">
          <p className="font-semibold">Demo accounts</p>
          <p>Admin: admin@shopnexa.demo / admin123</p>
          <p>Customer: customer@shopnexa.demo / customer123</p>
        </div>
      </div>
    </div>
  );
}
