import type { Response } from 'express';
import type { AuthRequest } from '../../middleware/auth.middleware';
import { sendError, sendSuccess } from '../../utils/response';
import {
  createOrder,
  getOrderDetails,
  listOrders,
  updateOrderStatus,
} from './order.service';
import { createOrderSchema, updateOrderStatusSchema } from './order.validation';

const handle = (res: Response, error: any, fallback: string) => {
  sendError(res, error.message || fallback, error, error.statusCode || 400);
};

export const create = async (req: AuthRequest, res: Response) => {
  try {
    const data = createOrderSchema.parse(req.body);
    const order = await createOrder(req.user!.userId, data);
    sendSuccess(res, order, 'Order created successfully', 201);
  } catch (error: any) {
    handle(res, error, 'Failed to create order');
  }
};

export const list = async (req: AuthRequest, res: Response) => {
  try {
    const result = await listOrders(req.user!.userId, req.user!.role, req.query);
    sendSuccess(res, result, 'Orders retrieved successfully');
  } catch (error: any) {
    handle(res, error, 'Failed to retrieve orders');
  }
};

export const getOne = async (req: AuthRequest, res: Response) => {
  try {
    const order = await getOrderDetails(
      req.params.id,
      req.user!.userId,
      req.user!.role
    );
    sendSuccess(res, order, 'Order retrieved successfully');
  } catch (error: any) {
    handle(res, error, 'Failed to retrieve order');
  }
};

export const updateStatus = async (req: AuthRequest, res: Response) => {
  try {
    const data = updateOrderStatusSchema.parse(req.body);
    const order = await updateOrderStatus(
      req.params.id,
      req.user!.userId,
      req.user!.role,
      data
    );
    sendSuccess(res, order, 'Order status updated successfully');
  } catch (error: any) {
    handle(res, error, 'Failed to update order status');
  }
};
