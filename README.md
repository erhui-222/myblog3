# MyBlog 个人博客系统

一个前后端分离的个人博客系统，包含**用户端**（首页、文章详情、关于我）和**博主管理后台**（登录、仪表盘、文章增删改查）。

## 技术栈

| 层 | 技术 |
| --- | --- |
| 前端 | React 18 + Vite + TypeScript + React Router + Tailwind CSS |
| 后端 | Node.js + Express + TypeScript |
| 数据库 | SQLite（Prisma ORM） |
| 鉴权 | JWT + bcrypt |

## 快速启动

### 1. 后端

```bash
cd backend
npm install
npm run db:init      # 建表 + 生成客户端 + 写入示例数据
npm run dev          # 启动于 http://localhost:3001
```

默认管理员账号：`admin` / `admin123`（在 `backend/.env` 中修改）。

### 2. 前端

```bash
cd frontend
npm install
npm run dev          # 启动于 http://localhost:5173
```

浏览器打开 http://localhost:5173 ，后台入口在右上角「后台登录」。

> 开发环境下前端已配置代理，`/api` 请求会自动转发到 3001 端口，无需处理跨域。

## 目录结构

```
myblog/
├── backend/
│   ├── prisma/          # 数据库模型与种子数据
│   └── src/
│       ├── config/      # 环境变量
│       ├── middlewares/ # 鉴权与错误处理
│       ├── routes/      # 路由
│       ├── controllers/ # 控制器
│       ├── services/    # 业务逻辑
│       ├── types/       # 类型定义
│       └── utils/       # 响应封装等
└── frontend/
    └── src/
        ├── api/         # 请求封装
        ├── components/  # 通用组件
        ├── layouts/     # 布局
        ├── pages/       # 页面（public / admin）
        ├── router/      # 路由配置
        └── types/       # 类型定义
```

## API 接口

| 方法 | 路径 | 说明 | 需登录 |
| --- | --- | --- | --- |
| POST | `/api/auth/login` | 登录 | 否 |
| GET | `/api/posts` | 文章列表（支持 `keyword` 搜索） | 否 |
| GET | `/api/posts/:id` | 文章详情 | 否 |
| POST | `/api/posts` | 新增文章 | 是 |
| PUT | `/api/posts/:id` | 编辑文章 | 是 |
| DELETE | `/api/posts/:id` | 删除文章 | 是 |
| GET | `/api/stats` | 文章统计 | 是 |

## 生产部署

```bash
# 后端
cd backend && npm run build && npm run prisma:generate
pm2 start dist/server.js --name myblog-api

# 前端
cd frontend && npm run build
# 将 dist/ 目录交给 Nginx 托管，并配置 /api 反向代理到 http://localhost:3001
```

Nginx 参考配置：

```nginx
server {
    listen 80;
    server_name your-domain.com;
    root /path/to/frontend/dist;
    location / { try_files $uri $uri/ /index.html; }
    location /api/ { proxy_pass http://localhost:3001; }
}
```
