import type { Response } from 'express';
import type { AuthRequest } from '../../middleware/auth.middleware';
import { sendError, sendSuccess } from '../../utils/response';
import {
  createVendorProfile,
  getVendorDetails,
  listVendors,
  manageVendor,
  updateOwnVendorProfile,
} from './vendor.service';
import {
  manageVendorSchema,
  updateVendorProfileSchema,
  vendorProfileSchema,
} from './vendor.validation';

const handle = (res: Response, error: any, fallback: string) => {
  sendError(res, error.message || fallback, error, error.statusCode || 400);
};

export const createProfile = async (req: AuthRequest, res: Response) => {
  try {
    const data = vendorProfileSchema.parse(req.body);
    const vendor = await createVendorProfile(
      req.user!.userId,
      req.user!.role,
      data
    );
    sendSuccess(res, vendor, 'Vendor profile created successfully', 201);
  } catch (error: any) {
    handle(res, error, 'Failed to create vendor profile');
  }
};

export const getVendors = async (req: AuthRequest, res: Response) => {
  try {
    const result = await listVendors(req.query);
    sendSuccess(res, result, 'Vendors retrieved successfully');
  } catch (error: any) {
    handle(res, error, 'Failed to retrieve vendors');
  }
};

export const getVendor = async (req: AuthRequest, res: Response) => {
  try {
    const vendor = await getVendorDetails(req.params.id);
    sendSuccess(res, vendor, 'Vendor retrieved successfully');
  } catch (error: any) {
    handle(res, error, 'Failed to retrieve vendor');
  }
};

export const updateProfile = async (req: AuthRequest, res: Response) => {
  try {
    const data = updateVendorProfileSchema.parse(req.body);
    const vendor = await updateOwnVendorProfile(req.user!.userId, data);
    sendSuccess(res, vendor, 'Vendor profile updated successfully');
  } catch (error: any) {
    handle(res, error, 'Failed to update vendor profile');
  }
};

export const adminManageVendor = async (req: AuthRequest, res: Response) => {
  try {
    const data = manageVendorSchema.parse(req.body);
    const vendor = await manageVendor(req.params.id, data);
    sendSuccess(res, vendor, 'Vendor managed successfully');
  } catch (error: any) {
    handle(res, error, 'Failed to manage vendor');
  }
};
