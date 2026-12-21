import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { env } from '../config/env';

const prisma = new PrismaClient();

export async function login(username: string, password: string) {
  const admin = await prisma.admin.findUnique({ where: { username } });

  if (!admin || !(await bcrypt.compare(password, admin.passwordHash))) {
    return null;
  }

  const token = jwt.sign(
    { id: admin.id, username: admin.username },
    env.jwtSecret,
    { expiresIn: '7d' }
  );

  return { token, username: admin.username };
}
