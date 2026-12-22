import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const scams = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/scams' }),
  schema: z.object({
    episode: z.number(),
    title: z.string(),
    pageTitle: z.string(),
    answer: z.string(),
    rightMove: z.string(),
    // "CA"/"AU" are accepted and stored as the full names the pages filter on.
    markets: z.array(z.enum(['US', 'UK', 'Canada', 'Australia', 'CA', 'AU'])).transform((m): string[] => m.map((x) => ({ CA: 'Canada', AU: 'Australia' })[x as string] ?? x)),
    videoId: z.string().optional(),
    videoShort: z.boolean().default(false),
    longVideoId: z.string().optional(),
    steps: z.array(z.string()).default([]),
    redFlags: z.array(z.string()).default([]),
    related: z.array(z.string()).default([]),
    sources: z.array(z.object({ label: z.string(), url: z.string() })).default([]),
    // When the guide's first video went public on YouTube (ISO date-time). Guides whose
    // videos come from src/data/videos.json get this from there instead.
    published: z.string().optional(),
    // Search-result description (120-155 characters). Optional; defaults to the answer.
    description: z.string().optional(),
    reviewed: z.string(),
  }),
});

export const collections = { scams };
