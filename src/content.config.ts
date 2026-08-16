import {
  defineCollection,
  reference,
} from "astro:content";

import { glob } from "astro/loaders";
import { z } from "astro/zod";


/* =========================================================
   RESEARCH
========================================================= */

const research = defineCollection({
  loader: glob({
    base: "./src/content/research",
    pattern: "**/*.{md,mdx}",
  }),

  schema: z.object({
    number: z.string(),

    title: z.string(),

    description: z.string(),

    published: z.coerce.date(),

    updated: z.coerce.date().optional(),

    family: z.string().optional(),

    type: z.enum([
      "Malware Analysis",
      "Threat Research",
      "Reverse Engineering",
      "Detection Research",
    ]),

    architecture: z.string().optional(),

    platform: z.string().default("Windows"),

    tags: z.array(z.string()).default([]),

    featured: z.boolean().default(false),

    draft: z.boolean().default(false),

    github: z.string().url().optional(),
  }),
});


/* =========================================================
   TOOLS
========================================================= */

const tools = defineCollection({
  loader: glob({
    base: "./src/content/tools",
    pattern: "**/*.{md,mdx}",
  }),

  schema: z.object({
    name: z.string(),

    description: z.string(),

    released: z.coerce.date(),

    updated: z.coerce.date().optional(),

    category: z.enum([
      "Config Extractor",
      "Decoder",
      "Deobfuscator",
      "Reverse Engineering",
      "Detection",
      "Analysis Helper",
      "Other",
    ]),

    language: z.string(),

    version: z.string().optional(),

    status: z
      .enum([
        "Stable",
        "Experimental",
        "Archived",
      ])
      .default("Stable"),

    github: z.string().url(),

    tags: z.array(z.string()).default([]),

    relatedResearch: z
      .array(reference("research"))
      .default([]),

    featured: z.boolean().default(false),

    draft: z.boolean().default(false),
  }),
});


export const collections = {
  research,
  tools,
};