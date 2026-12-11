import type { Response } from 'express';
import type { AuthRequest } from '../../middleware/auth.middleware';
import { sendError, sendSuccess } from '../../utils/response';
import {
  bookRentalSpace,
  createRentalSpace,
  getRentalSpaceDetails,
  listCustomerRentals,
  listRentalSpaces,
  updateRentalSpace,
} from './rental.service';
import {
  bookRentalSchema,
  rentalSpaceSchema,
  updateRentalSpaceSchema,
} from './rental.validation';

const handle = (res: Response, error: any, fallback: string) => {
  sendError(res, error.message || fallback, error, error.statusCode || 400);
};

export const create = async (req: AuthRequest, res: Response) => {
  try {
    const data = rentalSpaceSchema.parse(req.body);
    const space = await createRentalSpace(req.user!.userId, data);
    sendSuccess(res, space, 'Rental space created successfully', 201);
  } catch (error: any) {
    handle(res, error, 'Failed to create rental space');
  }
};

export const list = async (req: AuthRequest, res: Response) => {
  try {
    const result = await listRentalSpaces(req.query);
    sendSuccess(res, result, 'Rental spaces retrieved successfully');
  } catch (error: any) {
    handle(res, error, 'Failed to retrieve rental spaces');
  }
};

export const getOne = async (req: AuthRequest, res: Response) => {
  try {
    const space = await getRentalSpaceDetails(req.params.id);
    sendSuccess(res, space, 'Rental space retrieved successfully');
  } catch (error: any) {
    handle(res, error, 'Failed to retrieve rental space');
  }
};

export const update = async (req: AuthRequest, res: Response) => {
  try {
    const data = updateRentalSpaceSchema.parse(req.body);
    const space = await updateRentalSpace(
      req.params.id,
      req.user!.userId,
      req.user!.role,
      data
    );
    sendSuccess(res, space, 'Rental space updated successfully');
  } catch (error: any) {
    handle(res, error, 'Failed to update rental space');
  }
};

export const book = async (req: AuthRequest, res: Response) => {
  try {
    const data = bookRentalSchema.parse(req.body);
    const rental = await bookRentalSpace(req.user!.userId, req.params.id, data);
    sendSuccess(res, rental, 'Rental space booked successfully', 201);
  } catch (error: any) {
    handle(res, error, 'Failed to book rental space');
  }
};

export const history = async (req: AuthRequest, res: Response) => {
  try {
    const result = await listCustomerRentals(req.user!.userId, req.query);
    sendSuccess(res, result, 'Rental history retrieved successfully');
  } catch (error: any) {
    handle(res, error, 'Failed to retrieve rental history');
  }
};
