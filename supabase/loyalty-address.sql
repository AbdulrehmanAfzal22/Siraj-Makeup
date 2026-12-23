-- Structured delivery addresses and transactional loyalty rewards.
alter table public.orders add column if not exists country text not null default 'Oman',
 add column if not exists district text not null default '',
 add column if not exists area text not null default '',
 add column if not exists full_address text not null default '',
 add column if not exists loyalty_redeemed integer not null default 0 check(loyalty_redeemed>=0),
 add column if not exists loyalty_earned integer not null default 0 check(loyalty_earned>=0),
 add column if not exists loyalty_discount_omr numeric(12,3) not null default 0 check(loyalty_discount_omr>=0);
alter table public.customer_addresses add column if not exists governorate text not null default '',
 add column if not exists area text not null default '';
grant insert(country,district,area,full_address,loyalty_redeemed) on public.orders to authenticated;

create table public.siraj_loyalty_wallets(
 user_id uuid primary key references auth.users(id) on delete cascade,
 balance integer not null default 0
);
create table public.siraj_loyalty_activity(
 id bigint generated always as identity primary key,
 user_id uuid not null references auth.users(id) on delete cascade,
 order_id uuid not null references public.orders(id),
 coins integer not null check(coins<>0),
 kind text not null check(kind in ('earned','redeemed','restored','reversed')),
 created_at timestamptz not null default now()
);
create index siraj_loyalty_activity_user on public.siraj_loyalty_activity(user_id,created_at desc);
alter table public.siraj_loyalty_wallets enable row level security;
alter table public.siraj_loyalty_activity enable row level security;
revoke all on public.siraj_loyalty_wallets,public.siraj_loyalty_activity from anon,authenticated;
grant select on public.siraj_loyalty_wallets,public.siraj_loyalty_activity to authenticated;
create policy siraj_wallet_read on public.siraj_loyalty_wallets for select to authenticated using(user_id=(select auth.uid()) or (select private.is_admin()));
create policy siraj_loyalty_activity_read on public.siraj_loyalty_activity for select to authenticated using(user_id=(select auth.uid()) or (select private.is_admin()));

create function private.siraj_prepare_rewards() returns trigger language plpgsql security definer set search_path='' as $$
declare available integer; quantity integer;
begin
 if new.country <> 'Oman' then raise exception 'Delivery is currently available in Oman only.'; end if;
 if new.full_address<>'' and (length(trim(new.district))=0 or length(trim(new.area))=0 or length(trim(new.full_address))=0) then raise exception 'Complete the delivery address.';end if;
 select coalesce(sum((value->>'quantity')::integer),0) into quantity from jsonb_array_elements(new.items);
 new.loyalty_earned:=quantity*10;
 new.loyalty_discount_omr:=0;
 if new.loyalty_redeemed>0 then
   if new.loyalty_redeemed%100<>0 or new.subtotal_omr is null or new.loyalty_redeemed::numeric/100>new.subtotal_omr then raise exception 'Rewards require confirmed item prices and must not exceed the product subtotal.'; end if;
   insert into public.siraj_loyalty_wallets(user_id) values(new.user_id) on conflict do nothing;
   select balance into available from public.siraj_loyalty_wallets where user_id=new.user_id for update;
   if available<new.loyalty_redeemed then raise exception 'Not enough bonus coins.';end if;
   new.loyalty_discount_omr:=new.loyalty_redeemed::numeric/100;
   if new.total_omr is not null then new.total_omr:=new.total_omr-new.loyalty_discount_omr;end if;
 end if;
 return new;
end $$;
create trigger zzz_siraj_prepare_rewards before insert on public.orders for each row execute function private.siraj_prepare_rewards();

create function private.siraj_record_rewards() returns trigger language plpgsql security definer set search_path='' as $$
declare earn_delta integer:=0; redeem_delta integer:=0; available integer;
begin
 if tg_op='INSERT' then
   if new.status<>'cancelled' then redeem_delta:=-new.loyalty_redeemed;end if;
   if new.status='completed' then earn_delta:=new.loyalty_earned;end if;
 else
   if old.status=new.status then return new;end if;
   if old.status='completed' then earn_delta:=-old.loyalty_earned;end if;
   if new.status='completed' then earn_delta:=new.loyalty_earned;end if;
   if new.status='cancelled' then redeem_delta:=old.loyalty_redeemed;end if;
   if old.status='cancelled' then redeem_delta:=-new.loyalty_redeemed;end if;
 end if;
 if earn_delta=0 and redeem_delta=0 then return new;end if;
 insert into public.siraj_loyalty_wallets(user_id) values(new.user_id) on conflict do nothing;
 select balance into available from public.siraj_loyalty_wallets where user_id=new.user_id for update;
 if redeem_delta<0 and available<(-redeem_delta) then raise exception 'Not enough bonus coins to activate this order.';end if;
 update public.siraj_loyalty_wallets set balance=balance+earn_delta+redeem_delta where user_id=new.user_id;
 if earn_delta<>0 then insert into public.siraj_loyalty_activity(user_id,order_id,coins,kind) values(new.user_id,new.id,earn_delta,case when earn_delta>0 then 'earned' else 'reversed' end);end if;
 if redeem_delta<>0 then insert into public.siraj_loyalty_activity(user_id,order_id,coins,kind) values(new.user_id,new.id,redeem_delta,case when redeem_delta>0 then 'restored' else 'redeemed' end);end if;
 return new;
end $$;
create trigger siraj_record_rewards after insert or update of status on public.orders for each row execute function private.siraj_record_rewards();
revoke execute on function private.siraj_prepare_rewards(),private.siraj_record_rewards() from public,anon,authenticated;
