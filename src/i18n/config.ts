export const defaultLocale = 'fr';
export const locales = [defaultLocale] as const;

export type Locale = (typeof locales)[number];
