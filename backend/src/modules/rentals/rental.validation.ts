import { z } from 'zod';

export const rentalSpaceSchema = z.object({
  location: z.string().min(2),
  size: z.string().min(1),
  price: z.number().positive(),
  description: z.string().optional(),
  isAvailable: z.boolean().optional(),
});

export const updateRentalSpaceSchema = rentalSpaceSchema.partial();

export const bookRentalSchema = z
  .object({
    startDate: z.coerce.date(),
    endDate: z.coerce.date(),
  })
  .refine((data) => data.endDate > data.startDate, {
    message: 'End date must be after start date',
    path: ['endDate'],
  });

export type RentalSpaceInput = z.infer<typeof rentalSpaceSchema>;
export type UpdateRentalSpaceInput = z.infer<typeof updateRentalSpaceSchema>;
export type BookRentalInput = z.infer<typeof bookRentalSchema>;
