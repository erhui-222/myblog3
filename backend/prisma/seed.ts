import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  const username = process.env.ADMIN_USERNAME || 'admin';
  const password = process.env.ADMIN_PASSWORD || 'admin123';

  const existing = await prisma.admin.findUnique({ where: { username } });
  if (existing) {
    console.log(`管理员账号 ${username} 已存在，跳过创建`);
  } else {
    const passwordHash = await bcrypt.hash(password, 10);
    await prisma.admin.create({ data: { username, passwordHash } });
    console.log(`管理员账号已创建: ${username} / ${password}`);
  }

  const count = await prisma.post.count();
  if (count === 0) {
    await prisma.post.createMany({
      data: [
        {
          title: '欢迎来到我的博客',
          summary: '这是第一篇示例文章，你可以在后台编辑或删除它。',
          content:
            '# 欢迎来到我的博客\n\n这是一篇**示例文章**，展示 Markdown 正文渲染效果。\n\n## 我可以做什么\n\n- 在后台撰写、编辑、删除文章\n- 前台访客可以浏览所有已发布的文章\n- 所有内容都保存在本地数据库中\n\n祝你写作愉快！',
        },
        {
          title: '我的写作计划',
          summary: '记录一些关于技术、生活与思考的碎碎念。',
          content:
            '## 关于这个博客\n\n这里用来记录我的技术学习和生活感悟。\n\n> 写作是思考的另一种方式。\n\n后续会持续更新，敬请期待。',
        },
      ],
    });
    console.log('已写入 2 篇示例文章');
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
