import ThemeToggle from '../shared/ThemeToggle';
import CartShortcut from '../shared/CartShortcut';

function BrandLogo() {
  return <img className="brand-logo" src="/assets/siraj-makeup-wordmark.webp" alt="" width="720" height="304" />;
}

export function Header() {
  return (
    <header className="header" id="top">
      <div className="shell header-inner">
        <a className="brand" href="/" aria-label="Siraj Makeup home">
          <BrandLogo />
        </a>
        <nav className="nav" id="navigation" aria-label="Main navigation">
          <a href="/shop/">Shop</a>
          <a href="/collections/">Categories</a>
          <a href="/collections/best-sellers/">Best Sellers</a>
          <a href="/collections/just-landed/">Just landed</a>
          <a href="/#gallery">Instagram</a>
          <a href="/store/#/login">Sign In</a>
        </nav>
        <div className="header-tools">
          <button className="icon-button menu-toggle" type="button" aria-label="Open navigation" aria-expanded="false" aria-controls="navigation">
            <span aria-hidden="true"></span>
          </button>
          <ThemeToggle />
          <CartShortcut />
        </div>
      </div>
    </header>
  );
}
