---
title: "Inaugural Release of diyyo/dev: Static Devlog Architecture on Cloudflare Pages"
pubDate: 2026-11-30
project: "diyyo/dev"
version: "v1.0.0"
status: "Released"
summary: "Launch of the official developer log and open technical forum powered by Astro, pure static architecture on Cloudflare Pages, and GitHub Discussions integration."
---

The **`diyyo/dev`** portal is officially live as our central hub for software engineering notes, release changelogs, and open technical discussions across all Diyyo White Studio projects.

## Why Pure Static Architecture?

We designed this project around **zero server cost** and **zero secret exposure**. Every page is pre-rendered into static HTML, CSS, and assets at build time with **Astro**, then served globally from **Cloudflare Pages** at `https://dev.diyyo.my.id`.

> Architectural simplicity is the foundation of long-term reliability: no database to maintain, no paid backend servers, and no sensitive credentials stored in a public repository.

### Core Stack Overview

| Layer | Technology | Role |
| :--- | :--- | :--- |
| Framework | Astro (`output: 'static'`) | Static site generation & validated Content Collections |
| Styling | Vanilla CSS (diyyo White) | High-contrast white canvas with crimson `#d40000` accents & sharp `0px` geometry |
| Search & Filter | Vanilla JavaScript | Instant client-side search & project category filtering |
| Discussion Forum | Giscus + GitHub Discussions | Public technical threads authenticated via GitHub |
| Hosting | Cloudflare Pages | Automated static deployment from `diyyo/dev` |

## Canonical & Sitemap Configuration

To ensure all routes, `<link rel="canonical">` tags, and `/sitemap-index.xml` resolve directly from the root domain without any subpath prefix, `astro.config.mjs` is configured explicitly:

```js
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://dev.diyyo.my.id',
  output: 'static',
  markdown: {
    shikiConfig: {
      theme: 'github-dark-high-contrast',
      wrap: true,
    },
  },
});
```

## What's Next

In upcoming updates, we will publish regular engineering notes for active projects and use the **Developer Log** category in GitHub Discussions so community feedback connects directly at the bottom of every post.

Feel free to leave a comment or question below regarding the `diyyo/dev` architecture.
