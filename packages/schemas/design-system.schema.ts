import { z } from 'zod';

export const ColorTokenSchema = z.object({
  value: z.string(),
  description: z.string().optional(),
});

export const TypographySchema = z.object({
  fontFamily: z.string(),
  fontSize: z.string(),
  fontWeight: z.union([z.string(), z.number()]),
  lineHeight: z.string().optional(),
  letterSpacing: z.string().optional(),
});

export const DesignSystemSchema = z.object({
  version: z.string().default('1.0.0'),
  name: z.string().optional(),
  colors: z.record(z.string(), z.record(z.string(), ColorTokenSchema)),
  typography: z.record(z.string(), TypographySchema),
  spacing: z.record(z.string(), z.string()),
  borderRadius: z.record(z.string(), z.string()),
});

export type DesignSystem = z.infer<typeof DesignSystemSchema>;
export type ColorToken = z.infer<typeof ColorTokenSchema>;
export type Typography = z.infer<typeof TypographySchema>;
