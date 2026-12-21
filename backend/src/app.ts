import cors from 'cors';
import express from 'express';
import { errorHandler, notFoundHandler } from './middlewares/error';
import authRoutes from './routes/auth.routes';
import postRoutes from './routes/post.routes';
import statsRoutes from './routes/stats.routes';
import { ok } from './utils/response';

const app = express();

app.use(cors());
app.use(express.json({ limit: '2mb' }));

app.get('/api/health', (_req, res) => ok(res, { status: 'ok' }));
app.use('/api/auth', authRoutes);
app.use('/api/posts', postRoutes);
app.use('/api/stats', statsRoutes);

app.use('/api', notFoundHandler);
app.use(errorHandler);

export default app;
