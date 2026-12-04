-- Jalankan di Supabase → SQL Editor → New query → Run
create extension if not exists pgcrypto;

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  nama text not null,
  tgl text not null,
  items jsonb not null default '[]'::jsonb,
  total integer not null default 0,
  done boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.orders enable row level security;

drop policy if exists "orders read" on public.orders;
drop policy if exists "orders insert" on public.orders;
drop policy if exists "orders update" on public.orders;

-- User tanpa login boleh mengirim pesanan, tapi tidak ada yang bisa membacanya kembali.
-- shortcut: insert terbuka; tambahkan captcha/rate limit kalau mulai ada spam.
create policy "orders insert" on public.orders for insert with check (true);

-- Sengaja tanpa policy select/update:
-- hanya pemilik database (Dashboard → Table Editor / service role) yang bisa melihat semua pesanan.

create index if not exists orders_created_at_idx on public.orders (created_at);
