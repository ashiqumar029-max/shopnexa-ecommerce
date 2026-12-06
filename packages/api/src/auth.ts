export type Role = "customer" | "admin";

export interface DemoUser {
  email: string;
  password: string;
  name: string;
  role: Role;
}

/**
 * Demo accounts for local development only.
 * Real auth is Supabase Auth (see packages/db/schema.sql) — when
 * NEXT_PUBLIC_SUPABASE_URL / ANON_KEY are set, the app uses Supabase
 * and these demo accounts are ignored.
 */
export const DEMO_USERS: DemoUser[] = [
  { email: "admin@shopnexa.demo", password: "admin123", name: "ShopNexa Admin", role: "admin" },
  { email: "customer@shopnexa.demo", password: "customer123", name: "Demo Customer", role: "customer" },
];

export function demoLogin(email: string, password: string): DemoUser | null {
  const user = DEMO_USERS.find((u) => u.email.toLowerCase() === email.trim().toLowerCase() && u.password === password);
  return user || null;
}

export function isSupabaseConfigured(): boolean {
  return Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);
}
