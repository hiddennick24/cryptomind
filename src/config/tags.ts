// ============================================================================
// Tematy (tagi) — łączą artykuły ponad działami.
// W artykule wpisujesz klucz (np. `fomo`), nie nazwę. Nowy temat = nowa linijka.
// Strona tematu /temat/<klucz>/ powstaje automatycznie, gdy temat ma
// co najmniej MIN_TAG_ARTICLES artykuły (żeby nie tworzyć pustych stron).
// ============================================================================

export const MIN_TAG_ARTICLES = 2;

export const TAGS = {
  // Psychologia
  'fomo': 'FOMO',
  'fud': 'FUD',
  'strach-i-chciwosc': 'Strach i chciwość',
  'emocje': 'Emocje',
  'psychologia-tlumu': 'Psychologia tłumu',
  'zachowania-stadne': 'Zachowania stadne',
  'bledy-poznawcze': 'Błędy poznawcze',
  'efekt-potwierdzenia': 'Efekt potwierdzenia',
  'awersja-do-strat': 'Awersja do strat',
  'utopione-koszty': 'Utopione koszty',
  // Rynek i mechanizmy
  'narracje-rynkowe': 'Narracje rynkowe',
  'spekulacja': 'Spekulacja',
  'banki-spekulacyjne': 'Bańki spekulacyjne',
  'cykle-rynkowe': 'Cykle rynkowe',
  'plynnosc': 'Płynność',
  'manipulacje': 'Manipulacje rynkowe',
  // Makro
  'inflacja': 'Inflacja',
  'stopy-procentowe': 'Stopy procentowe',
  'banki-centralne': 'Banki centralne',
  'recesja': 'Recesje i kryzysy',
  // Aktywa cyfrowe
  'bitcoin': 'Bitcoin',
  'tokenizacja': 'Tokenizacja',
  'adopcja-instytucjonalna': 'Adopcja instytucjonalna',
  // Decyzje
  'zarzadzanie-ryzykiem': 'Zarządzanie ryzykiem',
  'myslenie-dlugoterminowe': 'Myślenie długoterminowe',
} as const;

export type TagKey = keyof typeof TAGS;
export const TAG_KEYS = Object.keys(TAGS) as [TagKey, ...TagKey[]];
