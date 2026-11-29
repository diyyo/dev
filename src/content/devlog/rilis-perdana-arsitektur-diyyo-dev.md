---
title: "Rilis Perdana diyyo/dev: Arsitektur Devlog Statis di Cloudflare Pages"
pubDate: 2026-11-30
project: "diyyo/dev"
version: "v1.0.0"
status: "Rilis"
summary: "Peluncuran portal developer log dan forum diskusi teknis berbasis Astro dengan arsitektur statis murni, zero-cost hosting di Cloudflare Pages, dan integrasi GitHub Discussions."
---

Portal **`diyyo/dev`** resmi diluncurkan sebagai pusat dokumentasi perjalanan pengembangan perangkat lunak, catatan rilis (*changelog*), serta ruang diskusi teknis terbuka bagi seluruh proyek di bawah naungan Diyyo Studio.

## Mengapa Arsitektur Statis Murni?

Kami merancang proyek ini dengan prinsip **zero server cost** dan **zero secret exposure**. Seluruh halaman dikompilasi menjadi HTML, CSS, dan aset statis pada saat *build* menggunakan **Astro**, lalu disajikan langsung melalui jaringan edge **Cloudflare Pages** pada domain utama `https://dev.diyyo.my.id`.

> Kesederhanaan arsitektur adalah fondasi keandalan jangka panjang: tanpa database yang perlu dirawat, tanpa server backend berbayar, dan tanpa kredensial sensitif di dalam repositori publik.

### Komponen Utama Sistem

| Lapisan | Teknologi | Peran |
| :--- | :--- | :--- |
| Framework | Astro (`output: 'static'`) | Generasi halaman statis & Content Collections |
| Styling | Vanilla CSS (Bento Grid) | Tema gelap kontras tinggi dengan sudut geometris tajam |
| Pencarian | Vanilla JavaScript | Filter proyek & pencarian langsung sisi klien |
| Forum Diskusi | Giscus + GitHub Discussions | Komentar publik terautentikasi GitHub |
| Hosting | Cloudflare Pages | Deployment otomatis dari repositori `diyyo/dev` |

## Konfigurasi Kanonis & Sitemap

Untuk memastikan seluruh rute, tag `<link rel="canonical">`, dan `sitemap-index.xml` mengarah langsung ke root domain utama tanpa subpath tambahan, `astro.config.mjs` dikonfigurasi secara eksplisit sebagai berikut:

```js
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://dev.diyyo.my.id',
  output: 'static',
  integrations: [sitemap()],
  markdown: {
    shikiConfig: {
      theme: 'github-dark-high-contrast',
      wrap: true,
    },
  },
});
```

## Langkah Selanjutnya

Pada pembaruan berikutnya, kami akan mulai mempublikasikan catatan rilis berkala untuk proyek-proyek aktif lainnya serta membuka kategori diskusi **Devlog** di GitHub Discussions agar masukan dari komunitas dapat langsung terhubung di bagian bawah setiap artikel.

Silakan gunakan kolom diskusi di bawah ini apabila Anda memiliki pertanyaan atau masukan terkait arsitektur `diyyo/dev`.
