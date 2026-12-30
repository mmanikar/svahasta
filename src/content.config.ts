import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const writing = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/writing' }),
  schema: z
    .object({
      title: z.string(),
      description: z.string(),
      date: z.coerce.date(),
      // The day the author last checked the whole post.
      reviewed: z.coerce.date().optional(),
      draft: z.boolean().default(false),
    })
    .refine((p) => p.draft || p.reviewed, {
      message: 'A published post needs a `reviewed` date. Add one, or set `draft: true`.',
    }),
});

export const collections = { writing };
