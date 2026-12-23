'use client';
import {createContext,useContext,useEffect,useState,useCallback} from 'react';
import {supabase} from './backend';
import {products as initialProducts,categoryOrder as initialCategories,productCollections} from './catalogue';
const DataContext=createContext(null);
export function DataProvider({children}){
 const [products,setProducts]=useState(initialProducts),[categories,setCategories]=useState(initialCategories),[session,setSession]=useState(null),[authReady,setAuthReady]=useState(false),[admin,setAdmin]=useState(false),[ready,setReady]=useState(false),[error,setError]=useState(''),[settings,setSettings]=useState({});
 const refresh=useCallback(async()=>{
  const [p,c,s]=await Promise.all([supabase.from('products').select('*').order('sort_order'),supabase.from('categories').select('*').order('sort_order'),supabase.from('siraj_store_settings').select('*').eq('id',1).maybeSingle()]);
  if(s.data)setSettings(s.data);
  if(p.error||c.error){setError((p.error||c.error).message);return}
  setProducts(p.data.filter(x=>x.active));setCategories(c.data);setError('');setReady(true);
 },[]);
 useEffect(()=>{refresh();supabase.auth.getSession().then(({data})=>{setSession(data.session);setAuthReady(true)});const {data:{subscription}}=supabase.auth.onAuthStateChange((event,s)=>{setSession(s);setAuthReady(true);if(event==='SIGNED_OUT')setAdmin(false)});return ()=>subscription.unsubscribe()},[refresh]);
 useEffect(()=>{let current=true;if(session){supabase.rpc('am_admin').then(({data})=>{if(current)setAdmin(data===true)})}else setAdmin(false);return()=>{current=false}},[session]);
 const filter=(slug)=>{const collection=productCollections.find(x=>x.slug===slug);return products.filter(x=>(collection?.includes??[slug]).includes(x.category))};
 return <DataContext.Provider value={{products,categories,filter,session,admin,authReady,refresh,ready,error,settings}}>{children}</DataContext.Provider>
}
export function useData(){return useContext(DataContext)}
const staticProductIds=new Set(initialProducts.map(p=>p.id));
export function productHref(id){const slug=encodeURIComponent(id);return staticProductIds.has(id)?'/products/'+slug+'/':'/store/#/product/'+slug}
export function categoryHref(slug){return '/store/#/category/'+encodeURIComponent(slug)}
export function displayPrice(p,t){return p.price===null||p.price===undefined||!p.currency?t('priceToConfirm'):`${p.currency} ${Number(p.price).toFixed(p.currency==='OMR'?3:2)}`}
