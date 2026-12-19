'use client';

import { useState } from 'react';
import { categoryOrder, products, productsInCategory } from './catalogue';

function categoryUrl(slug) {
  return `/collections/${encodeURIComponent(slug)}/`;
}

function CatalogueStatus({ empty }) {
  return <p>{empty}</p>;
}

export function LiveCategoryTiles({ limit } = {}) {
  if (!categoryOrder.length) return <CatalogueStatus empty="There are no categories yet." />;
  return <div className="category-grid">
    {categoryOrder.slice(0, limit).map(category => {
      const cover = category.cover;
      return <a className="category-tile" href={categoryUrl(category.slug)} key={category.slug}>
        <span className="category-frame">
          {cover && <img src={cover} alt="" loading="lazy" decoding="async" />}
        </span>
        <span className="category-name">{category.name}</span>
      </a>;
    })}
  </div>;
}

function GalleryItem({ product, duplicate = false }) {
  const cover = product.photos[0];
  const categoryName = categoryOrder.find(category => category.slug === product.category)?.name ?? product.category;
  return <article className="gallery-item" aria-hidden={duplicate || undefined} data-repeat={duplicate || undefined}>
    <a className="gallery-trigger" href={`/products/${product.id}/`} tabIndex={duplicate ? -1 : undefined}>
      <span className="gallery-photo">
        <img src={cover} alt="" loading="lazy" decoding="async" />
        <span className="gallery-category-detail" aria-hidden={duplicate || undefined}>
          <span>{categoryName}</span>
          {product.featured && <span>Featured</span>}
        </span>
      </span>
      <span className="gallery-name">{product.name}</span>
      <span className="gallery-price">Price to be confirmed</span>
    </a>
  </article>;
}

function LiveGallery({ items, id, preview }) {
  return <div className="gallery-grid" id={id} data-preview={preview}>
    {items.map(product => <GalleryItem key={product.id} product={product} />)}
  </div>;
}

function DiscoveryRow({ products, reverse }) {
  const copies = Math.ceil(9 / products.length);
  const repeated = Array.from({ length: copies }, () => products).flat();
  return <div className="discovery-row" data-reverse={reverse || undefined}>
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

export function LiveProductGallery({ id, mode, categorySlug, preview }) {
  let items = categorySlug ? productsInCategory(categorySlug) : products;
  if (mode === 'featured' || mode === 'arrival') items = items.filter(item => item.featured);
  if (!items.length) return <CatalogueStatus empty="There are no products to show yet." />;
  return <LiveGallery items={items} id={id} preview={preview} />;
}

export function LiveShopPreview() {
  const [categoryId, setCategoryId] = useState('');
  const items = categoryId ? productsInCategory(categoryId) : products;
  const rowCount = Math.min(3, items.length);
  const rows = Array.from({ length: rowCount }, (_, row) =>
    items.filter((_, index) => index % rowCount === row)
  );

  return <>
    <div className="filters discovery-filters" role="group" aria-label="Filter products">
      <button className="filter" type="button" aria-pressed={!categoryId} onClick={() => setCategoryId('')}>All</button>
      {categoryOrder.map(category => <button className="filter" type="button" key={category.slug} aria-pressed={category.slug === categoryId} onClick={() => setCategoryId(category.slug)}>{category.name}</button>)}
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
  return <nav className="listing-categories" aria-label="Browse product categories">
    <a href="/shop/" aria-current={allProducts ? 'page' : undefined}>All Products</a>
    {categoryOrder.map(category => <a href={categoryUrl(category.slug)} key={category.slug} aria-current={category.slug===activeCategory ? 'page' : undefined}>{category.name}</a>)}
  </nav>;
}
