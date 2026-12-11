import type { Prisma } from '@prisma/client';
import prisma from '../../config/prisma';
import { getVendorProfileForUser } from '../../utils/access';
import { AppError } from '../../utils/errors';
import { buildPaginatedResponse, getPagination } from '../../utils/query';
import type {
  ManageVendorInput,
  UpdateVendorProfileInput,
  VendorProfileInput,
} from './vendor.validation';

const vendorInclude = {
  user: {
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      status: true,
      createdAt: true,
    },
  },
  _count: {
    select: {
      produces: true,
      rentalSpaces: true,
      certifications: true,
    },
  },
};

export const createVendorProfile = async (
  userId: string,
  role: string,
  data: VendorProfileInput
) => {
  if (role !== 'VENDOR') {
    throw new AppError('Only vendor users can create vendor profiles', 403);
  }

  const existing = await prisma.vendorProfile.findUnique({ where: { userId } });
  if (existing) {
    throw new AppError('Vendor profile already exists', 409);
  }

  return prisma.vendorProfile.create({
    data: {
      userId,
      ...data,
    },
    include: vendorInclude,
  });
};

export const listVendors = async (query: Record<string, unknown>) => {
  const { page, limit, skip } = getPagination(query);
  const search = typeof query.search === 'string' ? query.search.trim() : '';
  const certificationStatus =
    typeof query.certificationStatus === 'string'
      ? query.certificationStatus
      : undefined;

  const where: Prisma.VendorProfileWhereInput = {
    user: { status: 'ACTIVE' },
    ...(certificationStatus
      ? { certificationStatus: certificationStatus as any }
      : {}),
    ...(search
      ? {
          OR: [
            { farmName: { contains: search, mode: 'insensitive' } },
            { farmLocation: { contains: search, mode: 'insensitive' } },
            { description: { contains: search, mode: 'insensitive' } },
          ],
        }
      : {}),
  };

  const [vendors, total] = await prisma.$transaction([
    prisma.vendorProfile.findMany({
      where,
      skip,
      take: limit,
      orderBy: { createdAt: 'desc' },
      include: vendorInclude,
    }),
    prisma.vendorProfile.count({ where }),
  ]);

  return buildPaginatedResponse(vendors, total, page, limit);
};

export const getVendorDetails = async (vendorId: string) => {
  const vendor = await prisma.vendorProfile.findUnique({
    where: { id: vendorId },
    include: {
      ...vendorInclude,
      produces: {
        where: { certificationStatus: 'APPROVED' },
        orderBy: { createdAt: 'desc' },
      },
      rentalSpaces: {
        where: { isAvailable: true },
        orderBy: { createdAt: 'desc' },
      },
      certifications: {
        orderBy: { createdAt: 'desc' },
      },
    },
  });

  if (!vendor || vendor.user.status !== 'ACTIVE') {
    throw new AppError('Vendor not found', 404);
  }

  return vendor;
};

export const updateOwnVendorProfile = async (
  userId: string,
  data: UpdateVendorProfileInput
) => {
  const vendor = await getVendorProfileForUser(userId);

  return prisma.vendorProfile.update({
    where: { id: vendor.id },
    data,
    include: vendorInclude,
  });
};

export const manageVendor = async (vendorId: string, data: ManageVendorInput) => {
  const vendor = await prisma.vendorProfile.findUnique({
    where: { id: vendorId },
    include: { user: true },
  });

  if (!vendor) {
    throw new AppError('Vendor not found', 404);
  }

  return prisma.$transaction(async (tx) => {
    if (data.userStatus) {
      await tx.user.update({
        where: { id: vendor.userId },
        data: { status: data.userStatus },
      });
    }

    if (data.certificationStatus) {
      await tx.vendorProfile.update({
        where: { id: vendorId },
        data: { certificationStatus: data.certificationStatus },
      });
      await tx.produce.updateMany({
        where: { vendorId },
        data: { certificationStatus: data.certificationStatus },
      });
    }

    return tx.vendorProfile.findUniqueOrThrow({
      where: { id: vendorId },
      include: vendorInclude,
    });
  });
};
