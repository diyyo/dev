import { defineCollection, z } from 'astro:content';

const devlogCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string().min(1, 'Judul devlog wajib diisi'),
    pubDate: z.coerce.date(),
    project: z.string().min(1, 'Nama proyek wajib diisi'),
    version: z.string().min(1, 'Nomor versi wajib diisi'),
    status: z.enum(['Rilis', 'Beta', 'Alpha', 'Dalam Pengerjaan', 'Arsip']),
    summary: z.string().min(1, 'Ringkasan singkat wajib diisi'),
  }),
});

export const collections = {
  devlog: devlogCollection,
};
