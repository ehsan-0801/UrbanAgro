import { z } from 'zod';

export const vendorProfileSchema = z.object({
  farmName: z.string().min(2),
  farmLocation: z.string().min(2),
  description: z.string().optional(),
});

export const updateVendorProfileSchema = vendorProfileSchema.partial();

export const manageVendorSchema = z.object({
  certificationStatus: z.enum(['PENDING', 'APPROVED', 'REJECTED']).optional(),
  userStatus: z.enum(['ACTIVE', 'INACTIVE', 'BLOCKED']).optional(),
});

export type VendorProfileInput = z.infer<typeof vendorProfileSchema>;
export type UpdateVendorProfileInput = z.infer<typeof updateVendorProfileSchema>;
export type ManageVendorInput = z.infer<typeof manageVendorSchema>;
