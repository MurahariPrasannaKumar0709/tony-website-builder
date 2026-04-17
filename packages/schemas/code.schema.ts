import { z } from 'zod';

export const CodeGenerationSchema = z.object({
  componentId: z.string().optional(),
  language: z.enum(['typescript', 'javascript', 'css', 'html']),
  framework: z.enum(['react', 'vue', 'svelte', 'vanilla']).default('react'),
  code: z.string(),
  dependencies: z.record(z.string(), z.string()).optional(),
});

export type CodeGeneration = z.infer<typeof CodeGenerationSchema>;
