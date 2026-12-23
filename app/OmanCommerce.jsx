'use client';
import {useState} from 'react';
import {LoyaltyPrompt} from './LoyaltyPrompt';
import {useData,displayPrice} from './DataProvider';
import {useI18n} from './i18n';
import {getStorePin,omr} from './delivery';
export const governorates=[
 ['Muscat','مسقط','മസ്‌കറ്റ്'],['Dhofar','ظفار','ദോഫാർ'],['Musandam','مسندم','മുസന്ദം'],['Al Buraimi','البريمي','അൽ ബുറൈമി'],['Al Dakhiliyah','الداخلية','അൽ ദാഖിലിയ'],['North Al Batinah','شمال الباطنة','നോർത്ത് അൽ ബാതിന'],['South Al Batinah','جنوب الباطنة','സൗത്ത് അൽ ബാതിന'],['North Ash Sharqiyah','شمال الشرقية','നോർത്ത് അശ് ഷർഖിയ'],['South Ash Sharqiyah','جنوب الشرقية','സൗത്ത് അശ് ഷർഖിയ'],['Al Dhahirah','الظاهرة','അൽ ദാഹിറ'],['Al Wusta','الوسطى','അൽ വുസ്താ']
];
export function useOmanText(){const {locale}=useI18n();return (en,ar,ml)=>locale==='ar'?ar:locale==='ml'?ml:en;}
export function WhatsAppOrder({product,quantity=1}){
 const {settings,session,authReady}=useData(),[prompt,setPrompt]=useState(false),{t,productName}=useI18n(),tr=useOmanText();
 const number=settings?.whatsapp;
 const msg=tr('Hello Siraj Makeup! I would like to order:','مرحباً سراج ميك أب! أرغب في طلب:','ഹലോ സിറാജ് മേക്കപ്പ്! എനിക്ക് ഓർഡർ ചെയ്യണം:')+'\n'+productName(product)+' × '+quantity+'\n'+displayPrice(product,t)+'\n'+(typeof window!=='undefined'?window.location.origin+'/store/#/product/'+encodeURIComponent(product.id):'');
 if(!number)return <a className="button whatsapp-order" href="/store/#/contact-support">{tr('Contact us to order','تواصل معنا للطلب','ഓർഡറിനായി ബന്ധപ്പെടുക')}</a>;
 const href='https://wa.me/'+number+'?text='+encodeURIComponent(msg);
 return <><a className="button whatsapp-order" target="_blank" rel="noopener noreferrer" href={href} onClick={e=>{if(!authReady||!session){e.preventDefault();setPrompt(true)}}}><span aria-hidden="true">☎</span> {tr('Order on WhatsApp','اطلب عبر واتساب','വാട്ട്‌സ്ആപ്പിൽ ഓർഡർ ചെയ്യുക')}</a><LoyaltyPrompt open={prompt} onClose={()=>setPrompt(false)} checkout continueHref={href}/></>;
}
export function DeliveryInformation({compact=false}){
 const tr=useOmanText(),{locale}=useI18n(),{settings}=useData();
 const info=settings?.['delivery_'+locale]||settings?.delivery_en;const configured=!!getStorePin(settings);
 return <section className={'oman-delivery '+(compact?'is-compact':'commerce-panel')}><h2>{tr('Delivery across Oman','التوصيل في سلطنة عمان','ഒമാനിലുടനീളം ഡെലിവറി')}</h2><p>{info||tr('Select your governorate and exact address. Your exact map pin determines the distance-based delivery fee when rates have been configured. Delivery timing is confirmed before payment.','اختر محافظتك وعنوانك بالتفصيل. يحدد موقعك على الخريطة رسوم التوصيل حسب المسافة عند تفعيل الأسعار. يتم تأكيد المدة قبل الدفع.','ഗവർണറേറ്റും കൃത്യമായ വിലാസവും തിരഞ്ഞെടുക്കുക. നിരക്കുകൾ സജ്ജമാക്കിയാൽ മാപ്പ് പിൻ അനുസരിച്ച് ഡെലിവറി നിരക്ക് കണക്കാക്കും.')}</p>{!compact&&configured&&settings.delivery_rates?.length>0&&<div className="delivery-rates-public"><h3>{tr('Delivery rates (straight-line distance)','رسوم التوصيل (المسافة الخطية)','ഡെലിവറി നിരക്കുകൾ (നേർരേഖാ ദൂരം)')}</h3>{settings.delivery_rates.map((tier,i)=><div key={i} className="oman-summary-line"><span>{i===0?'0':settings.delivery_rates[i-1].max_km} – {tier.max_km} km</span><strong>{omr(tier.fee_omr)}</strong></div>)}<div className="oman-summary-line"><span>{tr('Beyond last tier','أبعد من الشريحة الأخيرة','അവസാന നിരക്കിന് അപ്പുറം')}</span><strong>{settings.delivery_overflow_fee==null?tr('To confirm','سيتم التأكيد','സ്ഥിരീകരിക്കും'):omr(settings.delivery_overflow_fee)}</strong></div></div>}{!compact&&<ul className="oman-regions">{governorates.map(g=><li key={g[0]}>{tr(...g)}</li>)}</ul>}</section>
}
export function GoogleReviewsLink(){const {settings}=useData(),tr=useOmanText();if(!settings?.google_reviews_url)return null;return <a className="button button-outline" target="_blank" rel="noopener noreferrer" href={settings.google_reviews_url}>{tr('Google Reviews','تقييمات Google','Google അവലോകനങ്ങൾ')}</a>}
