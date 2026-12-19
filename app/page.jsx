import InstagramGallery from './InstagramGallery';
import { LiveCategoryTiles, LiveProductGallery, LiveShopPreview } from './LiveCatalogue';

function Hero() {
  return (
    <section className="hero hero-promo" aria-label="Flórucci lipstick">
      <img className="hero-promo-image" src="/assets/image.png" alt="Flórucci lipstick products against a dramatic red backdrop" width="1365" height="768" fetchPriority="high" />
      <div className="hero-promo-actions">
        <a className="hero-promo-cta" href="/products/florucci-liquid-lipstick/">Shop Now</a>
        <a className="hero-promo-cta hero-promo-cta-secondary" href="/collections/lip-care/">Explore Lip Care</a>
      </div>
    </section>
  );
}

function FeaturedPieces() {
  return (
    <section className="featured" id="featured" aria-labelledby="featured-title">
      <div className="shell">
        <div className="section-heading">
          <h2 id="featured-title">Featured <em>Pieces</em></h2>
          <a className="button button-outline" href="/collections/featured/">See All Featured</a>
        </div>
        <LiveProductGallery id="featured-grid" mode="featured" preview="featured-single" />
      </div>
    </section>
  );
}

function BestSellers() {
  return (
    <section className="best-sellers" id="best-sellers" aria-labelledby="best-sellers-title">
      <div className="shell">
        <div className="section-heading">
          <h2 id="best-sellers-title">Best <em>Sellers</em></h2>
          <a className="button button-outline" href="/collections/best-sellers/">View All Best Sellers</a>
        </div>
        <LiveProductGallery id="best-sellers-grid" preview="best-sellers" />
      </div>
    </section>
  );
}

function ShoppingCategories() {
  return (
    <section className="category-section" id="collections" aria-label="Shop by category">
      <LiveCategoryTiles limit={4} />
      <div className="category-all">
        <a className="button button-outline" href="/collections/">View all categories</a>
      </div>
    </section>
  );
}

function Shop() {
  return (
    <section className="shop" id="shop" aria-labelledby="shop-title">
      <div className="shell">
        <div className="section-heading discovery-heading">
          <div className="heading-copy"><p className="eyebrow">The full gallery</p><h2 id="shop-title">Find your next <em>favourite.</em></h2><p className="heading-note">Browse beauty products or filter by category.</p></div>
          <a className="button button-outline" href="/shop/">View All Products</a>
        </div>
        <LiveShopPreview />
      </div>
    </section>
  );
}

function NewArrivals() {
  return (
    <section className="arrivals" id="new-arrivals" aria-labelledby="arrivals-title">
      <div className="shell">
        <div className="section-heading arrivals-heading">
          <div className="heading-copy"><p className="eyebrow">New at Siraj Makeup</p><h2 id="arrivals-title">Just <em>Landed</em></h2><p className="heading-note">Explore the latest products from Siraj Makeup.</p></div>
          <a className="arrivals-all" href="/collections/just-landed/">View All Products</a>
        </div>
        <LiveProductGallery id="arrivals-grid" mode="arrival" preview="featured" />
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <>
      <main id="main">
        <Hero />

        <ShoppingCategories />

        <FeaturedPieces />

        <BestSellers />

        <Shop />

        <NewArrivals />

        <InstagramGallery />

      </main>

    </>
  );
}
