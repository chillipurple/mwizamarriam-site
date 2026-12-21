import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Updates: short dated milestones (100-200 words, one photograph, a source link). Newest first on /updates/.
const updates = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/updates' }),
  schema: ({ image }) => z.object({
    title: z.string(),
    date: z.coerce.date(),
    dateLabel: z.string().optional(),          // e.g. "2025" when only the year is known
    summary: z.string(),
    image: image().optional(),
    imageAlt: z.string().default(''),
    source: z.object({ label: z.string(), href: z.string().url() }).optional(),
    draft: z.boolean().default(false),         // true: kept out of the build until the facts are confirmed
  }),
});
export const collections = { updates };
