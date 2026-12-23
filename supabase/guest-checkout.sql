-- Guest order requests with no loyalty entitlement; no anonymous order reads.
alter table public.orders alter column user_id drop not null;
create or replace function private.validate_siraj_order() returns trigger language plpgsql set search_path='' as $$
declare line jsonb; p public.products%rowtype; quantity integer; total numeric:=0; all_priced boolean:=true; clean jsonb:='[]'::jsonb; ids text[]:='{}';
begin
 if auth.uid() is null then
   if new.user_id is not null or new.status<>'pending' or new.loyalty_redeemed<>0 then raise exception 'Invalid guest order.';end if;
 else
   if new.user_id is distinct from auth.uid() then raise exception 'Invalid customer account.';end if;
   if new.email is distinct from (auth.jwt()->>'email') then raise exception 'Use the email associated with your account.';end if;
 end if;
 if length(trim(new.customer_name)) not between 1 and 150 or length(trim(new.address)) not between 1 and 1000 or length(new.email)>254 or new.email !~ '^[^@[:space:]]+@[^@[:space:]]+\.[^@[:space:]]+$' then raise exception 'Complete delivery and contact details.';end if;
 if new.phone !~ '^\+[1-9][0-9]{6,14}$' then raise exception 'Enter a phone number with international country code, e.g. +968XXXXXXXX.';end if;
 if new.governorate is null or new.governorate not in ('Muscat','Dhofar','Musandam','Al Buraimi','Al Dakhiliyah','North Al Batinah','South Al Batinah','North Ash Sharqiyah','South Ash Sharqiyah','Al Dhahirah','Al Wusta') then raise exception 'Select a governorate in Oman.';end if;
 if jsonb_typeof(new.items)<>'array' or jsonb_array_length(new.items) not between 1 and 100 then raise exception 'Your cart is empty or invalid.';end if;
 for line in select value from jsonb_array_elements(new.items) loop
   if line->>'id' is null or line->>'id'=any(ids) or coalesce(line->>'quantity','') !~ '^[0-9]{1,2}$' then raise exception 'Invalid cart item.';end if;
   quantity:=(line->>'quantity')::integer; if quantity not between 1 and 99 then raise exception 'Invalid quantity.';end if;
   select * into p from public.products where id=line->>'id' and active=true;
   if not found then raise exception 'A product in your cart is no longer available.';end if;
   if p.stock is not null and p.stock<quantity then raise exception 'Insufficient stock for %',p.name;end if;
   ids:=array_append(ids,p.id);
   if p.price is null or p.currency is distinct from 'OMR' then all_priced:=false; else total:=total+p.price*quantity;end if;
   clean:=clean||jsonb_build_array(jsonb_build_object('id',p.id,'name',p.name,'quantity',quantity,'unit_price_omr',case when p.currency='OMR' then p.price else null end));
 end loop;
 new.items:=clean; new.subtotal_omr:=case when all_priced then total else null end;
 return new;
end $$;
-- Preserve server pricing and delivery triggers. Only guest orders skip rewards.
create or replace function private.siraj_prepare_rewards() returns trigger language plpgsql security definer set search_path='' as $$
declare available integer; quantity integer;
begin
 if new.country <> 'Oman' then raise exception 'Delivery is currently available in Oman only.'; end if;
 if length(trim(new.district))=0 or length(trim(new.area))=0 or length(trim(new.full_address))=0 then raise exception 'Complete the delivery address.';end if;
 new.loyalty_discount_omr:=0;
 if new.user_id is null then new.loyalty_earned:=0;new.loyalty_redeemed:=0;return new;end if;
 select coalesce(sum((value->>'quantity')::integer),0) into quantity from jsonb_array_elements(new.items);
 new.loyalty_earned:=quantity*10;
 if new.loyalty_redeemed>0 then
   if new.loyalty_redeemed%100<>0 or new.subtotal_omr is null or new.loyalty_redeemed::numeric/100>new.subtotal_omr then raise exception 'Rewards require confirmed item prices and must not exceed the product subtotal.';end if;
   insert into public.siraj_loyalty_wallets(user_id) values(new.user_id) on conflict do nothing;
   select balance into available from public.siraj_loyalty_wallets where user_id=new.user_id for update;
   if available<new.loyalty_redeemed then raise exception 'Not enough bonus coins.';end if;
   new.loyalty_discount_omr:=new.loyalty_redeemed::numeric/100;
   if new.total_omr is not null then new.total_omr:=new.total_omr-new.loyalty_discount_omr;end if;
 end if;
 return new;
end $$;
-- Narrow anonymous RPC: only creates one pending order and returns its own reference.
create function public.siraj_guest_order(payload jsonb) returns uuid language plpgsql security definer set search_path='' as $$
declare ref uuid; contact text:=payload->>'phone';
begin
 if auth.uid() is not null then raise exception 'Use your signed-in checkout.';end if;
 if jsonb_typeof(payload)<>'object' or octet_length(payload::text)>40000 or contact is null or contact !~ '^\+[1-9][0-9]{6,14}$' then raise exception 'Invalid contact details.';end if;
 perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(contact,0));
 if (select count(*) from public.orders where user_id is null and phone=contact and created_at>now()-interval '10 minutes')>=3 then raise exception 'Please wait before placing another guest order.';end if;
 insert into public.orders(user_id,customer_name,email,phone,address,governorate,country,district,area,full_address,delivery_lat,delivery_lng,items,loyalty_redeemed)
 values(null,trim(payload->>'customer_name'),lower(trim(payload->>'email')),contact,trim(payload->>'address'),payload->>'governorate','Oman',trim(payload->>'district'),trim(payload->>'area'),trim(payload->>'full_address'),(payload->>'delivery_lat')::double precision,(payload->>'delivery_lng')::double precision,payload->'items',0) returning id into ref;
 return ref;
end $$;
revoke all on function public.siraj_guest_order(jsonb) from public,authenticated;
grant execute on function public.siraj_guest_order(jsonb) to anon;
-- Admin-only details; private helper guards authorization independently.
create function private.siraj_customer_contacts() returns table(id uuid,email text,full_name text,phone text,created_at timestamptz) language sql stable security definer set search_path='' as $$
 select u.id,u.email::text,coalesce(u.raw_user_meta_data->>'full_name',''),coalesce(nullif(u.raw_user_meta_data->>'phone',''),u.phone,''),u.created_at from auth.users u where (select private.is_admin());
$$;
revoke all on function private.siraj_customer_contacts() from public,anon;
grant execute on function private.siraj_customer_contacts() to authenticated;
create function public.siraj_customer_contacts() returns table(id uuid,email text,full_name text,phone text,created_at timestamptz) language sql stable set search_path='' as $$select * from private.siraj_customer_contacts()$$;
revoke all on function public.siraj_customer_contacts() from public,anon;
grant execute on function public.siraj_customer_contacts() to authenticated;

-- Guest callers can only use the bounded RPC, not the table.
revoke all on public.orders from anon;
