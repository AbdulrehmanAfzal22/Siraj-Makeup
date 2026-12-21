'use client';

import { useEffect, useState } from 'react';
import './theme-toggle.css';
import { useI18n } from '../app/i18n';

const themeKey = 'siraj-makeup-theme';

export function readGardenTheme() {
  try {
    return localStorage.getItem(themeKey) === 'dark' ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.content = theme === 'dark' ? '#100a0e' : '#fff7f4';
}

export default function ThemeToggle() {
  const { t } = useI18n();
  const [theme, setTheme] = useState('light');
  const dark = theme === 'dark';

  useEffect(() => {
    function sync() {
      const saved = readGardenTheme();
      setTheme(saved);
      applyTheme(saved);
    }

    function onStorage(event) {
      if (event.key === themeKey || event.key === null) sync();
    }

    sync();
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  function toggle() {
    const next = dark ? 'light' : 'dark';
    setTheme(next);
    applyTheme(next);
    try { localStorage.setItem(themeKey, next); } catch {}
  }

  return <button className="garden-theme-toggle" type="button" aria-label={dark ? t('switchToLight') : t('switchToDark')} onClick={toggle}>
    <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
      {dark
        ? <><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42m0-14.14-1.42 1.42m-11.3 11.3-1.42 1.42" /></>
        : <path d="M20.9 13.35A9 9 0 1 1 10.65 3.1a7 7 0 0 0 10.25 10.25Z" />}
    </svg>
  </button>;
}
