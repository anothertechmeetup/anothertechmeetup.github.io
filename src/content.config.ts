import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Upcoming seasonal meetups. One Markdown file per gathering.
 * Leave `date` and `venue` out until they are confirmed: the site then shows
 * "Date TBD" rather than guessing.
 */
const meetups = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/meetups' }),
  schema: z.object({
    season: z.enum(['Spring', 'Summer', 'Fall']),
    year: z.number().int(),
    /** Used only to sort the seasons within a year. */
    order: z.number().int(),
    date: z.coerce.date().optional(),
    venue: z.string().optional(),
    address: z.string().optional(),
    rsvpUrl: z.url().optional(),
  }),
});

/**
 * Historical events. One Markdown file per event, with the description in the
 * body. Every field except the title is optional, so an entry only ever states
 * what has been verified against an original post.
 */
const archive = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/archive' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      /** Exact date, when known. */
      date: z.coerce.date().optional(),
      /** Shown instead of `date` when only an approximate date is known, e.g. "Fall 2023". */
      dateText: z.string().optional(),
      /** Used for ordering when there is no exact date (YYYY-MM or YYYY-MM-DD). */
      sortDate: z.coerce.date().optional(),
      /** As the original post gave it, e.g. "7:00 PM". */
      time: z.string().optional(),
      venue: z.string().optional(),
      address: z.string().optional(),
      speakers: z
        .array(z.object({ name: z.string(), role: z.string().optional(), url: z.url().optional() }))
        .default([]),
      topics: z.array(z.string()).default([]),
      images: z
        .array(
          z.object({
            src: image(),
            alt: z.string(),
            caption: z.string().optional(),
            kind: z.enum(['photo', 'graphic']).default('photo'),
          }),
        )
        .default([]),
      /** Links to the original posts this entry was verified against. */
      sources: z.array(z.url()).default([]),
      /** Notes for maintainers, such as what could not be verified. Never shown on the site. */
      notes: z.string().optional(),
    }),
});

export const collections = { meetups, archive };
