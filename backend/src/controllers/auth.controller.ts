import { Request, Response } from 'express';
import { login } from '../services/auth.service';
import { fail, ok } from '../utils/response';

export async function loginController(req: Request, res: Response) {
  const { username, password } = req.body || {};

  if (typeof username !== 'string' || typeof password !== 'string' || !username || !password) {
    return fail(res, 400, '请输入账号和密码');
  }

  const result = await login(username, password);
  if (!result) {
    return fail(res, 401, '账号或密码错误', 401);
  }

  return ok(res, result, '登录成功');
}
