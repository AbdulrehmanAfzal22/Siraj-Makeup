'use client';

import { useState } from 'react';
import { updateCart } from './cart';

export default function AddToCart({ productId }) {
  const [message, setMessage] = useState('');

  return <>
    <button className="button button-primary" type="button" onClick={() => {
      setMessage(updateCart(productId, 1) ? 'Added to your preview cart.' : 'This browser could not save your cart.');
    }}>Add to Cart</button>
    <span className="sr-only" role="status">{message}</span>
  </>;
}
