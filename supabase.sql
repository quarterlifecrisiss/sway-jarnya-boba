-- Jalankan SELURUH file ini di Supabase → SQL Editor → New query → Run.
-- Kalau policy pernah diubah, jalankan ulang file ini sampai selesai.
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
grant insert on public.orders to anon, authenticated;
create policy "orders insert" on public.orders for insert with check (true);

-- Sengaja tanpa policy select/update:
-- hanya pemilik database (Dashboard → Table Editor / service role) yang bisa melihat semua pesanan.

create index if not exists orders_created_at_idx on public.orders (created_at);

-- Saran menu baru dari pengunjung.
create table if not exists public.suggestions (
  id uuid primary key default gen_random_uuid(),
  nama text not null default 'Anonim',
  saran text not null,
  created_at timestamptz not null default now()
);

alter table public.suggestions enable row level security;
drop policy if exists "suggestions insert" on public.suggestions;
grant insert on public.suggestions to anon, authenticated;
create policy "suggestions insert" on public.suggestions for insert with check (true);
-- Tanpa policy select: saran dibaca pemilik lewat Dashboard → Table Editor.
create index if not exists suggestions_created_at_idx on public.suggestions (created_at);

-- Harus muncul dua baris dengan with_check = true:
-- orders insert | INSERT | true
-- suggestions insert | INSERT | true
select tablename, policyname, cmd, with_check from pg_policies
where schemaname = 'public' and tablename in ('orders', 'suggestions');
