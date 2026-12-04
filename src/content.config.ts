import { glob } from "astro/loaders";
import { defineCollection } from "astro:content";
import { z } from "astro/zod";

const blog = defineCollection({
    loader: glob({ pattern: "**/[^_]*.md", base: "./src/blog" }),
    schema: ({ image }) =>
        z.object({
            title: z.string(),
            pubDate: z.date(),
            description: z.string(),
            author: z.string(),
            image: image().optional(),
            tags: z.array(z.string()),
        }),
});

export const collections = { blog };
