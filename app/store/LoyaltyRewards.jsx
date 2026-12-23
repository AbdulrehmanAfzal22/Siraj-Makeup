'use client';
import {useEffect,useState} from 'react';
import {supabase} from '../backend';
import {useOmanText} from '../OmanCommerce';
import {omr} from '../delivery';

export function useLoyalty(uid){
 const [result,setResult]=useState({balance:null,activity:[],error:false});
 useEffect(()=>{let active=true;if(!uid)return;const refresh=async()=>{const [w,a]=await Promise.all([supabase.from('siraj_loyalty_wallets').select('balance').eq('user_id',uid).maybeSingle(),supabase.from('siraj_loyalty_activity').select('id,order_id,coins,kind,created_at').eq('user_id',uid).order('created_at',{ascending:false}).limit(50)]);if(active)setResult({balance:w.error?null:Math.max(0,w.data?.balance||0),activity:a.data||[],error:!!(w.error||a.error)})};refresh();window.addEventListener('focus',refresh);return()=>{active=false;window.removeEventListener('focus',refresh)}},[uid]);
 return result;
}
export default function LoyaltyRewards({loyalty}){
 const tr=useOmanText(),{balance,activity,error}=loyalty;
 const kinds={earned:tr('Purchase reward','مكافأة الشراء','പർച്ചേസ് റിവാർഡ്'),redeemed:tr('Discount redeemed','تم استخدام الخصم','കിഴിവ് ഉപയോഗിച്ചു'),restored:tr('Coins returned','تمت إعادة العملات','കോയിനുകൾ തിരികെ ലഭിച്ചു'),reversed:tr('Reward reversed','تم إلغاء المكافأة','റിവാർഡ് പിൻവലിച്ചു')};
 return <div className="loyalty-account">
 <section className="loyalty-balance"><div className="loyalty-coin" aria-hidden="true">✦</div><div><p>{tr('Your bonus coin balance','رصيد عملات المكافآت','നിങ്ങളുടെ ബോണസ് കോയിൻ ബാലൻസ്')}</p><strong>{balance==null?'—':balance.toLocaleString()}</strong><span>{tr('bonus coins','عملة مكافآت','ബോണസ് കോയിനുകൾ')}</span>{balance!=null&&<p>{omr(Math.floor(balance/100))} · {tr('available discount value','قيمة الخصم المتاحة','ലഭ്യമായ കിഴിവ്')}</p>}</div><a className="loyalty-shop" href="/shop/">{tr('Shop & earn','تسوق واكسب','ഷോപ്പ് ചെയ്ത് നേടുക')}</a></section>
 {error&&<p role="alert">{tr('Rewards could not be loaded. Refresh to try again.','تعذر تحميل المكافآت. حدّث الصفحة.','റിവാർഡുകൾ ലോഡ് ചെയ്യാനായില്ല. വീണ്ടും ശ്രമിക്കുക.')}</p>}
 <section className="siraj-account-card loyalty-how"><h3>{tr('How rewards work','كيف تعمل المكافآت','റിവാർഡ് എങ്ങനെ പ്രവർത്തിക്കുന്നു')}</h3><div><strong>10</strong><p>{tr('coins for each purchased item after order completion','عملات لكل منتج بعد اكتمال الطلب','ഓർഡർ പൂർത്തിയായാൽ ഓരോ ഇനത്തിനും കോയിനുകൾ')}</p></div><div><strong>100</strong><p>{tr('coins = OMR 1 product discount at checkout','عملة = خصم ريال عماني على المنتجات عند الدفع','കോയിനുകൾ = OMR 1 ഉൽപ്പന്ന കിഴിവ്')}</p></div><p>{tr('Coins are reserved when redeemed and returned if your order is cancelled. Product prices must be confirmed to redeem coins.','تُحجز العملات عند الاستبدال وتُعاد عند إلغاء الطلب. يجب تأكيد أسعار المنتجات للاستبدال.','കോയിനുകൾ ഉപയോഗിക്കുമ്പോൾ മാറ്റിവയ്ക്കും; ഓർഡർ റദ്ദാക്കിയാൽ തിരികെ ലഭിക്കും. വിലകൾ സ്ഥിരീകരിച്ചിരിക്കണം.')}</p></section>
 <section className="siraj-account-card"><h3>{tr('Rewards activity','سجل المكافآت','റിവാർഡ് പ്രവർത്തനം')}</h3>{!activity.length?<p>{balance==null?tr('Loading…','جارٍ التحميل…','ലോഡ് ചെയ്യുന്നു…'):tr('Your rewards will appear here after your first completed purchase.','ستظهر مكافآتك هنا بعد أول شراء مكتمل.','ആദ്യ പർച്ചേസ് പൂർത്തിയായാൽ റിവാർഡുകൾ ഇവിടെ കാണാം.')}</p>:<ul className="loyalty-activity">{activity.map(a=><li key={a.id}><div><strong>{kinds[a.kind]||a.kind}</strong><small>#{a.order_id.slice(0,8).toUpperCase()} · {new Date(a.created_at).toLocaleDateString()}</small></div><b className={a.coins>0?'credit':'debit'}>{a.coins>0?'+':''}{a.coins}</b></li>)}</ul>}</section>
 </div>
}
