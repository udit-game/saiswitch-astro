import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const products = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/products" }),
  // `image` is a real image asset (not a URL string), so Astro can generate
  // correctly sized, optimized variants and width/height attributes at build time.
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      shortName: z.string(),
      description: z.string(),
      image: image(),
      category: z.enum(["rotary", "toggle", "thermal", "precision", "industrial"]),
      features: z.array(z.string()),
      specs: z.record(z.string()).optional(),
      order: z.number().default(0),
    }),
});

export const collections = { products };
