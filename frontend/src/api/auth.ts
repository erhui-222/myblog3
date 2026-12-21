import request, { clearToken, setToken } from './client';

export async function login(username: string, password: string) {
  const data = await request<{ token: string; username: string }>('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify({ username, password }),
  });
  setToken(data.token);
  return data;
}

export function logout() {
  clearToken();
}
