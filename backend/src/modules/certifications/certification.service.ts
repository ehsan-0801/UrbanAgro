import type { Prisma } from '@prisma/client';
import prisma from '../../config/prisma';
import { getVendorProfileForUser } from '../../utils/access';
import { AppError } from '../../utils/errors';
import { buildPaginatedResponse, getPagination } from '../../utils/query';
import type {
  CertificationInput,
  UpdateCertificationStatusInput,
} from './certification.validation';

const certInclude = {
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

export const submitCertification = async (
  userId: string,
  data: CertificationInput
) => {
  const vendor = await getVendorProfileForUser(userId);

  return prisma.sustainabilityCert.create({
    data: {
      vendorId: vendor.id,
      certifyingAgency: data.certifyingAgency,
      certificationDate: data.certificationDate,
      expiryDate: data.expiryDate,
      documentUrl: data.documentUrl,
    },
    include: certInclude,
  });
};

export const listPublicCertifications = async (query: Record<string, unknown>) => {
  const { page, limit, skip } = getPagination(query);
  const where: Prisma.SustainabilityCertWhereInput = {
    status: 'APPROVED',
    vendor: {
      user: { status: 'ACTIVE' },
    },
  };

  const [certifications, total] = await prisma.$transaction([
    prisma.sustainabilityCert.findMany({
      where,
      skip,
      take: limit,
      orderBy: { createdAt: 'desc' },
      include: certInclude,
    }),
    prisma.sustainabilityCert.count({ where }),
  ]);

  return buildPaginatedResponse(certifications, total, page, limit);
};

export const listManagedCertifications = async (
  userId: string,
  role: string,
  query: Record<string, unknown>
) => {
  const { page, limit, skip } = getPagination(query);
  const status = typeof query.status === 'string' ? query.status : undefined;
  const where: Prisma.SustainabilityCertWhereInput = {
    ...(status ? { status: status as any } : {}),
  };

  if (role === 'VENDOR') {
    const vendor = await getVendorProfileForUser(userId);
    where.vendorId = vendor.id;
  }

  const [certifications, total] = await prisma.$transaction([
    prisma.sustainabilityCert.findMany({
      where,
      skip,
      take: limit,
      orderBy: { createdAt: 'desc' },
      include: certInclude,
    }),
    prisma.sustainabilityCert.count({ where }),
  ]);

  return buildPaginatedResponse(certifications, total, page, limit);
};

export const getCertification = async (certificationId: string) => {
  const certification = await prisma.sustainabilityCert.findFirst({
    where: {
      id: certificationId,
      status: 'APPROVED',
      vendor: { user: { status: 'ACTIVE' } },
    },
    include: certInclude,
  });

  if (!certification) {
    throw new AppError('Certification not found', 404);
  }

  return certification;
};

export const updateCertificationStatus = async (
  certificationId: string,
  data: UpdateCertificationStatusInput
) => {
  const certification = await prisma.sustainabilityCert.findUnique({
    where: { id: certificationId },
  });

  if (!certification) {
    throw new AppError('Certification not found', 404);
  }

  return prisma.$transaction(async (tx) => {
    const updated = await tx.sustainabilityCert.update({
      where: { id: certificationId },
      data: { status: data.status },
      include: certInclude,
    });

    await tx.vendorProfile.update({
      where: { id: certification.vendorId },
      data: { certificationStatus: data.status },
    });

    await tx.produce.updateMany({
      where: { vendorId: certification.vendorId },
      data: { certificationStatus: data.status },
    });

    return updated;
  });
};
