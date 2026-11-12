---
title: "Astro 靜態網站快速上手指南"
description: "Astro 是一個以內容為優先的靜態網站框架，本文帶你快速了解如何用 Astro 建立高效能網站。"
pubDate: "2024-07-01"
author: "老安"
category: "網站開發"
heroImage: "/images/tint_page_keyboard.jpg"
---

## 為什麼選擇 Astro？

Astro 是一個現代化的靜態網站生成器，它最大的特點是 **零 JavaScript 預設**。  
只要你不需要互動，頁面就不會送出任何 JS，讓網站速度極快。

## 快速建立專案

```bash
npm create astro@latest
cd my-astro-site
npm run dev
```

## 元件語法（.astro）

Astro 的元件有獨特的語法，上面是 frontmatter（執行在 Node.js），下面是 HTML 模板：

```astro
---
const greeting = "Hello, World!";
---
<h1>{greeting}</h1>
```

## Content Collections

Content Collections 是 Astro 管理 Markdown 文章的官方方案，支援 Zod schema 驗證：

```typescript
import { defineCollection, z } from 'astro:content';

const blog = defineCollection({
  schema: z.object({
    title: z.string(),
    pubDate: z.date(),
  }),
});

export const collections = { blog };
```

## 部署

Astro 支援靜態輸出，可以直接部署到：

- Netlify
- Vercel
- GitHub Pages
- Cloudflare Pages

```bash
npm run build
```

執行後 `dist/` 資料夾內就是靜態網站的所有檔案，直接上傳即可！
