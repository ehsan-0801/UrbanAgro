import prisma from '../../config/prisma';
import { AppError } from '../../utils/errors';
import { buildPaginatedResponse, getPagination } from '../../utils/query';
import type {
  CommunityPostInput,
  UpdateCommunityPostInput,
} from './community.validation';

const postInclude = {
  user: {
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
    },
  },
};

export const createPost = async (
  userId: string,
  data: CommunityPostInput
) => {
  return prisma.communityPost.create({
    data: {
      userId,
      postContent: data.postContent,
    },
    include: postInclude,
  });
};

export const listPosts = async (query: Record<string, unknown>) => {
  const { page, limit, skip } = getPagination(query);
  const [posts, total] = await prisma.$transaction([
    prisma.communityPost.findMany({
      skip,
      take: limit,
      orderBy: { postDate: 'desc' },
      include: postInclude,
    }),
    prisma.communityPost.count(),
  ]);

  return buildPaginatedResponse(posts, total, page, limit);
};

export const getPost = async (postId: string) => {
  const post = await prisma.communityPost.findUnique({
    where: { id: postId },
    include: postInclude,
  });

  if (!post) {
    throw new AppError('Community post not found', 404);
  }

  return post;
};

export const updatePost = async (
  postId: string,
  userId: string,
  role: string,
  data: UpdateCommunityPostInput
) => {
  const post = await prisma.communityPost.findUnique({ where: { id: postId } });
  if (!post) {
    throw new AppError('Community post not found', 404);
  }

  if (role !== 'ADMIN' && post.userId !== userId) {
    throw new AppError('Forbidden: You can only update your own posts', 403);
  }

  return prisma.communityPost.update({
    where: { id: postId },
    data,
    include: postInclude,
  });
};

export const deletePost = async (
  postId: string,
  userId: string,
  role: string
) => {
  const post = await prisma.communityPost.findUnique({ where: { id: postId } });
  if (!post) {
    throw new AppError('Community post not found', 404);
  }

  if (role !== 'ADMIN' && post.userId !== userId) {
    throw new AppError('Forbidden: You can only delete your own posts', 403);
  }

  await prisma.communityPost.delete({ where: { id: postId } });
  return { id: postId };
};
