-- ShopNexa — Supabase (Postgres) schema
-- Run in the Supabase SQL editor. Safe to re-run: tables use IF NOT EXISTS.
-- Local demo mode does not need this; it uses packages/db/seed.json instead.

create table if not exists products (
  id text primary key,
  name text not null,
  slug text unique not null,
  category text not null,
  price integer not null check (price >= 0),
  compare_at integer,
  rating numeric(2,1) default 0,
  reviews integer default 0,
  stock integer not null default 0,
  description text default '',
  image text default '',
  badge text,
  featured boolean default false,
  created_at timestamptz default now()
);

create table if not exists coupons (
  code text primary key,
  label text not null,
  percent integer not null default 0,
  min_subtotal integer not null default 0,
  free_shipping boolean default false
);

create table if not exists orders (
  id text primary key,
  customer_name text not null,
  customer_email text not null,
  customer_phone text default '',
  customer_address text default '',
  customer_city text default '',
  payment_method text not null check (payment_method in ('stripe', 'cod')),
  subtotal integer not null,
  discount integer not null default 0,
  delivery integer not null default 0,
  total integer not null,
  coupon_code text,
  status text not null default 'Processing' check (status in ('Processing', 'Shipped', 'Delivered', 'Cancelled')),
  created_at timestamptz default now()
);

create table if not exists order_lines (
  id bigint generated always as identity primary key,
  order_id text references orders(id) on delete cascade,
  product_id text references products(id),
  name text not null,
  price integer not null,
  qty integer not null check (qty > 0)
);

-- Row Level Security: public read for products/coupons, orders written by the
-- app's service role / authenticated users only. Enable and tighten per your
-- Supabase project policies before going live.
alter table products enable row level security;
alter table coupons enable row level security;
alter table orders enable row level security;
alter table order_lines enable row level security;

create policy "products are public" on products for select using (true);
create policy "coupons are public" on coupons for select using (true);
