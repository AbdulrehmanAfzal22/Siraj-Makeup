'use client';

import { useEffect, useRef } from 'react';
import { languages, useI18n } from './i18n';

export default function LanguageSwitcher() {
  const { locale, setLocale, t } = useI18n();
  const detailsRef = useRef(null);

  useEffect(() => {
    function closeOutside(event) {
      if (detailsRef.current?.open && !detailsRef.current.contains(event.target)) {
        detailsRef.current.open = false;
      }
    }
    document.addEventListener('pointerdown', closeOutside);
    return () => document.removeEventListener('pointerdown', closeOutside);
  }, []);

  function closeDropdown(event) {
    if (event.key === 'Escape') {
      event.currentTarget.open = false;
      event.currentTarget.querySelector('summary')?.focus();
    }
  }

  return <details ref={detailsRef} className="language-switcher" onKeyDown={closeDropdown}>
    <summary aria-label={`${t('changeLanguage')}: ${languages.find(language => language.code === locale)?.name}`} title={t('changeLanguage')}>
      <span aria-hidden="true">{locale.toUpperCase()}</span>
    </summary>
    <div className="language-options" role="menu" aria-label={t('language')}>
      {languages.map(language => <button
        key={language.code}
        type="button"
        role="menuitemradio"
        aria-checked={locale === language.code}
        onClick={event => {
          setLocale(language.code);
          event.currentTarget.closest('details').open = false;
        }}
      >{language.name}</button>)}
    </div>
  </details>;
}