# CRYPTOMIND — blog o krypto i psychologii rynku

Nowoczesny, statyczny portal po polsku zbudowany na Astro. Bez WordPressa, bez bazy danych i bez płatnego CMS. Gotowy do wdrożenia na Cloudflare Pages.

## Co jest w projekcie

- responsywny layout dark premium;
- strona główna z wyróżnionym artykułem i sekcjami tematycznymi;
- kategorie: Psychologia rynku, Bitcoin i krypto, Mechanizmy rynku, Felietony;
- strony artykułów generowane z Markdown;
- SEO: title, description, canonical, sitemap, robots.txt i Open Graph basics;
- przykładowe artykuły oraz pola `xPosts` na propozycje postów do X;
- workflow GitHub Actions, który może co noc tworzyć szkic artykułu i 8 propozycji postów X, a następnie otwiera PR do ręcznej akceptacji.

## Uruchomienie lokalne

Wymagany Node.js 20.3+ (zalecany 22).

```bash
npm install
npm run dev
```

Otwórz adres pokazany przez Astro (zwykle http://localhost:4321).

Test produkcyjny:

```bash
npm run build
npm run preview
```

## Dodawanie artykułu ręcznie

Dodaj plik Markdown do `src/content/articles/`, np. `nowy-tekst.md`:

```yaml
---
title: "Tytuł artykułu"
description: "Opis do wyników wyszukiwania, najlepiej do 160 znaków."
category: "Psychologia rynku"
publishedAt: 2026-12-03
readTime: "5 min"
featured: false
xPosts:
  - "Propozycja krótkiego wpisu na X."
sources:
  - "https://example.com/źródło"
---

Treść artykułu w Markdown...
```

Dozwolone kategorie: `Psychologia rynku`, `Bitcoin i krypto`, `Mechanizmy rynku`, `Felietony`.

## Darmowe wdrożenie na Cloudflare Pages

1. Utwórz konto Cloudflare: https://dash.cloudflare.com/sign-up
2. Utwórz repozytorium na GitHub i wgraj zawartość tego folderu.
3. W Cloudflare wybierz **Workers & Pages → Create → Pages → Connect to Git**.
4. Wybierz repozytorium.
5. Ustaw:
   - Framework preset: Astro (jeśli dostępny; w innym razie None)
   - Build command: `npm run build`
   - Build output directory: `dist`
   - Node version: `22` (ustaw zmienną środowiskową `NODE_VERSION=22`, jeśli panel jej wymaga)
6. Kliknij Deploy. Po wdrożeniu otrzymasz adres w domenie `*.pages.dev`.

Przy kolejnych zmianach w repozytorium Cloudflare automatycznie przebuduje i opublikuje stronę.

## Automatyzacja AI — od początku, ale z kontrolą redakcyjną

Workflow `.github/workflows/ai-draft.yml` uruchamia się codziennie o 22:15 UTC (zimą 23:15 w Polsce; latem 00:15). Możesz zmienić cron na własną godzinę.

Aby go włączyć:

1. Wgraj projekt do publicznego repozytorium GitHub (GitHub Actions ma darmowe minuty dla publicznych repozytoriów; prywatne mają limity planu).
2. W repozytorium przejdź do **Settings → Secrets and variables → Actions → New repository secret**.
3. Dodaj `OPENAI_API_KEY` z kluczem API.
4. Workflow używa modelu `gpt-6-luna`; można zmienić `OPENAI_MODEL` w pliku workflow na model dostępny na Twoim koncie.
5. Co noc agent przygotuje artykuł i 3 propozycje postów X, a następnie otworzy Pull Request. Sprawdź treść, datę, źródła i twierdzenia, a dopiero potem scal PR — wtedy Cloudflare opublikuje artykuł.

**Koszty:** Cloudflare Pages i GitHub Actions dla publicznych repozytoriów mogą działać w darmowych limitach. Użycie OpenAI API jest rozliczane osobno według zużycia tokenów. Samo posiadanie ChatGPT nie oznacza darmowego dostępu do API. Domena własna (np. `.pl`) zwykle kosztuje; bezpłatnie można użyć `*.pages.dev`.

## Bezpieczeństwo i jakość

- Nigdy nie umieszczaj kluczy API w kodzie ani w repozytorium. Używaj GitHub Secrets.
- Szkice AI nie są automatycznie publikowane. PR wymaga przeglądu i scalenia.
- Nie publikuj cen, danych rynkowych, cytatów ani newsów bez sprawdzenia źródła i daty.
- Artykuły są edukacyjne, nie stanowią rekomendacji inwestycyjnych.

## Zmiana nazwy i domeny

Robocza nazwa to CRYPTOMIND. Przed publicznym uruchomieniem sprawdź dostępność nazwy i domeny oraz zmień `site` w `astro.config.mjs` na docelowy adres. Zaktualizuj też adres w `src/pages/robots.txt.ts`.
