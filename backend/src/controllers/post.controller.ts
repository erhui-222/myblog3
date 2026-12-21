import { Request, Response } from 'express';
import * as service from '../services/post.service';
import { PostInput } from '../types';
import { fail, ok } from '../utils/response';

function parseId(req: Request): number | null {
  const id = Number(req.params.id);
  return Number.isInteger(id) && id > 0 ? id : null;
}

function validate(input: any): input is PostInput {
  return (
    input &&
    typeof input.title === 'string' &&
    input.title.trim().length > 0 &&
    typeof input.content === 'string' &&
    input.content.trim().length > 0
  );
}

export async function listController(req: Request, res: Response) {
  const keyword = typeof req.query.keyword === 'string' ? req.query.keyword.trim() : undefined;
  const posts = await service.listPosts(keyword);
  return ok(res, posts);
}

export async function detailController(req: Request, res: Response) {
  const id = parseId(req);
  if (id === null) return fail(res, 400, '无效的文章 ID');

  const post = await service.getPost(id);
  if (!post) return fail(res, 404, '文章不存在', 404);

  return ok(res, post);
}

export async function createController(req: Request, res: Response) {
  if (!validate(req.body)) return fail(res, 400, '标题和正文不能为空');

  const post = await service.createPost({
    title: req.body.title.trim(),
    summary: (req.body.summary || '').trim(),
    content: req.body.content,
    cover: req.body.cover || null,
  });
  return ok(res, post, '创建成功');
}

export async function updateController(req: Request, res: Response) {
  const id = parseId(req);
  if (id === null) return fail(res, 400, '无效的文章 ID');
  if (!validate(req.body)) return fail(res, 400, '标题和正文不能为空');

  const existing = await service.getPost(id);
  if (!existing) return fail(res, 404, '文章不存在', 404);

  const post = await service.updatePost(id, {
    title: req.body.title.trim(),
    summary: (req.body.summary || '').trim(),
    content: req.body.content,
    cover: req.body.cover || null,
  });
  return ok(res, post, '更新成功');
}

export async function deleteController(req: Request, res: Response) {
  const id = parseId(req);
  if (id === null) return fail(res, 400, '无效的文章 ID');

  const existing = await service.getPost(id);
  if (!existing) return fail(res, 404, '文章不存在', 404);

  await service.deletePost(id);
  return ok(res, null, '删除成功');
}
