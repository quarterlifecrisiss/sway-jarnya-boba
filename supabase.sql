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

create policy "orders read" on public.orders for select using (true);
create policy "orders insert" on public.orders for insert with check (true);
create policy "orders update" on public.orders for update using (true) with check (true);

create index if not exists orders_created_at_idx on public.orders (created_at);
