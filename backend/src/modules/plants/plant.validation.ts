import { z } from 'zod';

export const plantSchema = z.object({
  rentalId: z.string().uuid(),
  plantName: z.string().min(2),
  plantType: z.string().min(2),
  plantedDate: z.coerce.date(),
  healthStatus: z.string().min(2).optional(),
  growthStage: z.string().min(2).optional(),
  harvestDate: z.coerce.date().optional(),
  notes: z.string().optional(),
});

export const updatePlantSchema = plantSchema.omit({ rentalId: true }).partial();

export type PlantInput = z.infer<typeof plantSchema>;
export type UpdatePlantInput = z.infer<typeof updatePlantSchema>;
