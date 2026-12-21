'use client';

import ThemeToggle from '../shared/ThemeToggle';
import CartShortcut from '../shared/CartShortcut';
import LanguageSwitcher from './LanguageSwitcher';
import {useData} from './DataProvider';
import { useI18n } from './i18n';

function BrandLogo() {
  return <span className="brand-lockup">
    <img className="brand-logo" src="https://rupsqslefasqrzzvajqf.supabase.co/storage/v1/object/public/siraj-media/10b87a0403144aebb7c3e807c60fda06/assets/logo.png" alt="" width="1254" height="1254" />
    <span className="brand-name"><strong>Siraj</strong><span>Makeup</span></span>
  </span>;
}

export function Header() {
  const { t } = useI18n();
  const {session,admin}=useData();
  return (
    <header className="header" id="top">
      <div className="shell header-inner">
        <a className="brand" href="/" aria-label={t('home')}>
          <BrandLogo />
        </a>
        <nav className="nav" id="navigation" aria-label={t('nav')}>
          <a href="/shop/">{t('shop')}</a>
          <a href="/collections/">{t('categories')}</a>
          <a href="/collections/best-sellers/">{t('bestSellers')}</a>
          <a href="/collections/just-landed/">{t('justLanded')}</a>
          <a href="/#gallery">{t('instagram')}</a>
          <a href={session?'/store/#/account':'/store/#/login'}>{t(session?'account':'signIn')}</a>{admin&&<a href="/admin/">Admin</a>}
        </nav>
        <div className="header-tools">
          <button className="icon-button menu-toggle" type="button" aria-label={t('openNavigation')} aria-expanded="false" aria-controls="navigation">
            <span aria-hidden="true"></span>
          </button>
          <LanguageSwitcher />
          <ThemeToggle />
          <CartShortcut />
        </div>
      </div>
    </header>
  );
}
