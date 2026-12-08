import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Blog posts live in src/content/blog as Markdown files. Add a new .md file to publish a post.
const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    author: z.string().default('Dr. Manish Dighade'),
    draft: z.boolean().default(false),
    // A 40–60 word answer shown at the top. AI assistants and Google often quote it directly.
    summary: z.string().optional(),
    // Questions and answers shown at the end and marked up as FAQPage for search engines.
    faqs: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
    // The treatment page this guide supports, e.g. /dental-implants/basal-implants
    treatment: z.string().optional(),
    // Clinic YouTube videos shown under the article. id = YouTube video ID, title = English caption,
    // uploaded = the video's YouTube publish date (used in VideoObject structured data).
    videos: z.array(z.object({ id: z.string(), title: z.string(), uploaded: z.coerce.date() })).default([]),
  }),
});

export const collections = { blog };
