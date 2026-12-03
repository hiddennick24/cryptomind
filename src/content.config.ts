import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(), description: z.string(), category: z.enum(['Psychologia rynku','Bitcoin i krypto','Mechanizmy rynku','Felietony']),
    publishedAt: z.coerce.date(), readTime: z.string().default('5 min'), featured: z.boolean().default(false),
    cover: z.string().optional(), author: z.string().default('Redakcja CRYPTOMIND'),
    xPosts: z.array(z.string()).default([]), sources: z.array(z.string()).default([])
  })
});
export const collections = { articles };
