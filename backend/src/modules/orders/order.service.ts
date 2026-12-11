import type { Prisma } from '@prisma/client';
import prisma from '../../config/prisma';
import { getVendorProfileForUser } from '../../utils/access';
import { AppError } from '../../utils/errors';
import { buildPaginatedResponse, getPagination } from '../../utils/query';
import type {
  CreateOrderInput,
  UpdateOrderStatusInput,
} from './order.validation';

const orderInclude = {
  user: {
    select: {
      id: true,
      name: true,
      email: true,
    },
  },
  produce: true,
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
};

export const createOrder = async (userId: string, data: CreateOrderInput) => {
  return prisma.$transaction(async (tx) => {
    const produce = await tx.produce.findFirst({
      where: {
        id: data.produceId,
        certificationStatus: 'APPROVED',
        vendor: {
          certificationStatus: 'APPROVED',
          user: { status: 'ACTIVE' },
        },
      },
    });

    if (!produce) {
      throw new AppError('Product not found or not available for purchase', 404);
    }

    if (produce.availableQuantity < data.quantity) {
      throw new AppError('Insufficient product quantity available', 409);
    }

    const stockUpdate = await tx.produce.updateMany({
      where: {
        id: data.produceId,
        availableQuantity: { gte: data.quantity },
      },
      data: {
        availableQuantity: { decrement: data.quantity },
      },
    });

    if (stockUpdate.count !== 1) {
      throw new AppError('Insufficient product quantity available', 409);
    }

    return tx.order.create({
      data: {
        userId,
        produceId: produce.id,
        vendorId: produce.vendorId,
        quantity: data.quantity,
        totalPrice: produce.price * data.quantity,
      },
      include: orderInclude,
    });
  });
};

export const listOrders = async (
  userId: string,
  role: string,
  query: Record<string, unknown>
) => {
  const { page, limit, skip } = getPagination(query);
  const status = typeof query.status === 'string' ? query.status : undefined;
  const where: Prisma.OrderWhereInput = {
    ...(status ? { status: status as any } : {}),
  };

  if (role === 'CUSTOMER') {
    where.userId = userId;
  }

  if (role === 'VENDOR') {
    const vendor = await getVendorProfileForUser(userId);
    where.vendorId = vendor.id;
  }

  const [orders, total] = await prisma.$transaction([
    prisma.order.findMany({
      where,
      skip,
      take: limit,
      orderBy: { orderDate: 'desc' },
      include: orderInclude,
    }),
    prisma.order.count({ where }),
  ]);

  return buildPaginatedResponse(orders, total, page, limit);
};

export const getOrderDetails = async (
  orderId: string,
  userId: string,
  role: string
) => {
  const order = await prisma.order.findUnique({
    where: { id: orderId },
    include: orderInclude,
  });

  if (!order) {
    throw new AppError('Order not found', 404);
  }

  if (role === 'CUSTOMER' && order.userId !== userId) {
    throw new AppError('Forbidden: You can only access your own orders', 403);
  }

  if (role === 'VENDOR') {
    const vendor = await getVendorProfileForUser(userId);
    if (order.vendorId !== vendor.id) {
      throw new AppError('Forbidden: You can only access your own vendor orders', 403);
    }
  }

  return order;
};

export const updateOrderStatus = async (
  orderId: string,
  userId: string,
  role: string,
  data: UpdateOrderStatusInput
) => {
  const order = await prisma.order.findUnique({ where: { id: orderId } });
  if (!order) {
    throw new AppError('Order not found', 404);
  }

  if (role === 'VENDOR') {
    const vendor = await getVendorProfileForUser(userId);
    if (order.vendorId !== vendor.id) {
      throw new AppError('Forbidden: You can only update your own vendor orders', 403);
    }
  }

  return prisma.order.update({
    where: { id: orderId },
    data: { status: data.status },
    include: orderInclude,
  });
};
