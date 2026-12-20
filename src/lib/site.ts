import { defaultLocale, type Locale } from '../i18n/config';

export const siteName = 'Modern Workplace Conference Paris';
export const base = `${import.meta.env.BASE_URL.replace(/\/+$/, '')}/`;
export const assetPath = (reference: string) => reference.startsWith('/') || reference.startsWith('./')
  ? `${base}${reference.replace(/^\.?\//, '')}`
  : reference;
export const path = (slug = '', locale: Locale = defaultLocale) => {
  const localePrefix = locale === defaultLocale ? '' : `${locale}/`;
  return `${base}${localePrefix}${slug.replace(/^\/+/, '')}`;
};
