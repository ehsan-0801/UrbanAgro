import type { Prisma } from '@prisma/client';
import prisma from '../../config/prisma';
import { getVendorProfileForUser } from '../../utils/access';
import { AppError } from '../../utils/errors';
import { buildPaginatedResponse, getPagination } from '../../utils/query';
import type {
  BookRentalInput,
  RentalSpaceInput,
  UpdateRentalSpaceInput,
} from './rental.validation';

const rentalSpaceInclude = {
  vendor: {
    include: {
      user: {
        select: {
          id: true,
          name: true,
          email: true,
          status: true,
        },
      },
    },
  },
};

export const createRentalSpace = async (
  userId: string,
  data: RentalSpaceInput
) => {
  const vendor = await getVendorProfileForUser(userId);

  return prisma.rentalSpace.create({
    data: {
      vendorId: vendor.id,
      ...data,
    },
    include: rentalSpaceInclude,
  });
};

export const listRentalSpaces = async (query: Record<string, unknown>) => {
  const { page, limit, skip } = getPagination(query);
  const location = typeof query.location === 'string' ? query.location.trim() : '';
  const search = typeof query.search === 'string' ? query.search.trim() : '';

  const where: Prisma.RentalSpaceWhereInput = {
    isAvailable: true,
    vendor: {
      certificationStatus: 'APPROVED',
      user: { status: 'ACTIVE' },
    },
    ...(location
      ? { location: { contains: location, mode: 'insensitive' } }
      : {}),
    ...(search
      ? {
          OR: [
            { location: { contains: search, mode: 'insensitive' } },
            { size: { contains: search, mode: 'insensitive' } },
            { description: { contains: search, mode: 'insensitive' } },
          ],
        }
      : {}),
  };

  const [spaces, total] = await prisma.$transaction([
    prisma.rentalSpace.findMany({
      where,
      skip,
      take: limit,
      orderBy: { createdAt: 'desc' },
      include: rentalSpaceInclude,
    }),
    prisma.rentalSpace.count({ where }),
  ]);

  return buildPaginatedResponse(spaces, total, page, limit);
};

export const getRentalSpaceDetails = async (spaceId: string) => {
  const space = await prisma.rentalSpace.findFirst({
    where: {
      id: spaceId,
      vendor: {
        certificationStatus: 'APPROVED',
        user: { status: 'ACTIVE' },
      },
    },
    include: rentalSpaceInclude,
  });

  if (!space) {
    throw new AppError('Rental space not found', 404);
  }

  return space;
};

export const updateRentalSpace = async (
  spaceId: string,
  userId: string,
  role: string,
  data: UpdateRentalSpaceInput
) => {
  const space = await prisma.rentalSpace.findUnique({ where: { id: spaceId } });
  if (!space) {
    throw new AppError('Rental space not found', 404);
  }

  if (role !== 'ADMIN') {
    const vendor = await getVendorProfileForUser(userId);
    if (space.vendorId !== vendor.id) {
      throw new AppError('Forbidden: You can only update your own spaces', 403);
    }
  }

  return prisma.rentalSpace.update({
    where: { id: spaceId },
    data,
    include: rentalSpaceInclude,
  });
};

export const bookRentalSpace = async (
  userId: string,
  spaceId: string,
  data: BookRentalInput
) => {
  return prisma.$transaction(async (tx) => {
    const space = await tx.rentalSpace.findFirst({
      where: {
        id: spaceId,
        isAvailable: true,
        vendor: {
          certificationStatus: 'APPROVED',
          user: { status: 'ACTIVE' },
        },
      },
    });

    if (!space) {
      throw new AppError('Rental space is not available', 409);
    }

    const rental = await tx.rental.create({
      data: {
        userId,
        rentalSpaceId: spaceId,
        startDate: data.startDate,
        endDate: data.endDate,
      },
      include: {
        rentalSpace: {
          include: rentalSpaceInclude,
        },
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
    });

    await tx.rentalSpace.update({
      where: { id: spaceId },
      data: { isAvailable: false },
    });

    return rental;
  });
};

export const listCustomerRentals = async (
  userId: string,
  query: Record<string, unknown>
) => {
  const { page, limit, skip } = getPagination(query);
  const [rentals, total] = await prisma.$transaction([
    prisma.rental.findMany({
      where: { userId },
      skip,
      take: limit,
      orderBy: { createdAt: 'desc' },
      include: {
        rentalSpace: { include: rentalSpaceInclude },
      },
    }),
    prisma.rental.count({ where: { userId } }),
  ]);

  return buildPaginatedResponse(rentals, total, page, limit);
};
