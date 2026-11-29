import { defineCollection, z } from 'astro:content';

const devlogCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string().min(1, 'Devlog title is required'),
    pubDate: z.coerce.date(),
    author: z.string().min(1, 'Author is required').default('Diyyo'),
    project: z.string().min(1, 'Project name is required'),
    version: z.string().min(1, 'Version number is required'),
    status: z.enum(['Released', 'Beta', 'Alpha', 'In Progress', 'Archived']),
    summary: z.string().min(1, 'Short summary is required'),
  }),
});

export const collections = {
  devlog: devlogCollection,
};
