import type { Prisma } from '@prisma/client';
import prisma from '../../config/prisma';
import { emitPlantUpdate } from '../../realtime/socket';
import { getVendorProfileForUser } from '../../utils/access';
import { AppError } from '../../utils/errors';
import { buildPaginatedResponse, getPagination } from '../../utils/query';
import type { PlantInput, UpdatePlantInput } from './plant.validation';

const plantInclude = {
  rental: {
    include: {
      user: {
        select: {
          id: true,
          name: true,
          email: true,
        },
      },
      rentalSpace: {
        include: {
          vendor: {
            include: {
              user: {
                select: {
                  id: true,
                  name: true,
                  email: true,
                },
              },
            },
          },
        },
      },
    },
  },
};

const assertRentalAccess = async (
  rentalId: string,
  userId: string,
  role: string,
  write = false
) => {
  const rental = await prisma.rental.findUnique({
    where: { id: rentalId },
    include: {
      rentalSpace: {
        include: {
          vendor: true,
        },
      },
    },
  });

  if (!rental) {
    throw new AppError('Rental not found', 404);
  }

  if (role === 'ADMIN') {
    return rental;
  }

  if (!write && role === 'CUSTOMER' && rental.userId === userId) {
    return rental;
  }

  if (role === 'VENDOR') {
    const vendor = await getVendorProfileForUser(userId);
    if (rental.rentalSpace.vendorId === vendor.id) {
      return rental;
    }
  }

  throw new AppError('Forbidden: You cannot access plants for this rental', 403);
};

export const createPlant = async (
  userId: string,
  role: string,
  data: PlantInput
) => {
  await assertRentalAccess(data.rentalId, userId, role, true);

  const plant = await prisma.plantTracking.create({
    data,
    include: plantInclude,
  });

  emitPlantUpdate(plant.rentalId, 'plant:created', plant);
  return plant;
};

export const listPlants = async (
  userId: string,
  role: string,
  query: Record<string, unknown>
) => {
  const { page, limit, skip } = getPagination(query);
  const rentalId = typeof query.rentalId === 'string' ? query.rentalId : undefined;
  const where: Prisma.PlantTrackingWhereInput = {};

  if (rentalId) {
    await assertRentalAccess(rentalId, userId, role);
    where.rentalId = rentalId;
  } else if (role === 'CUSTOMER') {
    where.rental = { userId };
  } else if (role === 'VENDOR') {
    const vendor = await getVendorProfileForUser(userId);
    where.rental = { rentalSpace: { vendorId: vendor.id } };
  }

  const [plants, total] = await prisma.$transaction([
    prisma.plantTracking.findMany({
      where,
      skip,
      take: limit,
      orderBy: { updatedAt: 'desc' },
      include: plantInclude,
    }),
    prisma.plantTracking.count({ where }),
  ]);

  return buildPaginatedResponse(plants, total, page, limit);
};

export const getPlant = async (
  plantId: string,
  userId: string,
  role: string
) => {
  const plant = await prisma.plantTracking.findUnique({
    where: { id: plantId },
    include: plantInclude,
  });

  if (!plant) {
    throw new AppError('Plant tracking record not found', 404);
  }

  await assertRentalAccess(plant.rentalId, userId, role);
  return plant;
};

export const updatePlant = async (
  plantId: string,
  userId: string,
  role: string,
  data: UpdatePlantInput
) => {
  const existing = await prisma.plantTracking.findUnique({
    where: { id: plantId },
  });

  if (!existing) {
    throw new AppError('Plant tracking record not found', 404);
  }

  await assertRentalAccess(existing.rentalId, userId, role, true);

  const plant = await prisma.plantTracking.update({
    where: { id: plantId },
    data,
    include: plantInclude,
  });

  emitPlantUpdate(plant.rentalId, 'plant:updated', plant);
  return plant;
};

export const deletePlant = async (
  plantId: string,
  userId: string,
  role: string
) => {
  const plant = await prisma.plantTracking.findUnique({ where: { id: plantId } });
  if (!plant) {
    throw new AppError('Plant tracking record not found', 404);
  }

  await assertRentalAccess(plant.rentalId, userId, role, true);
  await prisma.plantTracking.delete({ where: { id: plantId } });
  emitPlantUpdate(plant.rentalId, 'plant:deleted', { id: plantId });

  return { id: plantId };
};
