// Kanał RSS — nowe artykuły dla czytników RSS, agregatorów i przyszłych automatyzacji (np. postów na X).
import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { SITE_NAME, SITE_DESCRIPTION } from '../config/site';
import { getArticles, tagName } from '../lib/articles';

export async function GET(context: APIContext) {
  const articles = await getArticles();
  return rss({
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
    site: context.site!,
    items: articles.map((a) => ({
      title: a.data.title,
      description: a.data.description,
      pubDate: a.data.publishedAt,
      link: `/artykuly/${a.id}/`,
      categories: [a.data.category, ...a.data.tags.map((t) => tagName(t))],
    })),
    customData: '<language>pl-pl</language>',
  });
}
