'use client';

import { useI18n } from './i18n';

export default function LocalizedSkipLink() {
  const { t } = useI18n();
  return <a className="skip-link" href="#main">{t('skip')}</a>;
}
