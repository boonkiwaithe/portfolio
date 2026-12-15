import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * One file in src/content/work/ = one piece of work.
 * The layout is generated from these files; adding work never means editing layout code.
 */
const video = z.object({
  /** Short label shown on multi-video items, e.g. "9:16 cut" or a spot name. */
  label: z.string().optional(),
  /** Where the video is hosted. Leave id empty until it is uploaded. */
  provider: z.enum(['vimeo', 'youtube', 'stream']),
  id: z.string().default(''),
  aspect: z.enum(['16:9', '9:16', '1:1', '4:5']).default('16:9'),
  /** Second of the video to use as its thumbnail (Stream only). */
  thumb: z.number().optional(),
});

const work = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/work' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      client: z.string(),
      /** One line on what the client is, for lesser-known brands (shown on the project page). */
      clientAbout: z.string().optional(),
      /** Who you made it for/through, e.g. "Mascamedia for Colossal Media". */
      agency: z.string().optional(),
      year: z.string(),
      roles: z.array(z.string()),
      /** selected = large tile + its own page · more = small tile · credit = line in the credits list */
      tier: z.enum(['selected', 'more', 'credit']),
      /** Editing work is grouped by category on the Work page. */
      category: z.enum(['campaign', 'tech', 'education', 'events', 'social']).optional(),
      /** Sort order within its tier (lower first). */
      order: z.number().default(100),
      /** First video is the main one. */
      videos: z.array(video).default([]),
      /** Optional poster still; without it the host's thumbnail (or a placeholder) is used. */
      poster: image().optional(),
      /** Optional short muted loop (MP4 URL) shown when the project is hovered in the index. */
      preview: z.string().optional(),
      /** Short line shown under the title in the index. */
      tagline: z.string().optional(),
      summary: z.string().optional(),
      draft: z.boolean().default(false),
      /** Spanish copy for /es. Anything left out falls back to the English. */
      es: z
        .object({
          title: z.string().optional(),
          clientAbout: z.string().optional(),
          tagline: z.string().optional(),
          summary: z.string().optional(),
          /** One per video, in the same order as `videos`. */
          labels: z.array(z.string()).optional(),
          /** Plain paragraphs separated by a blank line. */
          body: z.string().optional(),
        })
        .optional(),
    }),
});

export const collections = { work };
