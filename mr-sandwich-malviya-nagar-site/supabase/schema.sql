-- Supabase PostgreSQL Schema for Mr. Sandwich – Malviya Nagar, Jaipur
-- Optional cloud persistence: configure URL & Anon Key inside /admin.html

create extension if not exists "pgcrypto";

-- 1. Café Settings & Promo Banner
create table if not exists public.cafe_settings (
  id text primary key default 'default',
  brand_name text not null default 'Mr. Sandwich',
  branch_name text not null default 'Malviya Nagar, Jaipur',
  address text not null,
  phone text not null,
  whatsapp_number text not null,
  email text not null,
  opening_hours_text text not null default '11:00 AM – 11:00 PM',
  open_hour_24 integer not null default 11,
  close_hour_24 integer not null default 23,
  promo_enabled boolean not null default true,
  promo_text text,
  unavailable_dates jsonb not null default '[]'::jsonb,
  disabled_slots jsonb not null default '[]'::jsonb,
  updated_at timestamptz not null default now()
);

-- 2. Menu Items
create table if not exists public.menu_items (
  id text primary key,
  name text not null,
  category text not null,
  sub_section text,
  description text,
  price integer not null,
  secondary_price integer,
  price_label text,
  image text,
  dietary text not null default 'Veg',
  available boolean not null default true,
  bestseller boolean not null default false,
  featured boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 3. Table Reservations
create table if not exists public.reservations (
  id uuid primary key default gen_random_uuid(),
  booking_ref text not null unique,
  customer_name text not null,
  mobile_number text not null,
  email text,
  booking_date date not null,
  preferred_time text not null,
  guests integer not null check (guests >= 1 and guests <= 30),
  special_requests text,
  status text not null default 'pending' check (status in ('pending', 'confirmed', 'cancelled')),
  created_at timestamptz not null default now()
);

-- 4. Contact Enquiries
create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  phone text not null,
  email text,
  subject text,
  message text not null,
  status text not null default 'new',
  created_at timestamptz not null default now()
);

-- Row Level Security Policies (Public read for menu/settings, public insert for bookings/enquiries)
alter table public.cafe_settings enable row level security;
alter table public.menu_items enable row level security;
alter table public.reservations enable row level security;
alter table public.enquiries enable row level security;

create policy "Public read cafe_settings" on public.cafe_settings for select using (true);
create policy "Public read menu_items" on public.menu_items for select using (true);
create policy "Public insert reservations" on public.reservations for insert with check (true);
create policy "Public insert enquiries" on public.enquiries for insert with check (true);
