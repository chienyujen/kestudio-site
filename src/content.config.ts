import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const blog = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/blog" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    author: z.string().default("老安"),
    category: z.string().default("程式設計"),
    additionalCategories: z.array(z.string()).default([]),
    heroImage: z.string().optional(),
    heroImageAlt: z.string().optional(),
    heroImageInContent: z.boolean().default(false),
    sourceUrl: z.url().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog };
