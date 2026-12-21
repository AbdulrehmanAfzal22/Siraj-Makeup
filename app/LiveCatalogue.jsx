'use client';

import { useState, useEffect, useRef } from 'react';
import {useData,productHref,categoryHref,displayPrice} from './DataProvider';
import { useI18n } from './i18n';

function categoryUrl(slug) {
  return categoryHref(slug);
}

function CatalogueStatus({ empty }) {
  return <p>{empty}</p>;
}

export function LiveCategoryTiles({ limit } = {}) {
  const { categoryName,locale } = useI18n();
  const {categories:categoryOrder}=useData();
  if (!categoryOrder.length) return <CatalogueStatus empty="There are no categories yet." />;
  return <div className="category-grid">
    {categoryOrder.slice(0, limit).map(category => {
      const cover = category.cover;
      return <a className="category-tile" href={categoryUrl(category.slug)} key={category.slug}>
        <span className="category-frame">
          {cover && <img src={cover} alt="" loading="lazy" decoding="async" />}
        </span>
        <span className="category-name">{category['name_'+locale] || categoryName(category.slug, category.name)}</span>
      </a>;
    })}
  </div>;
}

function GalleryItem({ product, duplicate = false }) {
  const cover = product.photos[0];
  const { t, categoryName, productName } = useI18n();
  const {categories:categoryOrder}=useData();
  const categoryLabel = categoryName(product.category, categoryOrder.find(category => category.slug === product.category)?.name ?? product.category);
  return <article className="gallery-item" aria-hidden={duplicate || undefined} data-repeat={duplicate || undefined}>
    <a className="gallery-trigger" href={productHref(product.id)} tabIndex={duplicate ? -1 : undefined}>
      <span className="gallery-photo">
        <img src={cover} alt="" loading="lazy" decoding="async" />
        <span className="gallery-category-detail" aria-hidden={duplicate || undefined}>
          <span>{categoryLabel}</span>
          {product.featured && <span>{t('featured')}</span>}
        </span>
      </span>
      <span className="gallery-name">{productName(product)}</span>
      <span className="gallery-price">{displayPrice(product,t)}</span>
    </a>
  </article>;
}

function LiveGallery({ items, id, preview }) {
  return <div className="gallery-grid" id={id} data-preview={preview}>
    {items.map(product => <GalleryItem key={product.id} product={product} />)}
  </div>;
}

function DiscoveryRow({ products, reverse }) {
  const rowRef=useRef(null);
  const [minCards,setMinCards]=useState(12);
  useEffect(()=>{
    const row=rowRef.current;if(!row)return;
    const measure=()=>{const group=row.querySelector('.discovery-group');if(!group)return;const css=getComputedStyle(group);const step=parseFloat(css.gridAutoColumns)+parseFloat(css.columnGap);if(step>0)setMinCards(Math.max(9,Math.ceil(row.clientWidth/step)+2));};
    measure();const observer=new ResizeObserver(measure);observer.observe(row);return()=>observer.disconnect();
  },[products.length]);
  const copies = Math.ceil(minCards / products.length);
  const repeated = Array.from({ length: copies }, () => products).flat();
  return <div ref={rowRef} className="discovery-row" data-reverse={reverse || undefined}>
    <div className="discovery-track" style={{ '--discovery-duration': `${repeated.length * 5}s` }}>
      {[false, true].map(duplicate => <div className="discovery-group" key={String(duplicate)} aria-hidden={duplicate || undefined}>
        {repeated.map((product, index) => <GalleryItem
          key={`${product.id}-${index}`}
          product={product}
          duplicate={duplicate || index >= products.length}
        />)}
      </div>)}
    </div>
  </div>;
}

export function LiveProductGallery({ id, mode, categorySlug, preview, searchable=false }) {
  const {products,filter}=useData();const {locale}=useI18n();const tr=(en,ar,ml)=>locale==='ar'?ar:locale==='ml'?ml:en;const [search,setSearch]=useState(''),[sort,setSort]=useState('default');
  let items = categorySlug ? filter(categorySlug) : products;
  if (mode === 'featured') items=items.filter(item=>item.featured);
  if(mode==='arrival') items=items.filter(item=>item.new_arrival??item.featured);
  if(mode==='best-sellers'){const marked=items.filter(item=>item.best_seller);items=marked.length?marked:items.filter(item=>item.featured)}
  if(searchable){const q=search.trim().toLowerCase();if(q)items=items.filter(p=>[p.name,p.name_ar,p.name_ml,p.description].some(v=>v?.toLowerCase().includes(q)));if(sort!=='default')items=[...items].sort((a,b)=>a.price==null?b.price==null?0:1:b.price==null?-1:sort==='low'?a.price-b.price:b.price-a.price);}
  return <>{searchable&&<div className="catalogue-search"><label>{tr('Search products','ابحث عن المنتجات','ഉൽപ്പന്നങ്ങൾ തിരയുക')}<input type="search" value={search} onChange={e=>setSearch(e.target.value)} placeholder={tr('Name or keyword','الاسم أو كلمة البحث','പേര് അല്ലെങ്കിൽ കീവേഡ്')}/></label><label>{tr('Sort by','الترتيب حسب','ക്രമീകരിക്കുക')}<select value={sort} onChange={e=>setSort(e.target.value)}><option value="default">{tr('Recommended','موصى به','ശുപാർശ')}</option><option value="low">{tr('Price: low to high','السعر: من الأقل إلى الأعلى','വില: കുറവിൽ നിന്ന് കൂടുതൽ')}</option><option value="high">{tr('Price: high to low','السعر: من الأعلى إلى الأقل','വില: കൂടുതലിൽ നിന്ന് കുറവ്')}</option></select></label></div>}{items.length?<LiveGallery items={items} id={id} preview={preview}/>:<CatalogueStatus empty={tr('No matching products.','لا توجد منتجات مطابقة.','പൊരുത്തമുള്ള ഉൽപ്പന്നങ്ങളില്ല.')}/>}</>;
}

export function LiveShopPreview() {
  const [categoryId, setCategoryId] = useState('');
  const { t, categoryName,locale } = useI18n();
  const {products,categories:categoryOrder,filter}=useData();
  const items = categoryId ? filter(categoryId) : products;
  const rowCount = Math.min(3, items.length);
  const rows = Array.from({ length: rowCount }, (_, row) =>
    items.filter((_, index) => index % rowCount === row)
  );

  return <>
    <div className="filters discovery-filters" role="group" aria-label={t('filterProducts')}>
      <button className="filter" type="button" aria-pressed={!categoryId} onClick={() => setCategoryId('')}>{t('all')}</button>
      {categoryOrder.map(category => <button className="filter" type="button" key={category.slug} aria-pressed={category.slug === categoryId} onClick={() => setCategoryId(category.slug)}>{category['name_'+locale] || categoryName(category.slug, category.name)}</button>)}
    </div>
    {rows.length
      ? <div id="product-grid" className="discovery-rows">
          {rows.map((products, index) => <DiscoveryRow key={`${categoryId}-${index}`} products={products} reverse={index === 1} />)}
        </div>
      : <CatalogueStatus empty="There are no products in this category yet." />}
    <p role="status" className="sr-only">{items.length} products</p>
  </>;
}

export function LiveCategoryNavigation({ activeCategory, allProducts }) {
  const { t, categoryName,locale } = useI18n();
  const {products,categories:categoryOrder,filter}=useData();
  return <nav className="listing-categories" aria-label={t('browseCategories')}>
    <a href="/shop/" aria-current={allProducts ? 'page' : undefined}>{t('allProducts')}</a>
    {categoryOrder.map(category => <a href={categoryUrl(category.slug)} key={category.slug} aria-current={category.slug===activeCategory ? 'page' : undefined}>{category['name_'+locale] || categoryName(category.slug, category.name)}</a>)}
  </nav>;
}
