// ============================================================================
// POZA WYKRESEM — główna konfiguracja serwisu.
// Tu zmieniasz nazwę, hasła, działy (kategorie), menu i formy tekstów.
// Nowy dział = nowy wpis w CATEGORIES. Strona działu i pozycja w menu
// pojawią się automatycznie, gdy dział będzie miał pierwszy artykuł.
// ============================================================================

export const SITE_NAME = 'POZA WYKRESEM';
export const SITE_SLOGAN = 'Rynek to ludzie. Nie tylko liczby.';
export const SITE_SLOGAN_ALT = 'Myśl samodzielnie. Patrz poza wykres.';
export const SITE_TAGLINE = 'magazyn o psychologii rynku';
export const SITE_DESCRIPTION =
  'Niezależny magazyn analityczny o psychologii rynku, mechanizmach finansowych, zachowaniach inwestorów i gospodarce.';
export const SITE_MISSION = 'Zrozumieć rynek, zanim spróbujesz go przewidzieć.';

// --- Działy (kategorie) -----------------------------------------------------
// slug   = część adresu: /kategoria/<slug>/ — po publikacji NIE zmieniaj.
// name   = nazwa wpisywana w artykule w polu `category`.
// color  = kolor etykiety (violet, orange, blue, green, lime, light).
// includeFormat = dział pokazuje też teksty tej formy z innych działów.
export const CATEGORIES = [
  {
    slug: 'psychologia-rynku', name: 'Psychologia rynku', color: 'violet', icon: 'Ψ',
    description: 'Psychologia tłumu, FOMO i FUD, strach i chciwość, błędy poznawcze i emocje w decyzjach finansowych.',
  },
  {
    slug: 'mechanizmy-rynku', name: 'Mechanizmy rynku', color: 'blue', icon: '◈',
    description: 'Jak naprawdę działają rynki: podaż i popyt, płynność, spekulacja, bańki, cykle i przepływy kapitału.',
  },
  {
    slug: 'bitcoin-i-aktywa-cyfrowe', name: 'Bitcoin i aktywa cyfrowe', color: 'orange', icon: '₿',
    description: 'Bitcoin, kryptowaluty i tokenizacja w szerszym kontekście ekonomicznym i systemu finansowego.',
  },
  {
    slug: 'makroekonomia', name: 'Makroekonomia', color: 'lime', icon: '%',
    description: 'Inflacja, stopy procentowe, banki centralne, dług i kryzysy — i ich wpływ na rynki aktywów.',
  },
  {
    slug: 'decyzje-inwestycyjne', name: 'Decyzje inwestycyjne', color: 'light', icon: '±',
    description: 'Ryzyko, pułapki inwestowania, błędy decyzyjne i myślenie długoterminowe pod presją niepewności.',
  },
  {
    slug: 'felietony', name: 'Perspektywa i felietony', color: 'green', icon: '//', includeFormat: 'felieton',
    description: 'Autorskie komentarze, eseje i kwestionowanie popularnych narracji o rynkach i gospodarce.',
  },
] as const;

// --- Formy tekstów ------------------------------------------------------------
export const FORMATS = {
  analiza: 'Analiza',
  felieton: 'Felieton',
  esej: 'Esej',
  poradnik: 'Poradnik',
} as const;

// --- Menu ----------------------------------------------------------------------
// Pozycja menu zbiera jeden lub kilka działów. Jeśli zbiera kilka, powstaje
// strona zbiorcza /dzial/<hub>/. Pozycja jest ukryta, dopóki nie ma artykułów.
export const NAV = [
  { label: 'Psychologia', categories: ['psychologia-rynku'] },
  { label: 'Rynki i gospodarka', hub: 'rynki-i-gospodarka', categories: ['mechanizmy-rynku', 'makroekonomia'],
    description: 'Mechanizmy rynku i makroekonomia: co naprawdę porusza cenami aktywów.' },
  { label: 'Bitcoin i aktywa', categories: ['bitcoin-i-aktywa-cyfrowe'] },
  { label: 'Decyzje inwestycyjne', categories: ['decyzje-inwestycyjne'] },
  { label: 'Felietony', categories: ['felietony'] },
] as const;

// --- Typy i pomocnicze funkcje (nie trzeba edytować) ------------------------
export type Category = (typeof CATEGORIES)[number];
export type CategoryName = Category['name'];
export type CategorySlug = Category['slug'];
export type FormatKey = keyof typeof FORMATS;
export type NavItem = (typeof NAV)[number];

export const CATEGORY_NAMES = CATEGORIES.map((c) => c.name) as unknown as [CategoryName, ...CategoryName[]];
export const FORMAT_KEYS = Object.keys(FORMATS) as [FormatKey, ...FormatKey[]];

export function getCategory(name: string): Category {
  const category = CATEGORIES.find((c) => c.name === name);
  if (!category) throw new Error(`Nieznana kategoria: ${name}`);
  return category;
}
export function getCategoryBySlug(slug: string): Category {
  const category = CATEGORIES.find((c) => c.slug === slug);
  if (!category) throw new Error(`Nieznany slug kategorii: ${slug}`);
  return category;
}
export function navHref(item: NavItem): string {
  return 'hub' in item ? `/dzial/${item.hub}/` : `/kategoria/${item.categories[0]}/`;
}
