import { z } from 'zod';

export const communityPostSchema = z.object({
  postContent: z.string().min(3),
});

export const updateCommunityPostSchema = communityPostSchema.partial();

export type CommunityPostInput = z.infer<typeof communityPostSchema>;
export type UpdateCommunityPostInput = z.infer<typeof updateCommunityPostSchema>;
