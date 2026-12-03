// Wspólne funkcje do pobierania i łączenia artykułów. Strony korzystają tylko z nich.
import { getCollection, type CollectionEntry } from 'astro:content';
import { CATEGORIES, NAV, getCategory, type Category, type NavItem } from '../config/site';
import { TAGS, MIN_TAG_ARTICLES, type TagKey } from '../config/tags';

export type Article = CollectionEntry<'articles'>;

/** Wszystkie opublikowane artykuły, od najnowszego. Szkice (draft: true) widać tylko lokalnie. */
export async function getArticles(): Promise<Article[]> {
  const all = await getCollection('articles', (a) => import.meta.env.DEV || !a.data.draft);
  return all.sort((a, b) => b.data.publishedAt.valueOf() - a.data.publishedAt.valueOf());
}

/** Czy artykuł należy do działu (także przez formę, np. felieton z innego działu). */
export function inCategory(article: Article, cat: Category): boolean {
  if (article.data.category === cat.name) return true;
  return 'includeFormat' in cat && article.data.format === cat.includeFormat;
}

export function articlesInCategory(all: Article[], cat: Category): Article[] {
  return all.filter((a) => inCategory(a, cat));
}

export function navCategories(item: NavItem): Category[] {
  return item.categories.map((slug) => CATEGORIES.find((c) => c.slug === slug)!);
}

export function articlesInNav(all: Article[], item: NavItem): Article[] {
  const cats = navCategories(item);
  return all.filter((a) => cats.some((c) => inCategory(a, c)));
}

/** Pozycje menu, które mają co najmniej jeden artykuł. */
export function visibleNav(all: Article[]): NavItem[] {
  return NAV.filter((item) => articlesInNav(all, item).length > 0);
}

/** Czas czytania: z pola readTime albo liczony z treści (ok. 200 słów/min). */
export function readingTime(article: Article): string {
  if (article.data.readTime) return article.data.readTime;
  const words = (article.body ?? '').split(/\s+/).filter(Boolean).length;
  return `${Math.max(1, Math.round(words / 200))} min`;
}

/** Tematy, które mają własną stronę (min. MIN_TAG_ARTICLES artykuły). */
export function tagsWithPages(all: Article[]): Map<TagKey, Article[]> {
  const map = new Map<TagKey, Article[]>();
  for (const a of all) for (const t of a.data.tags) map.set(t, [...(map.get(t) ?? []), a]);
  for (const [t, list] of map) if (list.length < MIN_TAG_ARTICLES) map.delete(t);
  return map;
}

export function tagName(tag: TagKey): string {
  return TAGS[tag];
}

/** „Czytaj także”: wspólne tematy ważą najwięcej, potem ten sam dział, potem świeżość. */
export function relatedArticles(article: Article, all: Article[], limit = 3): Article[] {
  const cat = getCategory(article.data.category);
  return all
    .filter((a) => a.id !== article.id)
    .map((a) => ({
      a,
      score: a.data.tags.filter((t) => article.data.tags.includes(t)).length * 3 + (inCategory(a, cat) ? 2 : 0),
    }))
    .filter((x) => x.score > 0)
    .sort((x, y) => y.score - x.score || y.a.data.publishedAt.valueOf() - x.a.data.publishedAt.valueOf())
    .slice(0, limit)
    .map((x) => x.a);
}
