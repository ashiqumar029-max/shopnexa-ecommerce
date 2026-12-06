import type { Product } from "./products";

export interface CartItem {
  productId: string;
  qty: number;
}

export interface Coupon {
  code: string;
  label: string;
  percent: number;
  minSubtotal: number;
  freeShipping?: boolean;
}

export const COUPONS: Coupon[] = [
  { code: "WELCOME10", label: "10% off your first order", percent: 10, minSubtotal: 0 },
  { code: "SAVE20", label: "20% off orders over Rs 10,000", percent: 20, minSubtotal: 10000 },
  { code: "FREESHIP", label: "Free delivery, no minimum", percent: 0, minSubtotal: 0, freeShipping: true },
];

export const FREE_DELIVERY_THRESHOLD = 5000;
export const DELIVERY_FEE = 250;

export function findCoupon(code: string): Coupon | undefined {
  return COUPONS.find((c) => c.code === code.trim().toUpperCase());
}

export function cartSubtotal(items: CartItem[], products: Product[]): number {
  return items.reduce((sum, item) => {
    const product = products.find((p) => p.id === item.productId);
    return sum + (product ? product.price * item.qty : 0);
  }, 0);
}

export function cartTotals(items: CartItem[], products: Product[], couponCode: string) {
  const subtotal = cartSubtotal(items, products);
  const coupon = couponCode ? findCoupon(couponCode) : undefined;
  const couponValid = !!coupon && subtotal >= coupon.minSubtotal;
  const discount = couponValid ? Math.round((subtotal * coupon.percent) / 100) : 0;
  const afterDiscount = subtotal - discount;
  const delivery = afterDiscount === 0 ? 0 : afterDiscount >= FREE_DELIVERY_THRESHOLD || (couponValid && coupon.freeShipping) ? 0 : DELIVERY_FEE;
  return { subtotal, discount, delivery, total: afterDiscount + delivery, couponValid, coupon };
}

export function addToCart(items: CartItem[], productId: string, qty = 1): CartItem[] {
  const existing = items.find((i) => i.productId === productId);
  if (existing) {
    return items.map((i) => (i.productId === productId ? { ...i, qty: i.qty + qty } : i));
  }
  return [...items, { productId, qty }];
}

export function setQty(items: CartItem[], productId: string, qty: number): CartItem[] {
  if (qty <= 0) return items.filter((i) => i.productId !== productId);
  return items.map((i) => (i.productId === productId ? { ...i, qty } : i));
}
