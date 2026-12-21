import {products} from '../../catalogue';
import ProductDetail from '../../ProductDetail';
export const dynamicParams=false;
export function generateStaticParams(){return products.map(({id})=>({id}))}
export default async function Page({params}){const {id}=await params;return <main className="listing-page" id="main"><div className="shell"><ProductDetail id={id}/></div></main>}
