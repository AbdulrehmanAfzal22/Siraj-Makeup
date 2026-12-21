'use client';

import HighlightLastWord from './HighlightLastWord';
import InstagramGallery from './InstagramGallery';
import { LiveCategoryTiles, LiveProductGallery, LiveShopPreview } from './LiveCatalogue';
import { useI18n } from './i18n';

function Hero() {
  const { t } = useI18n();
  return (
    <section className="hero hero-promo" aria-label="Flórucci lipstick">
      <img className="hero-promo-image" src="https://rupsqslefasqrzzvajqf.supabase.co/storage/v1/object/public/siraj-media/10b87a0403144aebb7c3e807c60fda06/assets/image.webp" alt="Flórucci lipstick products against a dramatic red backdrop" width="1365" height="768" fetchPriority="high" />
      <div className="hero-promo-actions">
        <a className="hero-promo-cta" href="/products/florucci-liquid-lipstick/">{t('shopNow')}</a>
        <a className="hero-promo-cta hero-promo-cta-secondary" href="/collections/lip-care/">{t('exploreLipCare')}</a>
      </div>
    </section>
  );
}

function FeaturedPieces() {
  const { t } = useI18n();
  return (
    <section className="featured" id="featured" aria-labelledby="featured-title">
      <div className="shell">
        <div className="section-heading">
          <h2 id="featured-title"><HighlightLastWord text={t('featuredPieces')}/></h2>
          <a className="button button-outline" href="/collections/featured/">{t('seeAllFeatured')}</a>
        </div>
        <LiveProductGallery id="featured-grid" mode="featured" preview="featured-single" />
      </div>
    </section>
  );
}

function BestSellers() {
  const { t } = useI18n();
  return (
    <section className="best-sellers" id="best-sellers" aria-labelledby="best-sellers-title">
      <div className="shell">
        <div className="section-heading">
          <h2 id="best-sellers-title"><HighlightLastWord text={t('bestSellers')}/></h2>
          <a className="button button-outline" href="/collections/best-sellers/">{t('viewAllBestSellers')}</a>
        </div>
        <LiveProductGallery id="best-sellers-grid" mode="best-sellers" preview="best-sellers" />
      </div>
    </section>
  );
}

function ShoppingCategories() {
  const { t } = useI18n();
  return (
    <section className="category-section" id="collections" aria-label={t('shopByCategory')}>
      <LiveCategoryTiles limit={4} />
      <div className="category-all">
        <a className="button button-outline" href="/collections/">{t('viewAllCategories')}</a>
      </div>
    </section>
  );
}

function Shop() {
  const { t } = useI18n();
  return (
    <section className="shop" id="shop" aria-labelledby="shop-title">
      <div className="shell">
        <div className="section-heading discovery-heading">
          <div className="heading-copy"><h2 id="shop-title"><HighlightLastWord text={t('findFavourite')}/></h2></div>
          <a className="button button-outline" href="/shop/">{t('viewAllProducts')}</a>
        </div>
        <LiveShopPreview />
      </div>
    </section>
  );
}

function NewArrivals() {
  const { t } = useI18n();
  return (
    <section className="arrivals" id="new-arrivals" aria-labelledby="arrivals-title">
      <div className="shell">
        <div className="section-heading arrivals-heading">
          <div className="heading-copy"><p className="eyebrow">{t('newAtSiraj')}</p><h2 id="arrivals-title"><HighlightLastWord text={t('justLandedTitle')}/></h2><p className="heading-note">{t('exploreLatest')}</p></div>
          <a className="arrivals-all" href="/collections/just-landed/">{t('viewAllProducts')}</a>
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
