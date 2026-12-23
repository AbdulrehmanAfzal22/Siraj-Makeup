'use client';
import {useOmanText} from './OmanCommerce';
export function normalizePhone(v){return String(v||'').trim().replace(/[٠-٩]/g,c=>String(c.charCodeAt(0)-1632)).replace(/[۰-۹]/g,c=>String(c.charCodeAt(0)-1776)).replace(/[\s().-]/g,'').replace(/^00/,'+')}
export function validPhone(v){return /^\+[1-9][0-9]{6,14}$/.test(normalizePhone(v))}
export function whatsappHref(v){return validPhone(v)?'https://wa.me/'+normalizePhone(v).slice(1):null}
export default function PhoneInput({value,onChange,required=true}){
 const tr=useOmanText();
 return <><input required={required} type="tel" inputMode="tel" autoComplete="tel" dir="ltr" maxLength={25} placeholder="+968 9123 4567" value={value} onChange={e=>onChange(normalizePhone(e.target.value))} onBlur={()=>onChange(normalizePhone(value))} pattern="[+][1-9][0-9]{6,14}" title={tr('Include country code, e.g. +968','أدخل رمز الدولة مثل +968','രാജ്യ കോഡ് ഉൾപ്പെടുത്തുക, ഉദാ. +968')}/><small className="phone-hint">{tr('Include your country code, e.g. +968 Oman, +91 India, +92 Pakistan.','أدخل رمز الدولة، مثال +968 عمان، +91 الهند، +92 باكستان.','രാജ്യ കോഡ് ചേർക്കുക: +968 ഒമാൻ, +91 ഇന്ത്യ, +92 പാകിസ്ഥാൻ.')}</small></>
}
