'use client';
import {useEffect,useId,useRef,useState} from 'react';
import {useData} from './DataProvider';
import {useI18n} from './i18n';
function useOmanText(){const {locale}=useI18n();return (en,ar,ml)=>locale==='ar'?ar:locale==='ml'?ml:en}

export function LoyaltyPrompt({open,onClose,checkout=false,coins,continueHref}){
 const tr=useOmanText(),ref=useRef(null),titleId=useId();
 useEffect(()=>{const d=ref.current;if(open&&!d.open)d.showModal();else if(!open&&d.open)d.close()},[open]);
 return <dialog ref={ref} className="loyalty-popup" aria-labelledby={titleId} onCancel={e=>{e.preventDefault();onClose()}} onClick={e=>{if(e.target===ref.current)onClose()}}>
 <div className="loyalty-popup-inner"><button className="loyalty-popup-close" aria-label={tr('Close','إغلاق','അടയ്ക്കുക')} onClick={onClose}>×</button>
 <div className="loyalty-popup-art" aria-hidden="true"><span className="reward-spark one">✦</span><span className="reward-spark two">✧</span><span className="reward-spark three">✦</span><div className="reward-token"><span>✦</span><small>SIRAJ</small></div></div>
 <h2 id={titleId}>{checkout?tr('Don’t miss your bonus coins!','لا تفوّت عملات المكافآت!','ബോണസ് കോയിനുകൾ നഷ്ടപ്പെടുത്തരുത്!'):tr('Beauty comes with rewards','الجمال يأتي مع المكافآت','സൗന്ദര്യത്തോടൊപ്പം റിവാർഡുകളും')}</h2>
 <p>{checkout?(coins!=null?tr('Sign in to earn '+coins+' coins when this order is confirmed. Guest orders do not earn coins.','سجّل الدخول لتحصل على '+coins+' عملة عند تأكيد هذا الطلب. طلبات الضيوف لا تكسب العملات.','ഈ ഓർഡർ സ്ഥിരീകരിച്ചാൽ '+coins+' കോയിനുകൾ നേടാൻ സൈൻ ഇൻ ചെയ്യുക. ഗസ്റ്റ് ഓർഡറുകൾക്ക് കോയിനുകൾ ഇല്ല.'):tr('Sign in and order through your account to earn coins. Guest orders do not earn coins.','سجّل الدخول واطلب من حسابك لتكسب العملات. طلبات الضيوف لا تكسب العملات.','കോയിനുകൾക്ക് അക്കൗണ്ടിലൂടെ ഓർഡർ ചെയ്യുക. ഗസ്റ്റ് ഓർഡറുകൾക്ക് കോയിനുകൾ ഇല്ല.')):tr('Sign in or create an account to earn 10 coins per purchased item. Every 100 coins unlock OMR 1 off a future order.','سجّل الدخول أو أنشئ حساباً لتكسب 10 عملات لكل منتج. كل 100 عملة تمنح خصم ريال عماني على طلب قادم.','സൈൻ ഇൻ ചെയ്യുക അല്ലെങ്കിൽ അക്കൗണ്ട് സൃഷ്ടിക്കുക. ഓരോ ഉൽപ്പന്നത്തിനും 10 കോയിനുകൾ. 100 കോയിനുകൾ = OMR 1 കിഴിവ്.')}</p>
 <a className="button button-primary loyalty-popup-primary" href={checkout&&!continueHref?'/store/#/login?next=checkout':'/store/#/login'} onClick={onClose}>{tr('Sign in / Create account','تسجيل الدخول / إنشاء حساب','സൈൻ ഇൻ / അക്കൗണ്ട് സൃഷ്ടിക്കുക')}</a>
 {continueHref?<a className="loyalty-popup-secondary" href={continueHref} target="_blank" rel="noopener noreferrer" onClick={onClose}>{tr('Continue on WhatsApp without coins','متابعة واتساب بدون عملات','കോയിനുകൾ ഇല്ലാതെ വാട്ട്‌സ്ആപ്പിൽ തുടരുക')}</a>:<button className="loyalty-popup-secondary" onClick={onClose}>{checkout?tr('Continue as guest · no coins','متابعة كضيف دون عملات','ഗസ്റ്റായി തുടരുക · കോയിനുകൾ ഇല്ല'):tr('Maybe later','ربما لاحقاً','പിന്നീട്')}</button>}
 </div></dialog>
}
export default function WelcomeLoyalty(){
 const {session,authReady}=useData(),[open,setOpen]=useState(false);
 useEffect(()=>{if(!authReady||session){setOpen(false);return}const eligible=()=>!location.pathname.startsWith('/admin')&&!/\/(login|account|checkout|track-order)/.test(location.hash);let seen=false;try{seen=sessionStorage.getItem('siraj-reward-welcome')==='yes'}catch{}if(seen||!eligible())return;const timer=setTimeout(()=>{if(eligible()&&!document.querySelector('dialog[open]')){try{sessionStorage.setItem('siraj-reward-welcome','yes')}catch{}setOpen(true)}},1800);return()=>clearTimeout(timer)},[authReady,session]);
 return <LoyaltyPrompt open={open} onClose={()=>setOpen(false)}/>
}
