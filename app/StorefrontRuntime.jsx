'use client';

import { useEffect, useRef } from 'react';
import { initializeStorefront } from './storefront';

export default function StorefrontRuntime() {
  const initialized = useRef(false);

  useEffect(() => {
    if (initialized.current) return;
    initialized.current = true;
    initializeStorefront();
  }, []);

  return null;
}
