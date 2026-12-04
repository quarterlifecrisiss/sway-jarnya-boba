-- Jalankan di Supabase → SQL Editor → New query → Run
-- Sebelum itu aktifkan: Authentication → Sign In / Providers → Anonymous sign-ins → Enable
create extension if not exists pgcrypto;

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid default auth.uid(),
  nama text not null,
  tgl text not null,
  items jsonb not null default '[]'::jsonb,
  total integer not null default 0,
  done boolean not null default false,
  created_at timestamptz not null default now()
);

-- Untuk tabel lama: tambah kolom pemilik. Baris lama tetap NULL, jadi tidak terlihat siapa pun.
alter table public.orders add column if not exists user_id uuid default auth.uid();

alter table public.orders enable row level security;

drop policy if exists "orders read" on public.orders;
drop policy if exists "orders insert" on public.orders;
drop policy if exists "orders update" on public.orders;

create policy "orders read" on public.orders for select using (user_id = auth.uid());
create policy "orders insert" on public.orders for insert with check (user_id = auth.uid());
create policy "orders update" on public.orders for update using (user_id = auth.uid()) with check (user_id = auth.uid());

create index if not exists orders_user_created_idx on public.orders (user_id, created_at);
