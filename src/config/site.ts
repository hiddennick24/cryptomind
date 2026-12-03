// Jedno źródło prawdy dla nazwy serwisu i kategorii.
// Dodanie nowej kategorii = nowy wpis w CATEGORIES (schemat, menu, strony kategorii i karty korzystają z tej listy).

export const SITE_NAME = 'POZA WYKRESEM';
export const SITE_TAGLINE = 'psychologia rynku krypto';
export const SITE_DESCRIPTION = 'Kryptowaluty bez szumu. Psychologia inwestowania, mechanizmy rynku i niezależne spojrzenie.';

export const CATEGORIES = [
  { name: 'Psychologia rynku', slug: 'psychologia-rynku', navLabel: 'Psychologia', color: 'violet', icon: 'Ψ',
    description: 'Emocje, błędy poznawcze i zachowania tłumu, które wpływają na decyzje inwestorów.' },
  { name: 'Bitcoin i krypto', slug: 'bitcoin-i-krypto', navLabel: 'Bitcoin', color: 'orange', icon: '₿',
    description: 'Bitcoin i rynek kryptowalut widziane przez pryzmat ludzi, narracji i mechanizmów.' },
  { name: 'Mechanizmy rynku', slug: 'mechanizmy-rynku', navLabel: 'Mechanizmy', color: 'blue', icon: '◈',
    description: 'Jak naprawdę działa rynek: płynność, cykle, bodźce i to, co porusza wykresami.' },
  { name: 'Felietony', slug: 'felietony', navLabel: 'Felietony', color: 'green', icon: '//',
    description: 'Felietony i komentarze: głos odrębny, poza głównym nurtem.' },
] as const;

export type CategoryName = (typeof CATEGORIES)[number]['name'];
export const CATEGORY_NAMES = CATEGORIES.map((c) => c.name) as unknown as [CategoryName, ...CategoryName[]];

export function getCategory(name: string) {
  const category = CATEGORIES.find((c) => c.name === name);
  if (!category) throw new Error(`Nieznana kategoria: ${name}`);
  return category;
}
