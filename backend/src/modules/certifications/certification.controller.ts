import type { Response } from 'express';
import type { AuthRequest } from '../../middleware/auth.middleware';
import { sendError, sendSuccess } from '../../utils/response';
import {
  getCertification,
  listManagedCertifications,
  listPublicCertifications,
  submitCertification,
  updateCertificationStatus,
} from './certification.service';
import {
  certificationSchema,
  updateCertificationStatusSchema,
} from './certification.validation';

const handle = (res: Response, error: any, fallback: string) => {
  sendError(res, error.message || fallback, error, error.statusCode || 400);
};

export const submit = async (req: AuthRequest, res: Response) => {
  try {
    const data = certificationSchema.parse(req.body);
    const certification = await submitCertification(req.user!.userId, data);
    sendSuccess(res, certification, 'Certification submitted successfully', 201);
  } catch (error: any) {
    handle(res, error, 'Failed to submit certification');
  }
};

export const listPublic = async (req: AuthRequest, res: Response) => {
  try {
    const result = await listPublicCertifications(req.query);
    sendSuccess(res, result, 'Certifications retrieved successfully');
  } catch (error: any) {
    handle(res, error, 'Failed to retrieve certifications');
  }
};

export const listManaged = async (req: AuthRequest, res: Response) => {
  try {
    const result = await listManagedCertifications(
      req.user!.userId,
      req.user!.role,
      req.query
    );
    sendSuccess(res, result, 'Certifications retrieved successfully');
  } catch (error: any) {
    handle(res, error, 'Failed to retrieve certifications');
  }
};

export const getOne = async (req: AuthRequest, res: Response) => {
  try {
    const certification = await getCertification(req.params.id);
    sendSuccess(res, certification, 'Certification retrieved successfully');
  } catch (error: any) {
    handle(res, error, 'Failed to retrieve certification');
  }
};

export const updateStatus = async (req: AuthRequest, res: Response) => {
  try {
    const data = updateCertificationStatusSchema.parse(req.body);
    const certification = await updateCertificationStatus(req.params.id, data);
    sendSuccess(res, certification, 'Certification status updated successfully');
  } catch (error: any) {
    handle(res, error, 'Failed to update certification status');
  }
};
