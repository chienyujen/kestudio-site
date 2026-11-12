 ---
description: "Use when working on KE Studio website — Astro components, blog posts, pages, layouts, styling, or content collections. Covers project conventions, Tailwind patterns, and blog schema."
applyTo: "src/**"
---

# KE Studio Site — 專案規範

## 技術棧

- **Astro v6** + **Tailwind CSS v4**（透過 Vite plugin，非 PostCSS）
- **MDX** for blog content、**TypeScript**、**pnpm**

## 語言

- 所有 UI 文字、Blog 內容使用**繁體中文（zh-TW）**
- HTML `lang="zh-TW"`
- 日期格式：`toLocaleDateString("zh-TW")`

## 專案結構

| 路徑 | 用途 |
|------|------|
| `src/components/*.astro` | 共用元件 |
| `src/layouts/BaseLayout.astro` | 所有頁面必須使用此 Layout |
| `src/pages/` | 頁面路由 |
| `src/content/blog/*.{md,mdx}` | Blog 文章 |
| `src/styles/global.css` | 全域樣式 |

## BaseLayout 使用

```astro
<BaseLayout
  title="頁面標題 — KE Studio"
  description="頁面描述"
  ogImage="/images/xxx.jpg"
>
```

## Blog Frontmatter Schema

```yaml
---
title: "文章標題"
description: "摘要描述"
pubDate: "YYYY-MM-DD"
author: "老安"           # 預設值
category: "程式設計"     # 程式設計 | 前端開發 | 網站開發
heroImage: "/images/xxx.jpg"  # optional
draft: false             # 預設值
---
```

## Styling 規範

- Brand navy：`#1a2e4a`（inline style，非 Tailwind arbitrary value）
- Accent 色：`text-red-600` / `hover:text-red-600`
- 主要容器：`max-w-6xl mx-auto px-4`
- 文章容器：`max-w-3xl mx-auto px-4 py-10`
- 頁面背景：`bg-white text-gray-800`

## Content Collections

使用 Astro v5+ 的 `glob` loader API（非舊版 `type: 'content'`）：

```ts
loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/blog" })
```

## 元件規範

- 優先使用 Astro component（`.astro`），避免引入不必要的客戶端 JS
- 需要互動時使用 Astro Islands（加 `client:load` 或 `client:visible`）
- 無互動的靜態內容不加任何 `client:` directive
