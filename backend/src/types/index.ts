import { Request } from 'express';

export interface ApiResponse<T = unknown> {
  code: number;
  message: string;
  data: T;
}

export interface AuthPayload {
  id: number;
  username: string;
}

export interface AuthedRequest extends Request {
  user?: AuthPayload;
}

export interface PostInput {
  title: string;
  summary?: string;
  content: string;
  cover?: string | null;
}
