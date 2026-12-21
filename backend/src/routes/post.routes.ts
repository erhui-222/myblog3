import { Router } from 'express';
import {
  createController,
  deleteController,
  detailController,
  listController,
  updateController,
} from '../controllers/post.controller';
import { authMiddleware } from '../middlewares/auth';
import { asyncHandler } from '../utils/asyncHandler';

const router = Router();

// 公开：访客读取文章
router.get('/', asyncHandler(listController));
router.get('/:id', asyncHandler(detailController));

// 需登录：文章增删改
router.use(authMiddleware);
router.post('/', asyncHandler(createController));
router.put('/:id', asyncHandler(updateController));
router.delete('/:id', asyncHandler(deleteController));

export default router;
