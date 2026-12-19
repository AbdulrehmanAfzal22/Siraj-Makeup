'use client';

import { useSyncExternalStore } from 'react';
import { products } from '../catalogue';
import { updateCart, useCart } from '../cart';
import HighlightLastWord from '../HighlightLastWord';

const unavailablePages = {
  '/login': ['Sign In', 'Customer accounts are unavailable in this preview.'],
  '/account': ['Account', 'Customer accounts are unavailable in this preview.'],
  '/checkout': ['Checkout', 'Checkout and payments are unavailable in this preview.'],
  '/track-order': ['Track an Order', 'Order tracking will be available once the store accepts orders.'],
  '/contact-support': ['Contact Support', 'Support contact details will appear here when available.'],
};

function subscribe(callback) {
  window.addEventListener('hashchange', callback);
  return () => window.removeEventListener('hashchange', callback);
}

function Cart({ cart }) {
  const cartProducts = products.filter(product => cart[product.id]);

  return <>
    {cartProducts.length > 0 ? <ul className="preview-cart">
      {cartProducts.map(product => <li key={product.id}>
        <a href={`/products/${product.id}/`}>{product.name}</a>
        <span>Quantity {cart[product.id]}</span>
        <button className="button button-outline" onClick={() => updateCart(product.id, -cart[product.id])}>Remove</button>
      </li>)}
    </ul> : <p>Your cart is empty.</p>}
    <p>Items stay in this browser. Checkout is unavailable in this preview.</p>
  </>;
}

export default function StorePage() {
  const cart = useCart();
  const route = useSyncExternalStore(subscribe, () => window.location.hash.slice(1), () => '');
  const product = route.startsWith('/product/') && products.find(item => item.id === route.slice(9));
  const [title, notice] = unavailablePages[route] ?? ['Shopping Cart', ''];

  return <main className="listing-page" id="main">
    <div className="shell">
      <div className="section-heading"><h1><HighlightLastWord text={product ? product.name : title} /></h1></div>
      {product ? <a className="button button-primary" href={`/products/${product.id}/`}>View Product</a>
        : notice ? <p>{notice}</p> : <Cart cart={cart} />}
      <p><a className="button button-outline" href="/shop/">Continue Shopping</a></p>
    </div>
  </main>;
}
