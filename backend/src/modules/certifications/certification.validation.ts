import { z } from 'zod';

export const certificationSchema = z.object({
  certifyingAgency: z.string().min(2),
  certificationDate: z.coerce.date(),
  expiryDate: z.coerce.date().optional(),
  documentUrl: z.string().url().optional(),
});

export const updateCertificationStatusSchema = z.object({
  status: z.enum(['APPROVED', 'REJECTED', 'PENDING']),
});

export type CertificationInput = z.infer<typeof certificationSchema>;
export type UpdateCertificationStatusInput = z.infer<
  typeof updateCertificationStatusSchema
>;
