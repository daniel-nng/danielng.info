import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Project cards on and-thoughts.html: a short "what is it" summary per project.
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    image: z.string(),
    imageAlt: z.string(),
    // Shown only on the dev site (the dev workflow builds with PUBLIC_SHOW_DEV_ONLY=true) and in `npm run dev`.
    devOnly: z.boolean().default(false),
  }),
});

// Long-form posts: a preview card on and-thoughts.html, full text at /thoughts/<id>.html.
const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    // Shown in place of the description, under the title on the post page and on its card.
    quote: z.string().optional(),
    date: z.coerce.date(),
    // Drafts render in `npm run dev` only and are left out of every build.
    draft: z.boolean().default(false),
  }),
});

export const collections = { projects, posts };
