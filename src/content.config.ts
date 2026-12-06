import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

/**
 * EVENTS — one Markdown file per event in src/content/events/.
 * Upcoming vs past is worked out automatically from `date`.
 */
const events = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/events' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    dateUnknown: z.boolean().default(false), // true: only the year is known, hide the exact day
    time: z.string().optional(), // e.g. "10:00 to 18:00"
    city: z.string(),
    venue: z.string().optional(),
    tag: z.string(), // Festival, Workshop, Conference...
    summary: z.string(),
    lede: z.string().optional(), // big intro sentence on the detail page
    image: z.string().optional(), // e.g. /images/your-photo.jpg
    registration: z.boolean().default(false),
    guests: z.array(z.object({ name: z.string(), role: z.string(), photo: z.string().optional() })).default([]),
    agenda: z.array(z.object({ time: z.string(), title: z.string(), detail: z.string().optional() })).default([]),
    gallery: z.array(z.string()).default([]),
  }),
});

/** BLOG — one Markdown file per article in src/content/blog/. */
const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    category: z.enum(['Essay', 'Poetry', 'Event report', 'Newsletter']),
    author: z.string(),
    authorRole: z.string().optional(),
    excerpt: z.string().optional(),
    cover: z.string().optional(),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

export const collections = { events, blog };
