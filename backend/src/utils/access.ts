import prisma from '../config/prisma';
import { AppError } from './errors';

export const getVendorProfileForUser = async (userId: string) => {
  const vendor = await prisma.vendorProfile.findUnique({
    where: { userId },
  });

  if (!vendor) {
    throw new AppError('Vendor profile not found for this user', 404);
  }

  return vendor;
};

export const ensureOwnerOrAdmin = (
  ownerUserId: string,
  currentUserId: string,
  role: string
) => {
  if (role !== 'ADMIN' && ownerUserId !== currentUserId) {
    throw new AppError('Forbidden: Insufficient permissions', 403);
  }
};
