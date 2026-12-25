-- Award coins when the admin confirms an order. Already applied to the live project
-- (migration siraj_loyalty_award_on_confirmation). Run after loyalty-address.sql.
create or replace function private.siraj_record_rewards() returns trigger language plpgsql security definer set search_path='' as $$
declare earn_delta integer:=0; redeem_delta integer:=0; available integer;
 confirmed_states constant text[]:=array['confirmed','processing','shipped','completed'];
begin
 if tg_op='INSERT' then
   if new.status<>'cancelled' then redeem_delta:=-new.loyalty_redeemed;end if;
   if new.status=any(confirmed_states) then earn_delta:=new.loyalty_earned;end if;
 else
   if old.status=new.status then return new;end if;
   if old.status=any(confirmed_states) then earn_delta:=-old.loyalty_earned;end if;
   if new.status=any(confirmed_states) then earn_delta:=earn_delta+new.loyalty_earned;end if;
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
