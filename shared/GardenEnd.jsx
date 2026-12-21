'use client';

import './garden-end.css';
import HighlightLastWord from '../app/HighlightLastWord';
import {useState} from 'react';
import {supabase} from '../app/backend';
import { useI18n } from '../app/i18n';
import {GoogleReviewsLink} from '../app/OmanCommerce';

export default function GardenEnd() {
  const { t,locale } = useI18n();
 const [email,setEmail]=useState(''),[status,setStatus]=useState('');
  return <div className="garden-end">
    <section className="garden-studio" id="newsletter" aria-labelledby="garden-newsletter-title">
      <span className="garden-wave" aria-hidden="true" />
      <div className="garden-end-inner garden-studio-grid">
        <div>
          <p className="garden-end-label">{t('studioNotes')}</p>
          <h2 id="garden-newsletter-title"><HighlightLastWord text={t('newsletterTitle')}/></h2>
          <p>{t('newsletterDescription')}</p>
          <form className="garden-subscribe" onSubmit={async e=>{e.preventDefault();const {error}=await supabase.from("newsletter").insert({email:email.toLowerCase()});setStatus(error?error.message:locale==="ar"?"تم الاشتراك":locale==="ml"?"സബ്‌സ്‌ക്രൈബ് ചെയ്തു":"Subscribed successfully");if(!error)setEmail("")}}> 
            <label htmlFor="garden-newsletter-email">{t('emailAddress')}</label>
            <div>
              <input id="garden-newsletter-email" type="email" required value={email} onChange={e=>setEmail(e.target.value)} />
              <button className="garden-end-action" type="submit">{t('subscribe')}</button>
            </div>
            <p role="status">{status}</p>
          </form>
        </div>
        <div className="garden-studio-card">
          <h3>{t('findInstagram')}</h3>
          <p>{t('followDescription')}</p>
          <div className="garden-studio-links">
            <a className="garden-end-action" href="https://www.instagram.com/siraj.makeup/" target="_blank" rel="noopener noreferrer">{t('followInstagram')}</a>
            <a className="garden-end-action garden-end-action-outline" href="/#gallery">{t('viewInstagramGallery')}</a>
          </div>
        </div>
      </div>
    </section>
    <footer className="garden-footer">
      <span className="garden-wave" aria-hidden="true" />
      <div className="garden-end-inner garden-footer-grid">
        <a className="garden-footer-logo" href="/" aria-label={t('home')}>
          <span className="garden-footer-lockup">
            <img src="https://rupsqslefasqrzzvajqf.supabase.co/storage/v1/object/public/siraj-media/10b87a0403144aebb7c3e807c60fda06/assets/logo.png" alt="" width="1254" height="1254" />
            <span className="garden-footer-name"><strong>Siraj</strong><span>Makeup</span></span>
          </span>
        </a>
        <nav aria-label={t('footerShopNav')}>
          <h2 className="garden-end-label">{t('explore')}</h2>
          <a href="/shop/">{t('shopAll')}</a>
          <a href="/collections/featured/">{t('featuredPieces')}</a>
          <a href="/collections/best-sellers/">{t('bestSellers')}</a>
        </nav>
        <nav aria-label={t('footerStudioNav')}>
          <h2 className="garden-end-label">{t('studio')}</h2>
          <a href="/#newsletter">{t('studioNotes')}</a>
          <a href="/#gallery">{t('instagram')}</a>
          <a href="/store/#/track-order">{t('trackOrder')}</a>
          <a href="/store/#/contact-support">{t('contactSupport')}</a>
          <a href="/store/#/delivery">{locale==='ar'?'معلومات التوصيل':locale==='ml'?'ഡെലിവറി വിവരങ്ങൾ':'Delivery in Oman'}</a><GoogleReviewsLink/>
        </nav>
      </div>
      <div className="garden-end-inner garden-footer-bottom" id="download">
        <small>{t('cosmetics')}</small>
      </div>
      <div className="garden-footer-wordmark" aria-hidden="true"><span>Siraj <em>Makeup</em></span></div>
    </footer>
  </div>;
}
