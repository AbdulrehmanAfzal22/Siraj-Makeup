export const OMAN_CENTER={lat:21.5,lng:57};
export function validPin(p){return !!p&&typeof p.lat==='number'&&typeof p.lng==='number'&&Number.isFinite(p.lat)&&Number.isFinite(p.lng)&&p.lat>=16.5&&p.lat<=27&&p.lng>=51&&p.lng<=61}
export function getStorePin(settings){const {store_lat,store_lng}=settings||{};return store_lat!=null&&store_lng!=null&&validPin({lat:Number(store_lat),lng:Number(store_lng)})?{lat:Number(store_lat),lng:Number(store_lng)}:null}
export function deliveryQuote(settings,pin){
 const store=getStorePin(settings);
 if(!store||!validPin(pin))return {distance:null,fee:null};
 const rad=n=>n*Math.PI/180;
 const a=Math.sin(rad(pin.lat-store.lat)/2)**2+Math.cos(rad(store.lat))*Math.cos(rad(pin.lat))*Math.sin(rad(pin.lng-store.lng)/2)**2;
 const distance=Math.round(6371.0088*2*Math.asin(Math.sqrt(Math.min(1,Math.max(0,a))))*1000)/1000;
 const tier=(settings.delivery_rates||[]).find(t=>distance<=Number(t.max_km));
 const fee=tier?Number(tier.fee_omr):settings.delivery_overflow_fee!=null?Number(settings.delivery_overflow_fee):null;
 return {distance,fee};
}
export const omr=n=>n==null?'':`OMR ${Number(n).toFixed(3)}`;
