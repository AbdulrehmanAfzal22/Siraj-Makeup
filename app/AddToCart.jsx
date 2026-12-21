'use client';

import { useState } from 'react';
import { updateCart } from './cart';
import { useI18n } from './i18n';

export default function AddToCart({ productId }) {
  const [message, setMessage] = useState('');
  const { t } = useI18n();

  return <>
    <button className="button button-primary" type="button" onClick={() => {
      setMessage(updateCart(productId, 1) ? t('addedToCart') : t('cartSaveError'));
    }}>{t('addToCart')}</button>
    {message && <a className="button button-outline" href="/store/#/cart">{t('cart')}</a>}
    <span className="sr-only" role="status">{message}</span>
  </>;
}
