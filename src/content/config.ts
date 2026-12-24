import { z, defineCollection } from "astro:content";

export const collections = {
  posts: defineCollection({
    type: "content",
    schema: ({ image }) =>
      z.object({
        title: z.string(),
        description: z.string(),
        publishedOn: z.date(),
        cover: image().optional(),
        coverAlt: z.string().optional(),
        draft: z.boolean().optional(),
      }),
  }),
};
