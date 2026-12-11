import type { Response } from 'express';
import type { AuthRequest } from '../../middleware/auth.middleware';
import { sendError, sendSuccess } from '../../utils/response';
import {
  createPost,
  deletePost,
  getPost,
  listPosts,
  updatePost,
} from './community.service';
import {
  communityPostSchema,
  updateCommunityPostSchema,
} from './community.validation';

const handle = (res: Response, error: any, fallback: string) => {
  sendError(res, error.message || fallback, error, error.statusCode || 400);
};

export const create = async (req: AuthRequest, res: Response) => {
  try {
    const data = communityPostSchema.parse(req.body);
    const post = await createPost(req.user!.userId, data);
    sendSuccess(res, post, 'Community post created successfully', 201);
  } catch (error: any) {
    handle(res, error, 'Failed to create community post');
  }
};

export const list = async (req: AuthRequest, res: Response) => {
  try {
    const result = await listPosts(req.query);
    sendSuccess(res, result, 'Community posts retrieved successfully');
  } catch (error: any) {
    handle(res, error, 'Failed to retrieve community posts');
  }
};

export const getOne = async (req: AuthRequest, res: Response) => {
  try {
    const post = await getPost(req.params.id);
    sendSuccess(res, post, 'Community post retrieved successfully');
  } catch (error: any) {
    handle(res, error, 'Failed to retrieve community post');
  }
};

export const update = async (req: AuthRequest, res: Response) => {
  try {
    const data = updateCommunityPostSchema.parse(req.body);
    const post = await updatePost(
      req.params.id,
      req.user!.userId,
      req.user!.role,
      data
    );
    sendSuccess(res, post, 'Community post updated successfully');
  } catch (error: any) {
    handle(res, error, 'Failed to update community post');
  }
};

export const remove = async (req: AuthRequest, res: Response) => {
  try {
    const result = await deletePost(
      req.params.id,
      req.user!.userId,
      req.user!.role
    );
    sendSuccess(res, result, 'Community post deleted successfully');
  } catch (error: any) {
    handle(res, error, 'Failed to delete community post');
  }
};
