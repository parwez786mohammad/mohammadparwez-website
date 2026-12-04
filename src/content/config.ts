import { defineCollection, z } from 'astro:content';

const blog = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.date(),
    updatedDate: z.date().optional(),
    heroImage: z.string().optional(),
    category: z.enum([
      'Leadership',
      'Project Management',
      'Warehouse Automation',
      'Digital Transformation',
      'AI',
      'Toastmasters',
      'Personal Growth',
    ]),
    tags: z.array(z.string()).default([]),
    readingTime: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

const projects = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    category: z.string(),
    caseStudyType: z.enum([
      'Asset Tracking',
      'RFID',
      'Warehouse Automation',
      'Government',
      'Digital Transformation',
      'Retail & AI',
    ]),
    status: z.enum(['Completed', 'In Progress', 'Ongoing']).default('Completed'),
    period: z.string().optional(),
    client: z.string().optional(),
    heroImage: z.string().optional(),
    gallery: z.array(z.string()).default([]),
    architectureDiagram: z.string().optional(),
    technologies: z.array(z.string()).default([]),
    businessProblem: z.string().optional(),
    myRole: z.string().optional(),
    solution: z.string().optional(),
    challenges: z.array(z.string()).default([]),
    outcomes: z.array(z.string()).default([]),
    keyLearnings: z.array(z.string()).default([]),
    featured: z.boolean().default(false),
    order: z.number().default(99),
  }),
});

const testimonials = defineCollection({
  type: 'data',
  schema: z.object({
    name: z.string(),
    role: z.string(),
    organization: z.string().optional(),
    category: z.enum(['Colleague', 'College Friend', 'Customer', 'Manager', 'Team Member', 'Student', 'Mentor', 'Toastmaster']),
    quote: z.string(),
    avatar: z.string().optional(),
    linkedinUrl: z.string().optional(),
    dateAdded: z.coerce.date(),
  }),
});

const resources = defineCollection({
  type: 'data',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    category: z.string(),
    fileType: z.string(),
    fileUrl: z.string(),
    icon: z.string().optional(),
  }),
});

const speeches = defineCollection({
  type: 'data',
  schema: z.object({
    pathwayLevel: z.number().int().min(1).max(5),
    projectNumber: z.number().int().optional(),
    // For projects with several parts (e.g. Level 1 Project 4); matches `parts` in src/lib/toastmasters.ts
    part: z.number().int().optional(),
    projectName: z.string(),
    speechTitle: z.string().optional(),
    status: z.enum(['Completed', 'Upcoming']).default('Completed'),
    date: z.coerce.date().optional(),
    eventClub: z.string().optional(),
    videoUrl: z.string().optional(),
    blogUrl: z.string().optional(),
    award: z.string().optional(),
    role: z.string().optional(),
  }),
});

export const collections = { blog, projects, testimonials, resources, speeches };
