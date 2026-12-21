-- Applied to the live Siraj Makeup project.
create table if not exists public.customer_addresses (
 id uuid primary key default gen_random_uuid(), user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
 label text not null default 'Home' check(length(label)<=40), full_name text not null check(length(full_name) between 1 and 150), line1 text not null check(length(line1) between 1 and 300),
 city text not null check(length(city) between 1 and 150), postal_code text not null default '' check(length(postal_code)<=20),
 country text not null check(length(country) between 1 and 100), phone text not null default '' check(length(phone)<=30), created_at timestamptz not null default now()
);
create table if not exists public.customer_wishlist (
 user_id uuid not null default auth.uid() references auth.users(id) on delete cascade, product_id text not null references public.products(id) on delete cascade, created_at timestamptz not null default now(), primary key(user_id,product_id)
);
alter table public.customer_addresses enable row level security;
alter table public.customer_wishlist enable row level security;
grant select,insert,update,delete on public.customer_addresses to authenticated;
grant select,insert,delete on public.customer_wishlist to authenticated;
create policy customer_addresses_own on public.customer_addresses for all to authenticated using ((select auth.uid())=user_id) with check ((select auth.uid())=user_id);
create policy customer_wishlist_own on public.customer_wishlist for all to authenticated using ((select auth.uid())=user_id) with check ((select auth.uid())=user_id);
create index if not exists customer_addresses_user on public.customer_addresses(user_id);
