import { LiveCategoryTiles } from '../LiveCatalogue';

export const metadata = { title: 'Categories | Siraj Makeup' };

export default function CollectionsPage() {
  return (
    <main className="listing-page" id="main">
      <div className="shell">
        <div className="section-heading">
          <h1>Shop by <em>Category</em></h1>
          <a className="button button-outline" href="/shop/">View All Products</a>
        </div>
        <LiveCategoryTiles />
      </div>
    </main>
  );
}
