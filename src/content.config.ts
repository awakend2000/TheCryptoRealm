import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { topicSlugs } from './data/topics';

const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    author: z.string().optional().default('The Crypto Realm'),
    draft: z.boolean().optional().default(false),
    // Share picture (1200x630 works best). A path like /images/my-article.jpg or a full https link.
    image: z.string().optional(),
    // YouTube video id that goes with the article. Its thumbnail is used when there is no image.
    video: z.string().optional(),
    topics: z.array(z.enum(topicSlugs)).optional().default([]),
  }),
});
export const collections = { articles };
