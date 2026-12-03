// Dane strukturalne (schema.org) — pomagają Google zrozumieć, czym jest strona.
import { SITE_NAME, SITE_DESCRIPTION } from '../config/site';

export const DEFAULT_OG_IMAGE = '/og-default.jpg';
export const DEFAULT_OG_IMAGE_ALT = `${SITE_NAME} — Rynek to ludzie. Nie tylko liczby.`;
const MAX_TITLE_WITH_SUFFIX = 65;

/** Tytuł w karcie przeglądarki i w Google: z nazwą serwisu, jeśli się zmieści. */
export function documentTitle(title: string | undefined, tagline: string): string {
  if (!title) return `${SITE_NAME} — ${tagline}`;
  const full = `${title} — ${SITE_NAME}`;
  return full.length <= MAX_TITLE_WITH_SUFFIX ? full : title;
}

export function abs(path: string, site: URL | undefined): string {
  return new URL(path, site).href;
}

export function organization(site: URL | undefined) {
  return {
    '@type': 'Organization',
    '@id': abs('/#organizacja', site),
    name: SITE_NAME,
    url: abs('/', site),
    logo: { '@type': 'ImageObject', url: abs('/logo-512.png', site), width: 512, height: 512 },
  };
}

export function website(site: URL | undefined) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      organization(site),
      {
        '@type': 'WebSite',
        '@id': abs('/#serwis', site),
        name: SITE_NAME,
        description: SITE_DESCRIPTION,
        url: abs('/', site),
        inLanguage: 'pl-PL',
        publisher: { '@id': abs('/#organizacja', site) },
      },
    ],
  };
}

/** Okruszki: [['Strona główna','/'], ['Dział','/kategoria/x/'], ['Tytuł']] — ostatni bez adresu. */
export function breadcrumbs(items: [string, string?][], site: URL | undefined) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map(([name, path], i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name,
      ...(path ? { item: abs(path, site) } : {}),
    })),
  };
}
