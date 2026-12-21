import request from './client';
import { Post, PostInput, Stats } from '../types';

export function getPosts(keyword?: string) {
  const query = keyword ? `?keyword=${encodeURIComponent(keyword)}` : '';
  return request<Post[]>(`/api/posts${query}`);
}

export function getPost(id: number | string) {
  return request<Post>(`/api/posts/${id}`);
}

export function createPost(input: PostInput) {
  return request<Post>('/api/posts', {
    method: 'POST',
    body: JSON.stringify(input),
  });
}

export function updatePost(id: number, input: PostInput) {
  return request<Post>(`/api/posts/${id}`, {
    method: 'PUT',
    body: JSON.stringify(input),
  });
}

export function deletePost(id: number) {
  return request<null>(`/api/posts/${id}`, { method: 'DELETE' });
}

export function getStats() {
  return request<Stats>('/api/stats');
}
