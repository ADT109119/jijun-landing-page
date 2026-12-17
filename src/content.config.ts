import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const docs = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/docs' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    locale: z.enum(['zh-TW', 'en']),
    docSlug: z.string(),
    category: z.enum(['guide', 'self-host', 'developers', 'support']),
    order: z.number(),
    badge: z.string().optional(),
    keywords: z.array(z.coerce.string()).default([]),
    sourceFile: z.string().optional(),
    updatedAt: z.string().optional(),
  }),
});

export const collections = { docs };
