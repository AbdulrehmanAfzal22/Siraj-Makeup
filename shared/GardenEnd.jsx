import './garden-end.css';

export default function GardenEnd() {
  return <div className="garden-end">
    <section className="garden-studio" id="newsletter" aria-labelledby="garden-newsletter-title">
      <span className="garden-wave" aria-hidden="true" />
      <div className="garden-end-inner garden-studio-grid">
        <div>
          <p className="garden-end-label">Studio notes</p>
          <h2 id="garden-newsletter-title">A little more Siraj <em>Makeup</em></h2>
          <p>Get emails about new arrivals from Siraj Makeup.</p>
          <form className="garden-subscribe">
            <label htmlFor="garden-newsletter-email">Email address</label>
            <div>
              <input id="garden-newsletter-email" type="email" disabled />
              <button className="garden-end-action" type="button" disabled>Subscribe</button>
            </div>
            <p role="status">Newsletter signup will open when the mailing list is connected.</p>
          </form>
        </div>
        <div className="garden-studio-card">
          <h3>Find us on <em>Instagram</em></h3>
          <p>Follow @siraj.makeup for product looks and updates.</p>
          <div className="garden-studio-links">
            <a className="garden-end-action" href="https://www.instagram.com/siraj.makeup/" target="_blank" rel="noopener noreferrer">Follow on Instagram</a>
            <a className="garden-end-action garden-end-action-outline" href="/#gallery">View Instagram gallery</a>
          </div>
        </div>
      </div>
    </section>
    <footer className="garden-footer">
      <span className="garden-wave" aria-hidden="true" />
      <div className="garden-end-inner garden-footer-grid">
        <a className="garden-footer-logo" href="/" aria-label="Siraj Makeup home">
          <img src="/assets/siraj-makeup-wordmark.webp" alt="" width="720" height="304" />
        </a>
        <nav aria-label="Footer shop navigation">
          <h2 className="garden-end-label"><em>Explore</em></h2>
          <a href="/shop/">Shop all</a>
          <a href="/collections/featured/">Featured Pieces</a>
          <a href="/collections/best-sellers/">Best Sellers</a>
        </nav>
        <nav aria-label="Footer studio navigation">
          <h2 className="garden-end-label">The <em>studio</em></h2>
          <a href="/#newsletter">Studio notes</a>
          <a href="/#gallery">Instagram</a>
          <a href="/store/#/track-order">Track an Order</a>
          <a href="/store/#/contact-support">Contact Support</a>
        </nav>
      </div>
      <div className="garden-end-inner garden-footer-bottom" id="download">
        <small>Siraj Makeup · Cosmetics</small>
      </div>
      <div className="garden-footer-wordmark" aria-hidden="true"><span>Siraj <em>Makeup</em></span></div>
    </footer>
  </div>;
}
