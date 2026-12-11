import { z } from 'zod';

export const productSchema = z.object({
  name: z.string().min(2),
  description: z.string().min(5),
  price: z.number().positive(),
  category: z.string().min(2),
  availableQuantity: z.number().int().min(0),
  imageUrl: z.string().url().optional(),
});

export const updateProductSchema = productSchema.partial().extend({
  certificationStatus: z.enum(['PENDING', 'APPROVED', 'REJECTED']).optional(),
});

export type ProductInput = z.infer<typeof productSchema>;
export type UpdateProductInput = z.infer<typeof updateProductSchema>;
