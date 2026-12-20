import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const fields = {
  title: z.string(),
  description: z.string(),
};

export const collections = {
  projects: defineCollection({
    loader: glob({ pattern: '*.md', base: './src/content/projects' }),
    schema: z.object({
      ...fields,
      year: z.number().int().min(1000).max(9999),
      repository: z.string().optional(),
      asset: z.string().optional(),
      release: z.string().optional(),
    }),
  }),
  writing: defineCollection({
    loader: glob({ pattern: '*.md', base: './src/content/writing' }),
    schema: z.object({ ...fields, date: z.coerce.date() }),
  }),
};
