# POZA WYKRESEM — niezależny magazyn o psychologii rynku

> Dawniej robocza nazwa CRYPTOMIND (repozytorium i adres workers.dev pozostały bez zmian).

Nowoczesny, statyczny portal po polsku zbudowany na Astro. Bez WordPressa, bez bazy danych i bez płatnego CMS. Wdrażany na Cloudflare Workers (static assets): https://pozawykresem.hiddennick24.workers.dev

## Co jest w projekcie

- responsywny layout dark premium;
- strona główna z wyróżnionym artykułem i sekcjami tematycznymi;
- kategorie: Psychologia rynku, Bitcoin i krypto, Mechanizmy rynku, Felietony;
- strony artykułów generowane z Markdown;
- SEO: title, description, canonical, sitemap, robots.txt i Open Graph basics;
- przykładowe artykuły oraz pola `xPosts` na propozycje postów do X (pole wewnętrzne — nie jest wyświetlane na stronie);
- szkic skryptu `scripts-generate-draft.mjs` do generowania szkiców AI (NIEAKTYWNY — workflow GitHub Actions nie jest jeszcze dodany).

## Uruchomienie lokalne

Wymagany Node.js 22.12+ (zalecany 24; wersja dla Cloudflare w pliku `.node-version`).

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

## Jak dodać artykuł (bez dotykania kodu)

1. Skopiuj `szablony/artykul.md` do `src/content/articles/`.
2. Nazwij plik tak, jak ma wyglądać adres: `inflacja-a-emocje.md` → `/artykuly/inflacja-a-emocje/`
   (małe litery, bez polskich znaków, myślniki). Po publikacji nie zmieniaj nazwy pliku.
3. Wypełnij pola na górze pliku (opisane w szablonie) i napisz tekst.
4. Ustaw `draft: false`, gdy tekst jest gotowy do publikacji.

Strona sama: doda tekst na stronę główną i do działu, pokaże dział w menu (jeśli był pusty),
utworzy strony tematów, policzy czas czytania i dobierze „Czytaj także”.
Jeśli pole jest wypełnione źle (np. nieistniejący dział albo temat), publikacja się zatrzyma z komunikatem — błąd nie trafi na stronę.

## Gdzie co się ustawia

| Co | Plik |
|---|---|
| Nazwa, hasła, misja, działy, menu, formy tekstów | `src/config/site.ts` |
| Lista tematów (tagów) | `src/config/tags.ts` |
| Adres strony (domena) | `astro.config.mjs` → `SITE_URL` |
| Przekierowania starych adresów | `public/_redirects` |
| Nagłówki: cache i bezpieczeństwo (CSP) | `public/_headers` — dodając zewnętrzną usługę (analityka, newsletter), dopisz jej adres do CSP |
| Wdrożenie na Cloudflare Workers | `wrangler.jsonc` |

### Adresy

- artykuł: `/artykuly/<nazwa-pliku>/`
- dział: `/kategoria/<slug>/` (np. `psychologia-rynku`, `makroekonomia`)
- strona zbiorcza z menu: `/dzial/rynki-i-gospodarka/`
- temat: `/temat/<klucz>/` (powstaje od 2 artykułów z tym tematem)

## Wdrożenie (historyczna instrukcja dla Cloudflare Pages — obecnie projekt działa na Workers)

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

## Automatyzacja AI — PLAN (jeszcze niewdrożona)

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

Nazwa serwisu: `SITE_NAME` w `src/config/site.ts`. Adres: `SITE_URL` w `astro.config.mjs` — canonical, sitemap i robots.txt generują się z niego automatycznie.
