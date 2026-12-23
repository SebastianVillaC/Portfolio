import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { glob } from "astro/loaders";

const projects = defineCollection({
  loader: glob({
    pattern: "**/*.{md,mdx}",
    base: "./src/content/projects",
  }),
  schema: ({ image }) =>
    z.object({
      lang: z.enum(["es", "en"]),
      title: z.string(),
      description: z.string(),
      tech: z.array(z.string()),
      cardTech: z.array(z.string()).optional(),
      category: z.enum(["cybersecurity", "backend", "fullstack", "tools"]).default("fullstack"),
      featured: z.boolean().default(true),
      order: z.number().default(99),
      period: z.string().optional(),
      role: z.string().optional(),
      highlights: z.array(z.string()).optional(),
      securityFeatures: z.array(z.string()).optional(),
      privateRepo: z.boolean().optional(),
      github: z.string().nullable().optional(),
      demo: z.string().optional().nullable(),
      diagrams: z.array(z.object({
        src: z.string(),
        group: z.string().optional(),
        preview: z.string().optional(),
        title: z.string(),
        alt: z.string(),
        caption: z.string(),
      })).optional(),
      image: image().optional(),
    }),
});

const certifications = defineCollection({
  loader: glob({
    pattern: "**/*.{md,mdx}",
    base: "./src/content/certifications",
  }),
  schema: z.object({
    lang: z.enum(["es", "en"]),
    title: z.string(),
    issuer: z.string(),
    year: z.number(),
    date: z.string().optional(),
    hours: z.number().optional(),
    url: z.string().optional().nullable(),
  }),
});

const stack = defineCollection({
  loader: glob({
    pattern: "**/*.{md,mdx}",
    base: "./src/content/stack",
  }),
  schema: z.object({
    lang: z.enum(["es", "en"]),
    title: z.string(),
    icon: z.string(),
    order: z.number().default(99),
    skills: z.array(z.string()),
  }),
});

const blog = defineCollection({
  loader: glob({
    pattern: "**/*.{md,mdx}",
    base: "./src/content/blog",
  }),
  schema: z.object({
    lang: z.enum(["es", "en"]),
    title: z.string(),
    description: z.string(),
    publishDate: z.string(),
    tags: z.array(z.string()),
    category: z.string(),
    readingTime: z.string().default("5 min"),
    author: z.string().default("Sebastian Villa"),
  }),
});

const month = z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/, "Use YYYY-MM");

const timeline = defineCollection({
  loader: glob({
    pattern: "**/*.{md,mdx}",
    base: "./src/content/timeline",
  }),
  schema: z.object({
    lang: z.enum(["es", "en"]),
    type: z.enum(["experience", "education"]),
    title: z.string(),
    organization: z.string(),
    location: z.string(),
    period: z.string(),
    start: month,
    end: month.nullable(),
    role: z.string().optional(),
    status: z.string().optional(),
    summary: z.string(),
    responsibilities: z.array(z.string()).default([]),
    contributions: z.array(z.string()).default([]),
    tech: z.array(z.string()).default([]),
    areas: z.array(z.string()).default([]),
    relatedProjects: z.array(z.string()).default([]),
    links: z.array(z.object({ label: z.string(), url: z.string() })).default([]),
  }),
});

export const collections = {
  projects,
  certifications,
  stack,
  blog,
  timeline,
};