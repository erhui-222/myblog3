import { Request, Response } from 'express';
import { getStats } from '../services/post.service';
import { ok } from '../utils/response';

export async function statsController(_req: Request, res: Response) {
  const stats = await getStats();
  return ok(res, stats);
}
