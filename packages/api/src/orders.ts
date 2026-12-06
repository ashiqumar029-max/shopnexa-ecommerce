import type { CartItem } from "./cart";

export type PaymentMethod = "stripe" | "cod";
export type OrderStatus = "Processing" | "Shipped" | "Delivered" | "Cancelled";

export interface OrderLine {
  productId: string;
  name: string;
  price: number;
  qty: number;
}

export interface Customer {
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
}

export interface Order {
  id: string;
  lines: OrderLine[];
  customer: Customer;
  paymentMethod: PaymentMethod;
  subtotal: number;
  discount: number;
  delivery: number;
  total: number;
  couponCode?: string;
  status: OrderStatus;
  createdAt: string;
}

export function createOrderId(): string {
  return "SN-" + Date.now().toString(36).toUpperCase() + Math.floor(Math.random() * 90 + 10);
}

export function buildOrder(args: {
  items: CartItem[];
  lines: OrderLine[];
  customer: Customer;
  paymentMethod: PaymentMethod;
  subtotal: number;
  discount: number;
  delivery: number;
  total: number;
  couponCode?: string;
}): Order {
  return {
    id: createOrderId(),
    lines: args.lines,
    customer: args.customer,
    paymentMethod: args.paymentMethod,
    subtotal: args.subtotal,
    discount: args.discount,
    delivery: args.delivery,
    total: args.total,
    couponCode: args.couponCode || undefined,
    status: "Processing",
    createdAt: new Date().toISOString(),
  };
}

/** Printable invoice HTML for an order (opened in a new window from the confirmation page). */
export function invoiceHtml(order: Order): string {
  const rows = order.lines.map((l) => `<tr><td>${l.name}</td><td>${l.qty}</td><td>Rs ${l.price.toLocaleString("en-PK")}</td><td>Rs ${(l.price * l.qty).toLocaleString("en-PK")}</td></tr>`).join("");
  return `<!doctype html><html><head><title>Invoice ${order.id} — ShopNexa</title><style>body{font-family:Arial,sans-serif;max-width:640px;margin:40px auto;color:#111}table{width:100%;border-collapse:collapse;margin:16px 0}th,td{border:1px solid #ddd;padding:8px;text-align:left}th{background:#f3f4f6}</style></head><body><h1>ShopNexa — Invoice</h1><p><b>Order:</b> ${order.id}<br><b>Date:</b> ${new Date(order.createdAt).toLocaleString()}<br><b>Customer:</b> ${order.customer.name} — ${order.customer.email}<br><b>Payment:</b> ${order.paymentMethod === "cod" ? "Cash on Delivery" : "Card (Stripe demo)"}<br><b>Status:</b> ${order.status}</p><table><tr><th>Item</th><th>Qty</th><th>Price</th><th>Amount</th></tr>${rows}</table><p>Subtotal: Rs ${order.subtotal.toLocaleString("en-PK")}<br>Discount: − Rs ${order.discount.toLocaleString("en-PK")}<br>Delivery: Rs ${order.delivery.toLocaleString("en-PK")}<br><b>Total: Rs ${order.total.toLocaleString("en-PK")}</b></p><p>Thank you for shopping with ShopNexa!</p></body></html>`;
}

/** Order confirmation email body (sent via your email provider — Resend/SMTP — when wired; demo mode logs it). */
export function orderEmailText(order: Order): string {
  return [
    `Hi ${order.customer.name},`,
    ``,
    `Thank you for your order ${order.id} at ShopNexa.`,
    `Total: Rs ${order.total.toLocaleString("en-PK")} — ${order.paymentMethod === "cod" ? "Cash on Delivery" : "Card"}.`,
    `Status: ${order.status}. We will email you again when your order ships.`,
    ``,
    `ShopNexa`,
  ].join("\n");
}
