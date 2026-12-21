import { Response } from 'express';
import { ApiResponse } from '../types';

export function ok<T>(res: Response, data: T, message = 'ok') {
  return res.json({ code: 0, message, data } as ApiResponse<T>);
}

export function fail(res: Response, code: number, message: string, status = 400) {
  return res.status(status).json({ code, message, data: null } as ApiResponse<null>);
}
