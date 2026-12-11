import type { Response } from 'express';
import type { AuthRequest } from '../../middleware/auth.middleware';
import { sendError, sendSuccess } from '../../utils/response';
import {
  createPlant,
  deletePlant,
  getPlant,
  listPlants,
  updatePlant,
} from './plant.service';
import { plantSchema, updatePlantSchema } from './plant.validation';

const handle = (res: Response, error: any, fallback: string) => {
  sendError(res, error.message || fallback, error, error.statusCode || 400);
};

export const create = async (req: AuthRequest, res: Response) => {
  try {
    const data = plantSchema.parse(req.body);
    const plant = await createPlant(req.user!.userId, req.user!.role, data);
    sendSuccess(res, plant, 'Plant tracking record created successfully', 201);
  } catch (error: any) {
    handle(res, error, 'Failed to create plant tracking record');
  }
};

export const list = async (req: AuthRequest, res: Response) => {
  try {
    const result = await listPlants(req.user!.userId, req.user!.role, req.query);
    sendSuccess(res, result, 'Plant tracking records retrieved successfully');
  } catch (error: any) {
    handle(res, error, 'Failed to retrieve plant tracking records');
  }
};

export const getOne = async (req: AuthRequest, res: Response) => {
  try {
    const plant = await getPlant(req.params.id, req.user!.userId, req.user!.role);
    sendSuccess(res, plant, 'Plant tracking record retrieved successfully');
  } catch (error: any) {
    handle(res, error, 'Failed to retrieve plant tracking record');
  }
};

export const update = async (req: AuthRequest, res: Response) => {
  try {
    const data = updatePlantSchema.parse(req.body);
    const plant = await updatePlant(
      req.params.id,
      req.user!.userId,
      req.user!.role,
      data
    );
    sendSuccess(res, plant, 'Plant tracking record updated successfully');
  } catch (error: any) {
    handle(res, error, 'Failed to update plant tracking record');
  }
};

export const remove = async (req: AuthRequest, res: Response) => {
  try {
    const result = await deletePlant(
      req.params.id,
      req.user!.userId,
      req.user!.role
    );
    sendSuccess(res, result, 'Plant tracking record deleted successfully');
  } catch (error: any) {
    handle(res, error, 'Failed to delete plant tracking record');
  }
};
