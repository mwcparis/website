export const defaultLocale = 'fr';
export const locales = [defaultLocale, 'en'] as const;

export type Locale = (typeof locales)[number];
