'use client';

import { LiveCategoryNavigation, LiveProductGallery } from './LiveCatalogue';
import HighlightLastWord from './HighlightLastWord';
import { useI18n } from './i18n';

export default function CollectionListing({ title, mode, activeCategory }) {
  const { t, collectionName } = useI18n();
  const localizedTitle = collectionName(title);
  return (
    <main className="listing-page" id="main">
      <div className="shell">
        <div className="section-heading">
          <h1><HighlightLastWord text={localizedTitle} /></h1>
          <a className="button button-outline" href="/collections/">{t('viewAllCategories')}</a>
        </div>
        <LiveCategoryNavigation activeCategory={activeCategory} allProducts={title==='All Products'} />
        <LiveProductGallery id="collection-products" mode={mode} categorySlug={activeCategory} searchable />
      </div>
    </main>
  );
}
