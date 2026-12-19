import { LiveCategoryNavigation, LiveProductGallery } from './LiveCatalogue';
import HighlightLastWord from './HighlightLastWord';

export default function CollectionListing({ title, mode, activeCategory }) {
  return (
    <main className="listing-page" id="main">
      <div className="shell">
        <div className="section-heading">
          <h1><HighlightLastWord text={title} /></h1>
          <a className="button button-outline" href="/collections/">View All Categories</a>
        </div>
        <LiveCategoryNavigation activeCategory={activeCategory} allProducts={title==='All Products'} />
        <LiveProductGallery id="collection-products" mode={mode} categorySlug={activeCategory} />
      </div>
    </main>
  );
}
