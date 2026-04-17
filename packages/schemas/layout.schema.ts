import { z } from 'zod';
import { ComponentInstanceSchema } from './component.schema';

export const PageLayoutSchema = z.object({
  id: z.string().uuid().optional(),
  path: z.string().default('/'),
  title: z.string(),
  description: z.string().optional(),
  components: z.array(ComponentInstanceSchema), // Ordered list of components that make up the page
  seo: z.object({
    metaTitle: z.string().optional(),
    metaDescription: z.string().optional(),
    ogImage: z.string().url().optional(),
  }).optional()
});

export type PageLayout = z.infer<typeof PageLayoutSchema>;
