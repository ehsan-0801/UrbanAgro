import type { Prisma } from '@prisma/client';
import prisma from '../../config/prisma';
import { getVendorProfileForUser } from '../../utils/access';
import { AppError } from '../../utils/errors';
import { buildPaginatedResponse, getPagination } from '../../utils/query';
import type { ProductInput, UpdateProductInput } from './product.validation';

const productInclude = {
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

export const createProduct = async (userId: string, data: ProductInput) => {
  const vendor = await getVendorProfileForUser(userId);

  return prisma.produce.create({
    data: {
      vendorId: vendor.id,
      ...data,
    },
    include: productInclude,
  });
};

export const listProducts = async (query: Record<string, unknown>) => {
  const { page, limit, skip } = getPagination(query);
  const category = typeof query.category === 'string' ? query.category : undefined;
  const search = typeof query.search === 'string' ? query.search.trim() : '';
  const minPrice = Number(query.minPrice);
  const maxPrice = Number(query.maxPrice);

  const where: Prisma.ProduceWhereInput = {
    certificationStatus: 'APPROVED',
    vendor: {
      certificationStatus: 'APPROVED',
      user: { status: 'ACTIVE' },
    },
    ...(category ? { category } : {}),
    ...(Number.isFinite(minPrice) ? { price: { gte: minPrice } } : {}),
    ...(Number.isFinite(maxPrice)
      ? {
          price: {
            ...(Number.isFinite(minPrice) ? { gte: minPrice } : {}),
            lte: maxPrice,
          },
        }
      : {}),
    ...(search
      ? {
          OR: [
            { name: { contains: search, mode: 'insensitive' } },
            { description: { contains: search, mode: 'insensitive' } },
            { category: { contains: search, mode: 'insensitive' } },
          ],
        }
      : {}),
  };

  const [products, total] = await prisma.$transaction([
    prisma.produce.findMany({
      where,
      skip,
      take: limit,
      orderBy: { createdAt: 'desc' },
      include: productInclude,
    }),
    prisma.produce.count({ where }),
  ]);

  return buildPaginatedResponse(products, total, page, limit);
};

export const listOwnProducts = async (
  userId: string,
  role: string,
  query: Record<string, unknown>
) => {
  const { page, limit, skip } = getPagination(query);
  const vendor = role === 'VENDOR' ? await getVendorProfileForUser(userId) : null;
  const where: Prisma.ProduceWhereInput = vendor ? { vendorId: vendor.id } : {};

  const [products, total] = await prisma.$transaction([
    prisma.produce.findMany({
      where,
      skip,
      take: limit,
      orderBy: { createdAt: 'desc' },
      include: productInclude,
    }),
    prisma.produce.count({ where }),
  ]);

  return buildPaginatedResponse(products, total, page, limit);
};

export const getProductDetails = async (productId: string) => {
  const product = await prisma.produce.findFirst({
    where: {
      id: productId,
      certificationStatus: 'APPROVED',
      vendor: {
        certificationStatus: 'APPROVED',
        user: { status: 'ACTIVE' },
      },
    },
    include: productInclude,
  });

  if (!product) {
    throw new AppError('Product not found', 404);
  }

  return product;
};

export const updateProduct = async (
  productId: string,
  userId: string,
  role: string,
  data: UpdateProductInput
) => {
  const product = await prisma.produce.findUnique({
    where: { id: productId },
    include: { vendor: true },
  });

  if (!product) {
    throw new AppError('Product not found', 404);
  }

  if (role !== 'ADMIN') {
    const vendor = await getVendorProfileForUser(userId);
    if (product.vendorId !== vendor.id) {
      throw new AppError('Forbidden: You can only update your own products', 403);
    }
    delete data.certificationStatus;
  }

  return prisma.produce.update({
    where: { id: productId },
    data,
    include: productInclude,
  });
};

export const deleteProduct = async (
  productId: string,
  userId: string,
  role: string
) => {
  const product = await prisma.produce.findUnique({
    where: { id: productId },
  });

  if (!product) {
    throw new AppError('Product not found', 404);
  }

  if (role !== 'ADMIN') {
    const vendor = await getVendorProfileForUser(userId);
    if (product.vendorId !== vendor.id) {
      throw new AppError('Forbidden: You can only delete your own products', 403);
    }
  }

  await prisma.produce.delete({ where: { id: productId } });
  return { id: productId };
};
