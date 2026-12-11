import type { Response } from 'express';
import type { AuthRequest } from '../../middleware/auth.middleware';
import { sendError, sendSuccess } from '../../utils/response';
import {
  createProduct,
  deleteProduct,
  getProductDetails,
  listOwnProducts,
  listProducts,
  updateProduct,
} from './product.service';
import { productSchema, updateProductSchema } from './product.validation';

const handle = (res: Response, error: any, fallback: string) => {
  sendError(res, error.message || fallback, error, error.statusCode || 400);
};

export const create = async (req: AuthRequest, res: Response) => {
  try {
    const data = productSchema.parse(req.body);
    const product = await createProduct(req.user!.userId, data);
    sendSuccess(res, product, 'Product created successfully', 201);
  } catch (error: any) {
    handle(res, error, 'Failed to create product');
  }
};

export const list = async (req: AuthRequest, res: Response) => {
  try {
    const result = await listProducts(req.query);
    sendSuccess(res, result, 'Products retrieved successfully');
  } catch (error: any) {
    handle(res, error, 'Failed to retrieve products');
  }
};

export const mine = async (req: AuthRequest, res: Response) => {
  try {
    const result = await listOwnProducts(
      req.user!.userId,
      req.user!.role,
      req.query
    );
    sendSuccess(res, result, 'Products retrieved successfully');
  } catch (error: any) {
    handle(res, error, 'Failed to retrieve products');
  }
};

export const getOne = async (req: AuthRequest, res: Response) => {
  try {
    const product = await getProductDetails(req.params.id);
    sendSuccess(res, product, 'Product retrieved successfully');
  } catch (error: any) {
    handle(res, error, 'Failed to retrieve product');
  }
};

export const update = async (req: AuthRequest, res: Response) => {
  try {
    const data = updateProductSchema.parse(req.body);
    const product = await updateProduct(
      req.params.id,
      req.user!.userId,
      req.user!.role,
      data
    );
    sendSuccess(res, product, 'Product updated successfully');
  } catch (error: any) {
    handle(res, error, 'Failed to update product');
  }
};

export const remove = async (req: AuthRequest, res: Response) => {
  try {
    const result = await deleteProduct(
      req.params.id,
      req.user!.userId,
      req.user!.role
    );
    sendSuccess(res, result, 'Product deleted successfully');
  } catch (error: any) {
    handle(res, error, 'Failed to delete product');
  }
};
