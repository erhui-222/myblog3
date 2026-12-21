import { PrismaClient } from '@prisma/client';
import { PostInput } from '../types';

const prisma = new PrismaClient();

export async function listPosts(keyword?: string) {
  return prisma.post.findMany({
    where: keyword
      ? { OR: [{ title: { contains: keyword } }, { summary: { contains: keyword } }] }
      : undefined,
    orderBy: { createdAt: 'desc' },
  });
}

export async function getPost(id: number) {
  return prisma.post.findUnique({ where: { id } });
}

export async function createPost(input: PostInput) {
  return prisma.post.create({ data: input });
}

export async function updatePost(id: number, input: PostInput) {
  return prisma.post.update({ where: { id }, data: input });
}

export async function deletePost(id: number) {
  return prisma.post.delete({ where: { id } });
}

export async function getStats() {
  const total = await prisma.post.count();
  const latest = await prisma.post.findMany({
    orderBy: { createdAt: 'desc' },
    take: 5,
    select: { id: true, title: true, createdAt: true },
  });

  const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
  const recent = await prisma.post.count({
    where: { createdAt: { gte: sevenDaysAgo } },
  });

  return { total, recent, latest };
}
