'use client';

import { useSyncExternalStore } from 'react';

const storageKey = 'siraj-makeup-cart';
const cartEvent = 'siraj-makeup:cart-change';

function subscribe(callback) {
  window.addEventListener(cartEvent, callback);
  window.addEventListener('storage', callback);
  return () => {
    window.removeEventListener(cartEvent, callback);
    window.removeEventListener('storage', callback);
  };
}

function readCart() {
  try {
    return window.localStorage.getItem(storageKey) ?? '{}';
  } catch {
    return '{}';
  }
}

function parseCart(value) {
  try {
    const cart = JSON.parse(value);
    if (!cart || typeof cart !== 'object' || Array.isArray(cart)) return {};
    return Object.fromEntries(Object.entries(cart).filter(([, quantity]) =>
      Number.isSafeInteger(quantity) && quantity > 0
    ));
  } catch {
    return {};
  }
}

export function useCart() {
  return parseCart(useSyncExternalStore(subscribe, readCart, () => '{}'));
}

export function updateCart(productId, change) {
  const cart = parseCart(readCart());
  const quantity = (cart[productId] ?? 0) + change;
  if (quantity > 0) cart[productId] = Math.min(99, quantity);
  else delete cart[productId];

  try {
    window.localStorage.setItem(storageKey, JSON.stringify(cart));
    window.dispatchEvent(new Event(cartEvent));
    return true;
  } catch {
    return false;
  }
}
