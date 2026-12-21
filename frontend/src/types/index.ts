export interface Post {
  id: number;
  title: string;
  summary: string;
  content: string;
  cover: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface PostInput {
  title: string;
  summary: string;
  content: string;
  cover?: string | null;
}

export interface Stats {
  total: number;
  recent: number;
  latest: { id: number; title: string; createdAt: string }[];
}

export interface ApiResult<T> {
  code: number;
  message: string;
  data: T;
}
