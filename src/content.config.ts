// Content collections. Each property is a folder in src/content/properties/
// holding details.md and its photos. How to add or change one:
// docs/adding-properties.md. Folders starting with "_" (the template) are ignored.
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { addressProblem, priceProblem } from './lib/property-rules';

const noAddress = (label: string) =>
  z.string().trim().min(1).superRefine((v, ctx) => {
    const problem = addressProblem(v);
    if (problem) ctx.addIssue({ code: 'custom', message: `${label} ${problem}. Use the area name only, never the address.` });
    if (priceProblem(v)) ctx.addIssue({ code: 'custom', message: `${label} mentions a price. Prices are not shown on the site.` });
  });

const properties = defineCollection({
  loader: glob({
    pattern: '[!_]*/details.md',
    base: './src/content/properties',
    // The folder name becomes the web address: /accommodation/<folder>/
    generateId: ({ entry }) => entry.split('/')[0]!,
  }),
  schema: ({ image }) =>
    z
      .object({
        name: noAddress('name'),
        area: noAddress('area'),
        type: z.enum(['Shared house', 'Self-contained flat', 'Studio', 'Other']),
        bedrooms: z.number().int().min(1).optional(),
        bathrooms: z.number().int().min(1).optional(),
        features: z.array(noAddress('A feature')).default([]),
        summary: noAddress('summary').pipe(z.string().max(200, 'summary must be 200 characters or fewer')),

        facts_checked_by: z.string().trim().optional(),
        published: z.boolean().default(false),

        photos: z
          .array(
            z.object({
              file: image(),
              description: noAddress('A photo description').pipe(
                z.string().min(15, 'Each photo description must say what the photo shows (15 characters or more)'),
              ),
              credit: z.string().trim().min(3, 'Each photo needs a credit, e.g. "Sea Shore Housing, own photo"'),
            }),
          )
          .default([]),
      })
      .strict() // unknown lines (for example a price) stop the build
      .superRefine((p, ctx) => {
        if (p.published && !p.facts_checked_by) {
          ctx.addIssue({
            code: 'custom',
            path: ['facts_checked_by'],
            message: 'A property can only be published once someone has checked its facts. Fill in facts_checked_by.',
          });
        }
        if (p.published && p.bedrooms === undefined) {
          ctx.addIssue({ code: 'custom', path: ['bedrooms'], message: 'A published property needs its number of bedrooms.' });
        }
        if (p.published && p.photos.length === 0) {
          ctx.addIssue({ code: 'custom', path: ['photos'], message: 'A published property needs at least one photo.' });
        }
      }),
});

export const collections = { properties };
