'use client';
import {useEffect,useRef,useState} from 'react';
import 'maplibre-gl/dist/maplibre-gl.css';
import {useOmanText} from './OmanCommerce';
import {getStorePin,validPin,OMAN_CENTER} from './delivery';
import {cleanHouse,rankAddressResults} from './addressSearch';
function mapURL(pin){return 'https://www.openstreetmap.org/?mlat='+pin.lat+'&mlon='+pin.lng+'#map=17/'+pin.lat+'/'+pin.lng}
export function PinLink({pin,children}){return validPin(pin)?<a target="_blank" rel="noopener noreferrer" href={mapURL(pin)}>{children}</a>:null}
export default function DeliveryMap({value,onChange,settings={},address='',city='',street='',building='',governorate='',storeMode=false,allowClear=true}){
 const tr=useOmanText(),store=storeMode?null:getStorePin(settings);
 const [msg,setMsg]=useState(''),[results,setResults]=useState([]),[loading,setLoading]=useState(false),[manual,setManual]=useState(''),[mapState,setMapState]=useState('loading'),[attempt,setAttempt]=useState(0),[viewZoom,setViewZoom]=useState(6),[nearAddress,setNearAddress]=useState(''),[reverseLoading,setReverseLoading]=useState(false),[creditsOpen,setCreditsOpen]=useState(false);
 const container=useRef(null),mapRef=useRef(null),libRef=useRef(null),markers=useRef([]),requestId=useRef(0),callbacks=useRef(null),readyRef=useRef(false);
 callbacks.current={value,store,tr,onChange};
 function choose(pin,nextZoom){
  if(!validPin(pin)){setMsg(tr('Please select a location within Oman.','يرجى اختيار موقع داخل عمان.','ഒമാനിനുള്ളിലെ സ്ഥലം തിരഞ്ഞെടുക്കുക.'));return}
  const selected={lat:Number(pin.lat.toFixed(6)),lng:Number(pin.lng.toFixed(6))};callbacks.current.onChange(selected);setMsg('');setResults([]);
  if(mapRef.current&&nextZoom)mapRef.current.jumpTo({center:[selected.lng,selected.lat],zoom:nextZoom});
 }
 const chooseRef=useRef(choose);chooseRef.current=choose;
 useEffect(()=>{if(mapState!=='ready')return;setCreditsOpen(true);const timer=setTimeout(()=>setCreditsOpen(false),5000);return()=>clearTimeout(timer)},[mapState,attempt]);
 useEffect(()=>{
  let disposed=false,instance,observer,timer;readyRef.current=false;setMapState('loading');
  const fail=()=>{if(!disposed&&!readyRef.current)setMapState('error')};
  timer=setTimeout(fail,20000);
  import('maplibre-gl').then(lib=>{
   if(disposed||!container.current)return;
   lib.setWorkerUrl('/maps/maplibre-gl-worker.mjs');lib.setWorkerCount(2);libRef.current=lib;
   const current=callbacks.current,initial=validPin(current.value)?current.value:current.store||OMAN_CENTER;
   instance=new lib.Map({container:container.current,style:'https://tiles.openfreemap.org/styles/liberty',center:[initial.lng,initial.lat],zoom:validPin(current.value)?15:current.store?11:6,minZoom:5,maxZoom:19,dragRotate:false,pitchWithRotate:false,cooperativeGestures:true,attributionControl:false,maxBounds:[[44,10],[66,33]]});
   mapRef.current=instance;
   instance.addControl(new lib.NavigationControl({showCompass:false}),'top-right');
   setViewZoom(instance.getZoom());instance.on('zoomend',()=>setViewZoom(instance.getZoom()));
   instance.on('click',e=>{if(!readyRef.current)return;if(instance.getZoom()<15){instance.easeTo({center:e.lngLat,zoom:16});return}chooseRef.current({lat:e.lngLat.lat,lng:e.lngLat.lng})});
   instance.on('idle',()=>{if(disposed)return;
    if(instance.isStyleLoaded()&&instance.areTilesLoaded()&&instance.queryRenderedFeatures().length>0){readyRef.current=true;clearTimeout(timer);setMapState('ready')}
   });
   instance.on('error',()=>{if(!readyRef.current)fail()});
   observer=new ResizeObserver(()=>instance.resize());observer.observe(container.current);
  }).catch(fail);
  return()=>{disposed=true;clearTimeout(timer);observer?.disconnect();markers.current.forEach(m=>m.remove());markers.current=[];instance?.remove();mapRef.current=null;readyRef.current=false};
 },[attempt]);
 useEffect(()=>{
  const map=mapRef.current,lib=libRef.current;if(!map||!lib||mapState!=='ready')return;
  markers.current.forEach(m=>m.remove());markers.current=[];
  if(validPin(store))markers.current.push(new lib.Marker({color:'#21553c'}).setLngLat([store.lng,store.lat]).addTo(map));
  if(validPin(value)){markers.current.push(new lib.Marker({color:'#a51f45'}).setLngLat([value.lng,value.lat]).addTo(map));map.jumpTo({center:[value.lng,value.lat],zoom:Math.max(14,map.getZoom())});}
 },[mapState,value?.lat,value?.lng,store?.lat,store?.lng]);
 function gps(){if(!navigator.geolocation){setMsg(tr('Location is not supported. Select the map manually.','الموقع غير مدعوم. اختر من الخريطة.','ലൊക്കേഷൻ ലഭ്യമല്ല. മാപ്പിൽ തിരഞ്ഞെടുക്കുക.'));return}setLoading(true);setMsg('');navigator.geolocation.getCurrentPosition(p=>{setLoading(false);choose({lat:p.coords.latitude,lng:p.coords.longitude},17)},()=>{setLoading(false);setMsg(tr('Location permission unavailable. Tap the map or enter coordinates.','تعذر الوصول للموقع. اختر الخريطة أو أدخل الإحداثيات.','ലൊക്കേഷൻ അനുമതി ലഭ്യമല്ല. മാപ്പ് അല്ലെങ്കിൽ കോർഡിനേറ്റുകൾ ഉപയോഗിക്കുക.'))},{enableHighAccuracy:true,timeout:15000,maximumAge:0})}
 useEffect(()=>{
  setNearAddress('');setReverseLoading(false);
  if(!validPin(value)||!settings.geocoding_public_key||storeMode)return;
  const controller=new AbortController();setReverseLoading(true);
  const q=new URLSearchParams({lat:String(value.lat),lon:String(value.lng),format:'json',apiKey:settings.geocoding_public_key});
  fetch('https://api.geoapify.com/v1/geocode/reverse?'+q,{signal:controller.signal}).then(r=>{if(!r.ok)throw Error('Unavailable');return r.json()}).then(data=>{
   if(controller.signal.aborted)return;const x=data.results?.[0];setNearAddress(x?.country_code==='om'?(x.formatted||''):'');
  }).catch(()=>{}).finally(()=>{if(!controller.signal.aborted)setReverseLoading(false)});
  return()=>controller.abort();
 },[value?.lat,value?.lng,settings.geocoding_public_key,storeMode]);
 useEffect(()=>{requestId.current++;setResults([]);setMsg('');setLoading(false)},[city,street,building,governorate,address]);
 const searchable=!!(city.trim()||street.trim()||address.trim());
 async function locate(){
  if(!settings.geocoding_public_key||!searchable)return;const id=++requestId.current;setLoading(true);setMsg('');setResults([]);onChange(null);
  try{
   const base={filter:'countrycode:om',limit:'8',format:'json',apiKey:settings.geocoding_public_key};
   const lookup=async fields=>{const q=new URLSearchParams({...base,...fields});const response=await fetch('https://api.geoapify.com/v1/geocode/search?'+q);if(!response.ok)throw Error('Geocoding unavailable');return (await response.json()).results||[]};
   let raw=city.trim()&&(street.trim()||building.trim())?await lookup({housenumber:cleanHouse(building),street:street.trim(),city:city.trim(),state:governorate,country:'Oman'}):await lookup({text:[city.trim(),street.trim(),address.trim(),governorate,'Oman'].filter(Boolean).join(', ')});
   let rows=rankAddressResults(raw,building).filter(validPin);
   if(requestId.current!==id)return;
   if(street.trim()&&!rows.some(x=>x.level==='building'||x.level==='street')){
    raw=await lookup({street:street.trim(),city:city.trim(),state:governorate,country:'Oman'});if(requestId.current!==id)return;rows=rankAddressResults(raw,building).filter(validPin).concat(rows).filter((x,i,a)=>a.findIndex(y=>y.label===x.label)===i).sort((a,b)=>b.score-a.score).slice(0,5);
   }
   setResults(rows);
   if(!rows.length)setMsg(tr('No matching address. Use GPS or select the pin manually.','لم نجد عنوانًا مطابقًا. استخدم GPS أو حدد الموقع يدويًا.','വിലാസം കണ്ടെത്തിയില്ല. GPS അല്ലെങ്കിൽ മാപ്പ് ഉപയോഗിക്കുക.'));
   else{const best=rows[0];mapRef.current?.jumpTo({center:[best.lng,best.lat],zoom:best.level==='building'?18:best.level==='street'?16:14});setMsg(best.level==='building'?tr('Possible building match. Confirm your entrance.','مبنى محتمل. أكد المدخل.','സാധ്യമായ കെട്ടിടം. പ്രവേശനം സ്ഥിരീകരിക്കുക.'):tr('Approximate matches — confirm your entrance.','نتائج تقريبية — أكد المدخل.','ഏകദേശ ഫലങ്ങൾ — പ്രവേശനം സ്ഥിരീകരിക്കുക.'))}
  }catch{if(requestId.current===id)setMsg(tr('Address lookup is unavailable. Use GPS or the map instead.','البحث عن العنوان غير متاح. استخدم GPS أو الخريطة.','വിലാസ തിരയൽ ലഭ്യമല്ല. GPS അല്ലെങ്കിൽ മാപ്പ് ഉപയോഗിക്കുക.'))}finally{if(requestId.current===id)setLoading(false)}
 }
 const levelText=level=>level==='building'?tr('Possible building match','مبنى محتمل','സാധ്യമായ കെട്ടിടം'):level==='street'?tr('Street match','مطابقة الشارع','തെരുവ് പൊരുത്തം'):tr('Approximate area','منطقة تقريبية','ഏകദേശ പ്രദേശം');
 return <div className="delivery-map-widget">
   <div className="delivery-map-tools"><button type="button" className="button button-outline" disabled={loading} onClick={gps}>{tr('Use my location','استخدم موقعي','എന്റെ സ്ഥലം ഉപയോഗിക്കുക')}</button>{settings.geocoding_public_key&&!storeMode&&<button type="button" className="button button-outline" disabled={loading||!searchable} onClick={locate}>{tr('Find address on map','البحث عن العنوان','വിലാസം മാപ്പിൽ കണ്ടെത്തുക')}</button>}{allowClear&&value&&<button type="button" className="button button-outline" onClick={()=>{onChange(null);setManual('');setMsg('')}}>{tr('Clear pin','مسح العلامة','പിൻ നീക്കം ചെയ്യുക')}</button>}</div>
   {results.length>0&&<div className="delivery-map-results"><strong>{tr('Address suggestions','اقتراحات العنوان','വിലാസ നിർദ്ദേശങ്ങൾ')}</strong>{results.map((p,i)=><button type="button" key={i} onClick={()=>{onChange(null);mapRef.current?.jumpTo({center:[p.lng,p.lat],zoom:p.level==='building'?18:16});setResults([]);setMsg(tr('Confirm your entrance on the map.','أكد المدخل على الخريطة.','മാപ്പിൽ പ്രവേശനം സ്ഥിരീകരിക്കുക.'))}}><span>{p.label}</span><small>{levelText(p.level)}</small></button>)}</div>}
   {msg&&<div className="map-feedback" role="status">{msg}</div>}
   <div className="delivery-map-viewport maplibre-view">
    <div ref={container} className="delivery-map-canvas" aria-label={tr('Interactive delivery map','خريطة التوصيل التفاعلية','ഇന്ററാക്ടീവ് ഡെലിവറി മാപ്പ്')}/>
    {mapState==='ready'?<><span className="map-crosshair" aria-hidden="true">⌖</span><button type="button" className="delivery-map-center" onClick={()=>{const map=mapRef.current,p=map?.getCenter();if(!p)return;if(map.getZoom()<15){map.easeTo({zoom:16});return}choose({lat:p.lat,lng:p.lng})}}>{viewZoom<15?tr('Zoom in to select','كبّر لتحديد الموقع','തിരഞ്ഞെടുക്കാൻ സൂം ചെയ്യുക'):tr('Confirm this location','أكد هذا الموقع','ഈ സ്ഥലം സ്ഥിരീകരിക്കുക')}</button></>:<div className="delivery-map-overlay" role="status">
     <strong>{mapState==='loading'?tr('Loading map…','جار تحميل الخريطة…','മാപ്പ് ലോഡ് ചെയ്യുന്നു…'):tr('Map temporarily unavailable','الخريطة غير متاحة مؤقتًا','മാപ്പ് താൽക്കാലികമായി ലഭ്യമല്ല')}</strong>
     {mapState==='error'&&<><p>{tr('You can still use GPS or paste coordinates below.','لا يزال بإمكانك استخدام GPS أو لصق الإحداثيات أدناه.','GPS ഉപയോഗിക്കുകയോ താഴെ കോർഡിനേറ്റുകൾ നൽകുകയോ ചെയ്യാം.')}</p><button type="button" className="button button-outline" onClick={()=>setAttempt(i=>i+1)}>{tr('Retry map','أعد تحميل الخريطة','മാപ്പ് വീണ്ടും ലോഡ് ചെയ്യുക')}</button><a target="_blank" rel="noopener noreferrer" href="https://www.openstreetmap.org/#map=6/21.5/57">{tr('Open external map','افتح خريطة خارجية','പുറത്തെ മാപ്പ് തുറക്കുക')}</a></>}
    </div>}
    {(mapState==='ready'||(settings.geocoding_public_key&&!storeMode))&&<div className="map-license-control">
      <button type="button" className="map-license-toggle" aria-label={tr('Map information','معلومات الخريطة','മാപ്പ് വിവരങ്ങൾ')} aria-expanded={creditsOpen} onClick={()=>setCreditsOpen(v=>!v)}>ⓘ</button>
      {creditsOpen&&<div className="map-license-panel"><a href="https://openmaptiles.org/" target="_blank" rel="noopener">© OpenMapTiles</a><a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© OpenStreetMap contributors</a>{settings.geocoding_public_key&&!storeMode&&<small>{tr('Address and pin lookup:','البحث عن العنوان والموقع:','വിലാസവും പിൻ തിരയലും:')} <a href="https://www.geoapify.com/" target="_blank" rel="noopener">Geoapify</a></small>}</div>}
    </div>}
   </div>

   {value?<div className="selected-address-card" aria-live="polite"><strong>{tr('Delivery pin confirmed','تم تأكيد موقع التوصيل','ഡെലിവറി പിൻ സ്ഥിരീകരിച്ചു')}</strong>{!storeMode&&settings.geocoding_public_key&&<p>{reverseLoading?tr('Finding nearby address…','جار البحث عن العنوان القريب…','സമീപ വിലാസം കണ്ടെത്തുന്നു…'):nearAddress?<>{tr('Nearest mapped address:','أقرب عنوان على الخريطة:','മാപ്പിലെ ഏറ്റവും അടുത്ത വിലാസം:')} <b>{nearAddress}</b></>:tr('No mapped address found. Your exact pin and typed directions are still saved.','لم يتم العثور على عنوان. سيتم حفظ الموقع وتعليماتك المكتوبة.','മാപ്പിൽ വിലാസമില്ല. പിൻ, നൽകിയ നിർദ്ദേശങ്ങൾ എന്നിവ സൂക്ഷിക്കും.')}</p>}<small dir="ltr">{value.lat.toFixed(6)}, {value.lng.toFixed(6)}</small> <PinLink pin={value}>{tr('View on map','عرض على الخريطة','മാപ്പിൽ കാണുക')}</PinLink></div>:null}
   {(storeMode||mapState==='error')&&<details className="delivery-coordinate-panel"><summary>{tr('Enter coordinates manually','أدخل الإحداثيات يدويًا','കോർഡിനേറ്റുകൾ സ്വയം നൽകുക')}</summary><div className="delivery-coordinates"><input aria-label={tr('Latitude and longitude','خط العرض والطول','അക്ഷാംശവും രേഖാംശവും')} value={manual} onChange={e=>setManual(e.target.value)} placeholder="23.5880, 58.3829" dir="ltr"/><button type="button" className="button button-outline" onClick={()=>{const a=manual.trim().split(/[ ,]+/).map(Number);if(a.length===2)choose({lat:a[0],lng:a[1]},17);else setMsg(tr('Enter latitude, longitude.','أدخل خط العرض والطول.','അക്ഷാംശവും രേഖാംശവും നൽകുക.'))}}>{tr('Set pin','حدد الموقع','പിൻ സജ്ജമാക്കുക')}</button></div></details>}

 </div>
}
