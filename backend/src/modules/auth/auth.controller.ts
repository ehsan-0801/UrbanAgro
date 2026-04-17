import type { Response } from 'express';
import type { AuthRequest } from '../../middleware/auth.middleware';
import { sendSuccess, sendError } from '../../utils/response';
import { registerUser, loginUser, getUserProfile } from './auth.service';
import { registerSchema, loginSchema } from './auth.validation';

export const register = async (req: AuthRequest, res: Response) => {
  try {
    const validatedData = registerSchema.parse(req.body);
    const result = await registerUser(validatedData);
    sendSuccess(res, result, 'User registered successfully', 201);
  } catch (error: any) {
    sendError(res, error.message || 'Registration failed', error, 400);
  }
};

export const login = async (req: AuthRequest, res: Response) => {
  try {
    const validatedData = loginSchema.parse(req.body);
    const result = await loginUser(validatedData);
    sendSuccess(res, result, 'Login successful');
  } catch (error: any) {
    sendError(res, error.message || 'Login failed', error, 401);
  }
};

export const getProfile = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) {
      sendError(res, 'Unauthorized', null, 401);
      return;
    }

    const profile = await getUserProfile(req.user.userId);
    sendSuccess(res, profile, 'Profile retrieved successfully');
  } catch (error: any) {
    sendError(res, error.message || 'Failed to get profile', error, 400);
  }
};
