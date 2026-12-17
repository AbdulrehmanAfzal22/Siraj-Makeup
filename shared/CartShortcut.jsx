'use client';

import { useCart } from '../app/cart';
import { products } from '../app/catalogue';
import './store-shortcuts.css';

export default function CartShortcut() {
  const cart = useCart();
  const count = products.reduce((total, product) => total + (cart[product.id] ?? 0), 0);

  return <a className="garden-cart-shortcut" href="/store/#/cart" aria-label={`Cart, ${count} ${count === 1 ? 'item' : 'items'}`}>
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M2 3h2l2.6 12h12l2-8H5" /><circle cx="8" cy="20" r="1.25" /><circle cx="18" cy="20" r="1.25" />
    </svg>
    {count > 0 && <span className="garden-cart-count" aria-hidden="true">{count > 99 ? '99+' : count}</span>}
  </a>;
}
