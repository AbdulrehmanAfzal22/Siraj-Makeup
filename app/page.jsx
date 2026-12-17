import InstagramGallery from './InstagramGallery';
import { LiveCategoryTiles, LiveProductGallery, LiveShopPreview } from './LiveCatalogue';

function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-visual">
        <img className="hero-image" src="/assets/theme/siraj-hero.webp" alt="Illustrated portrait of Siraj with amber glasses" width="1024" height="1024" fetchPriority="high" />
      </div>
      <div className="hero-copy">
        <p className="hero-kicker" data-hero-intro>Cosmetics & beauty</p>
        <h1 id="hero-title" data-hero-intro>Siraj<br /> <em>Makeup</em></h1>
        <p className="hero-description" data-hero-intro>Explore makeup and beauty essentials for your daily routine.</p>
        <div className="actions hero-actions" data-hero-intro>
          <a className="button button-primary" href="#collections">Explore categories</a>
        </div>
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
