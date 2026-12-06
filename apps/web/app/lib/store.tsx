"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import {
  addToCart as addToCartFn,
  buildOrder,
  cartTotals,
  PRODUCTS,
  setQty as setQtyFn,
  type CartItem,
  type Customer,
  type DemoUser,
  type Order,
  type PaymentMethod,
} from "@shopnexa/api";

interface Store {
  cart: CartItem[];
  orders: Order[];
  user: DemoUser | null;
  coupon: string;
  add: (productId: string, qty?: number) => void;
  setQty: (productId: string, qty: number) => void;
  remove: (productId: string) => void;
  applyCoupon: (code: string) => void;
  clearCart: () => void;
  placeOrder: (customer: Customer, paymentMethod: PaymentMethod) => Order;
  login: (user: DemoUser) => void;
  logout: () => void;
  totals: ReturnType<typeof cartTotals>;
}

const StoreContext = createContext<Store | null>(null);

function load<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function save(key: string, value: unknown) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // storage full or unavailable — cart still works in memory for this session
  }
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [user, setUser] = useState<DemoUser | null>(null);
  const [coupon, setCoupon] = useState("");
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setCart(load<CartItem[]>("shopnexa-cart", []));
    setOrders(load<Order[]>("shopnexa-orders", []));
    setUser(load<DemoUser | null>("shopnexa-user", null));
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) save("shopnexa-cart", cart);
  }, [cart, hydrated]);
  useEffect(() => {
    if (hydrated) save("shopnexa-orders", orders);
  }, [orders, hydrated]);
  useEffect(() => {
    if (hydrated) save("shopnexa-user", user);
  }, [user, hydrated]);

  const totals = useMemo(() => cartTotals(cart, PRODUCTS, coupon), [cart, coupon]);

  const value: Store = {
    cart,
    orders,
    user,
    coupon,
    add: (productId, qty = 1) => setCart((c) => addToCartFn(c, productId, qty)),
    setQty: (productId, qty) => setCart((c) => setQtyFn(c, productId, qty)),
    remove: (productId) => setCart((c) => c.filter((i) => i.productId !== productId)),
    applyCoupon: (code) => setCoupon(code.trim().toUpperCase()),
    clearCart: () => setCart([]),
    placeOrder: (customer, paymentMethod) => {
      const lines = cart.map((item) => {
        const p = PRODUCTS.find((x) => x.id === item.productId)!;
        return { productId: p.id, name: p.name, price: p.price, qty: item.qty };
      });
      const order = buildOrder({
        items: cart,
        lines,
        customer,
        paymentMethod,
        subtotal: totals.subtotal,
        discount: totals.discount,
        delivery: totals.delivery,
        total: totals.total,
        couponCode: totals.couponValid ? coupon : undefined,
      });
      setOrders((o) => [order, ...o]);
      setCart([]);
      setCoupon("");
      return order;
    },
    login: (u) => setUser(u),
    logout: () => setUser(null),
    totals,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): Store {
  const store = useContext(StoreContext);
  if (!store) throw new Error("useStore must be used inside StoreProvider");
  return store;
}
