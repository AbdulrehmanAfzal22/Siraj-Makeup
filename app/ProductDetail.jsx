'use client';
import {useState,useEffect} from 'react';
import {useData,displayPrice,categoryHref} from './DataProvider';
import {useI18n} from './i18n';
import HighlightLastWord from './HighlightLastWord';
import {updateCart} from './cart';
import {supabase} from './backend';
import ProductReviews from './ProductReviews';
import {WhatsAppOrder,DeliveryInformation} from './OmanCommerce';
import {useCart} from './cart';
export default function ProductDetail({id}){
 const {products,categories,ready,session}=useData();const {t,locale,productName,categoryName}=useI18n();const p=products.find(x=>x.id===id);const cart=useCart();const [photo,setPhoto]=useState(0),[qty,setQty]=useState(1),[message,setMessage]=useState(''),[saved,setSaved]=useState(false),[saving,setSaving]=useState(false);
 useEffect(()=>{setPhoto(0);setQty(1);setMessage('')},[id]);
 const tr=(en,ar,ml)=>locale==='ar'?ar:locale==='ml'?ml:en;
 useEffect(()=>{let active=true;setSaved(false);if(session?.user?.id)supabase.from('customer_wishlist').select('product_id').eq('user_id',session.user.id).eq('product_id',id).maybeSingle().then(({data})=>{if(active)setSaved(!!data)});return()=>{active=false}},[id,session?.user?.id]);
 async function toggleWish(){if(!session){location.href='/store/#/login';return}setSaving(true);const r=saved?await supabase.from('customer_wishlist').delete().eq('user_id',session.user.id).eq('product_id',id):await supabase.from('customer_wishlist').insert({user_id:session.user.id,product_id:id});setSaving(false);if(r.error){setMessage(r.error.message);return}setSaved(!saved);setMessage(saved?tr('Removed from wishlist','تم الحذف من المفضلة','വിഷ്‌ലിസ്റ്റിൽ നിന്ന് നീക്കം ചെയ്തു'):tr('Saved to wishlist','تم الحفظ في المفضلة','വിഷ്‌ലിസ്റ്റിൽ ചേർത്തു'))}
 if(!p)return <p>{ready?tr('Product not found','المنتج غير موجود','ഉൽപ്പന്നം കണ്ടെത്തിയില്ല'):'Loading…'}</p>;
 const cat=categories.find(x=>x.slug===p.category);const cn=cat?.['name_'+locale]||categoryName(p.category,cat?.name||p.category);
 const localized=(field)=>locale==='en'?p[field]:p[field+'_'+locale]||p[field];
 return <div className="detail-grid">
  <div className="detail-media"><div className="detail-main-photo">{p.photos[photo]&&<img src={p.photos[photo]} alt={productName(p)} fetchPriority="high"/>}</div><div className="detail-thumbs">{p.photos.map((src,i)=><button type="button" key={src} aria-pressed={photo===i} onClick={()=>setPhoto(i)}><img src={src} alt={productName(p)+' '+(i+1)}/></button>)}</div></div>
  <div className="detail-copy"><a className="product-category" href={categoryHref(p.category)}>{cn}</a><h1><HighlightLastWord text={productName(p)}/></h1><div className="detail-price">{displayPrice(p,t)}</div><p className="detail-description">{localized('description')||tr('Explore this product from the Siraj Makeup collection. Contact the studio for confirmed specifications, shades and ingredients.','اكتشفي هذا المنتج من مجموعة سراج ميك أب. تواصلي معنا لتأكيد المواصفات والدرجات والمكونات.','സിറാജ് മേക്കപ്പ് ശേഖരത്തിലെ ഈ ഉൽപ്പന്നത്തെ പരിചയപ്പെടൂ. വിവരങ്ങളും ഷേഡുകളും ഘടകങ്ങളും സ്ഥിരീകരിക്കാൻ സ്റ്റുഡിയോയുമായി ബന്ധപ്പെടുക.')}</p>
  <p className="detail-stock">{p.stock===0?tr('Out of stock','نفد المخزون','സ്റ്റോക്ക് ഇല്ല'):p.stock>0?tr('In stock','متوفر','സ്റ്റോക്കുണ്ട്'):tr('Availability on request','التوفر عند الاستفسار','ലഭ്യത ചോദിച്ചറിയുക')}</p>
  <div className="detail-actions"><label>{tr('Quantity','الكمية','അളവ്')}<input type="number" min="1" max={p.stock||99} value={qty} onChange={e=>setQty(Math.max(1,Math.min(Number(e.target.value)||1,p.stock||99)))}/></label><button disabled={p.stock===0||(p.stock!=null&&(cart[p.id]||0)+qty>p.stock)} className="button button-primary" onClick={()=>{if(!updateCart(p.id,qty)){setMessage(tr('Unable to save cart','تعذر حفظ السلة','കാർട്ട് സേവ് ചെയ്യാനായില്ല'));return}setMessage(tr('Added to cart','تمت الإضافة إلى السلة','കാർട്ടിൽ ചേർത്തു'))}}>{t('addToCart')}</button><button className="button button-outline" type="button" aria-pressed={saved} disabled={saving} onClick={toggleWish}>{saved?'♥':'♡'} {saved?tr('Saved','محفوظ','സംരക്ഷിച്ചു'):tr('Wishlist','المفضلة','വിഷ്‌ലിസ്റ്റ്')}</button><WhatsAppOrder product={p} quantity={qty}/></div>{message&&<p role="status">{message} · <a href="/store/#/cart">{t('cart')}</a></p>}
  <section className="detail-info"><h2>{tr('Product details','تفاصيل المنتج','ഉൽപ്പന്ന വിവരങ്ങൾ')}</h2><dl><div><dt>{tr('Category','الفئة','വിഭാഗം')}</dt><dd>{cn}</dd></div><div><dt>{tr('Product','المنتج','ഉൽപ്പന്നം')}</dt><dd>{productName(p)}</dd></div></dl>{localized('features')&&<><h3>{tr('Features','المميزات','സവിശേഷതകൾ')}</h3><ul>{localized('features').split('\n').filter(Boolean).map((x,i)=><li key={i}>{x}</li>)}</ul></>}</section><DeliveryInformation compact/>
  </div><ProductReviews id={id}/></div>
}
