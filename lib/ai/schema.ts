
// Zod validation schema for the search intent object
import { z } from "zod";

export const SearchIntentSchema = z.object({
  category: z.string().nullable(),
  color: z.string().nullable(),
  material: z.string().nullable(),
  fit: z.string().nullable(),
  styles: z.array(z.string()),
  maxPrice: z.number().nonnegative().nullable(),
  currency: z.string().nullable(),
  keywords: z.array(z.string()),
});

export type SearchIntent = z.infer<
  typeof SearchIntentSchema
>;
