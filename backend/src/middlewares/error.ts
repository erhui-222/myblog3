import { NextFunction, Request, Response } from 'express';
import { fail } from '../utils/response';

export function notFoundHandler(_req: Request, res: Response) {
  return fail(res, 404, '接口不存在', 404);
}

export function errorHandler(err: unknown, _req: Request, res: Response, _next: NextFunction) {
  console.error(err);
  return fail(res, 500, '服务器内部错误', 500);
}
