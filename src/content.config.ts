import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const text = z.string().optional().default('');

const caseStudies = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/case-studies' }),
  schema: z.object({
    title_en: z.string(),
    title_id: z.string(),
    description_en: text,
    description_id: text,
    industry_en: text,
    industry_id: text,
    year: z.coerce.string().optional().default(''),
    order: z.number().optional().default(99),
    featured: z.boolean().optional().default(false),
    draft: z.boolean().optional().default(false),
    lead_en: text, lead_id: text,
    context_en: text, context_id: text,
    assessment_en: text, assessment_id: text,
    findings_en: text, findings_id: text,
    recommendation_en: text, recommendation_id: text,
    implementation_en: text, implementation_id: text,
    outcome_en: text, outcome_id: text,
  }),
});

const updates = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/updates' }),
  schema: z.object({
    date: z.coerce.date(),
  }),
});

export const collections = { 'case-studies': caseStudies, updates };
