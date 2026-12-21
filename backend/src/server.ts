import app from './app';
import { env } from './config/env';

app.listen(env.port, () => {
  console.log(`MyBlog API 已启动: http://localhost:${env.port}`);
});
