import { PRODUCTS } from "./products";
import type { Order } from "./orders";

/** Demo sales history used for the admin charts when no live orders exist yet. */
export const DEMO_SALES_7_DAYS = [
  { day: "Mon", sales: 18400 },
  { day: "Tue", sales: 24100 },
  { day: "Wed", sales: 15900 },
  { day: "Thu", sales: 31200 },
  { day: "Fri", sales: 27800 },
  { day: "Sat", sales: 42600 },
  { day: "Sun", sales: 35100 },
];

export function adminStats(orders: Order[]) {
  const revenue = orders.reduce((s, o) => s + o.total, 0);
  const units = orders.reduce((s, o) => s + o.lines.reduce((a, l) => a + l.qty, 0), 0);
  const lowStock = PRODUCTS.filter((p) => p.stock <= 10);
  return {
    revenue,
    orders: orders.length,
    units,
    avgOrder: orders.length ? Math.round(revenue / orders.length) : 0,
    lowStock,
    topProducts: [...PRODUCTS].sort((a, b) => b.reviews - a.reviews).slice(0, 5),
  };
}
