import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { CATEGORY_NAMES, SITE_NAME } from './config/site';
const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(), description: z.string(), category: z.enum(CATEGORY_NAMES),
    publishedAt: z.coerce.date(), readTime: z.string().default('5 min'), featured: z.boolean().default(false),
    cover: z.string().optional(), author: z.string().default(`Redakcja ${SITE_NAME}`),
    // xPosts: wewnętrzne propozycje wpisów do X — przechowywane w pliku, NIE są wyświetlane na stronie.
    xPosts: z.array(z.string()).default([]), sources: z.array(z.string()).default([])
  })
});
export const collections = { articles };
