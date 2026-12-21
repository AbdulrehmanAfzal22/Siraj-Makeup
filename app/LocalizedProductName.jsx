'use client';

import HighlightLastWord from './HighlightLastWord';
import { useI18n } from './i18n';

export function LocalizedProductTitle({ product }) {
  const { productName } = useI18n();
  return <HighlightLastWord text={productName(product)} />;
}

export function LocalizedPreviewDetails() {
  const { t } = useI18n();
  return <>{t('previewItem')} · {t('priceToConfirm')}</>;
}

export function LocalizedProductCategory({ slug, fallback }) {
  const { categoryName } = useI18n();
  return categoryName(slug, fallback);
}

export function LocalizedProductCategoryLink({ slug, fallback }) {
  const { t, categoryName } = useI18n();
  return <>{t('viewCategoryProducts', { category: categoryName(slug, fallback) })}</>;
}

export default function LocalizedProductName({ product }) {
  const { productName } = useI18n();
  return productName(product);
}
