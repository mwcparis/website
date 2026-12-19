export const siteName = 'Modern Workplace Conference Paris';
export const siteDescription = 'A community gathering for the people shaping the modern workplace.';
export const base = `${import.meta.env.BASE_URL.replace(/\/+$/, '')}/`;
export const path = (slug = '') => `${base}${slug.replace(/^\/+/, '')}`;

export const navigation = [
  { label: 'Conference', href: 'conference/' },
  { label: 'Agenda', href: 'agenda/' },
  { label: 'Speakers', href: 'speakers/' },
  { label: 'Sponsors', href: 'sponsors/' },
  { label: 'Previous editions', href: 'previous-editions/' },
];
