

<p align="center">
  <img src="public/file.svg" alt="SketchToArt Logo" width="80" height="80" />
</p>

<h1 align="center">SketchToArt</h1>

<p align="center">
  <strong>AI 草图变画 — 把随手涂鸦变成精美画作</strong><br/>
  在画布上画草图，选择艺术风格，AI 秒级生成精美作品
</p>

<p align="center">
  <a href="https://nextjs.org"><img src="https://img.shields.io/badge/Next.js-16-black?logo=next.js&logoColor=white" alt="Next.js" /></a>
  <a href="https://tldraw.dev"><img src="https://img.shields.io/badge/tldraw-v4-blue" alt="tldraw" /></a>
  <a href="https://open.bigmodel.cn"><img src="https://img.shields.io/badge/CogView-3--Plus-orange" alt="CogView" /></a>
  <a href="https://www.typescriptlang.org"><img src="https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white" alt="TypeScript" /></a>
  <a href="https://tailwindcss.com"><img src="https://img.shields.io/badge/Tailwind_CSS-4-38B2AC?logo=tailwindcss&logoColor=white" alt="Tailwind" /></a>
  <img src="https://img.shields.io/badge/License-MIT-green.svg" alt="License" />
</p>

<p align="center">
  <a href="https://github.com/ycbing/sketch-to-art">GitHub</a>
</p>

## 📸 效果预览

<div align="center">
  <img src="docs/create-page.jpg" alt="创作页面" width="800" />
  <p><em>创作页面 — 画布绘制 + 风格选择 + 一键生成</em></p>
</div>

<div align="center">
  <img src="docs/style-selector.jpg" alt="12种艺术风格" width="800" />
  <p><em>12 种艺术风格，覆盖水彩、油画、二次元、国风等主流风格</em></p>
</div>

<div align="center">
  <img src="docs/result.jpg" alt="生成结果" width="800" />
  <p><em>AI 生图结果 — 草图秒变精美画作</em></p>
</div>

<div align="center">
  <img src="docs/dashboard.jpg" alt="作品管理" width="800" />
  <p><em>Dashboard — 管理所有创作作品</em></p>
</div>

---

## ✨ 功能亮点

- 🎨 **专业画布** — 基于 tldraw v4，支持画笔、橡皮擦、形状等工具
- 🧠 **AI 智能识别** — 自动检测草图内容，优化提示词生成
- 🖼️ **12 种艺术风格** — 水彩、油画、二次元、国风、赛博朋克等
- ⚡ **双模型引擎** — 智谱 CogView-3-Plus（文生图）+ 阿里万相 wan2.7（真正的图生图）
- 📦 **COS 云存储** — 腾讯云 COS 私有桶 + 签名 URL 安全访问
- 💰 **积分系统** — 注册送 50 积分，生图 3 积分/张，每日签到 +10 积分
- 🌙 **深色主题** — 支持 light/dark 双主题切换
- 📱 **响应式** — 桌面端和移动端均可使用

## 🎨 12 种艺术风格

| 风格 | 描述 |
|------|------|
| 🖌️ 水彩风 | 透明水彩晕染，笔触自然流淌 |
| 🖼️ 油画风 | 浓郁色彩，厚涂质感，古典光影 |
| 📐 扁平插画 | 干净矢量形状，纯色块，现代感 |
| 🔮 3D 渲染 | 照片级 CGI，体积光，物理材质 |
| 🌸 二次元 | 日式动漫风格，赛璐珞上色 |
| 🎋 国风水墨 | 传统水墨画，禅意留白 |
| 👾 像素风 | 复古 16-bit 游戏美学 |
| 🌃 赛博朋克 | 霓虹都市，未来科技感 |
| ✏️ 素描 | 专业铅笔素描，精细排线 |
| 💎 低多边形 | 几何切面，彩色渐变 |
| 🎪 复古海报 | 中世纪平面设计，做旧纹理 |
| ⬜ 极简主义 | 干净线条，大量留白 |

## 🚀 快速开始

### 环境要求

- Node.js 18+
- PostgreSQL 14+
- pnpm 9+

### 安装

```bash
git clone https://github.com/ycbing/sketch-to-art.git
cd sketch-to-art

cp .env.example .env.local
# 编辑 .env.local，填入 API Key

pnpm install
pnpm run db:push    # 初始化数据库
pnpm run dev
```

打开 [http://localhost:3006](http://localhost:3006)

### 生产部署

```bash
pnpm run build
node .next/standalone/projects/sketch-to-art/server.js
# 或使用 PM2
pm2 start start-standalone.sh --name sketch-to-art
```

## 🛠️ 技术栈

| 技术 | 用途 |
|------|------|
| [Next.js 16](https://nextjs.org/) | 全栈框架 (App Router, RSC) |
| [TypeScript 5](https://www.typescriptlang.org/) | 类型安全 |
| [tldraw v4](https://tldraw.dev/) | 专业画布绘图 |
| [PostgreSQL](https://www.postgresql.org/) + [Drizzle ORM](https://orm.drizzle.team/) | 数据持久化 |
| [NextAuth v5](https://authjs.dev/) | 用户认证 |
| [腾讯云 COS](https://cloud.tencent.com/product/cos) | 图片存储 |
| [智谱 CogView](https://open.bigmodel.cn/) | AI 文生图 |
| [阿里万相](https://dashscope.aliyuncs.com/) | AI 图生图 (wan2.7-image-pro) |
| Tailwind CSS 4 | 样式系统 |

## 📁 项目结构

```
sketch-to-art/
├── app/
│   ├── api/                  # API 路由
│   │   ├── artworks/         # 作品 CRUD
│   │   ├── auth/             # 登录/注册
│   │   ├── credits/          # 积分系统
│   │   ├── generate/         # AI 生图（单张/批量）
│   │   ├── gallery/          # 公共画廊
│   │   ├── styles/           # 风格列表
│   │   ├── tasks/            # 异步任务管理
│   │   └── uploads/          # COS 文件代理
│   ├── create/               # 创作页（画布 + 生图）
│   ├── dashboard/            # 作品管理
│   ├── demo/                 # 快速体验（预设草图）
│   ├── gallery/              # 公共画廊
│   ├── home/                 # 首页
│   ├── pricing/               # 定价页
│   ├── signin/               # 登录
│   ├── signup/               # 注册
│   ├── (marketing)/           # 营销页组件
│   └── layout.tsx            # 根布局
├── components/                # React 组件
│   ├── ui/                   # 基础 UI 组件
│   ├── CanvasPanel.tsx        # tldraw 画布
│   └── StyleSelector.tsx      # 风格选择器
├── lib/
│   ├── ai/                    # AI 生图引擎
│   │   ├── providers/          # CogView / DALL-E / 万相
│   │   └── task-manager.ts    # 异步任务队列
│   ├── db/                     # Drizzle Schema
│   ├── styles.ts               # 12 种风格预设
│   └── cos.ts                  # COS 上传工具
├── public/
│   └── examples/               # Demo 草图素材
└── start-standalone.sh         # PM2 启动脚本
```

## ⚙️ 环境变量

### 必需

| 变量 | 说明 | 示例 |
|------|------|------|
| `DATABASE_URL` | PostgreSQL 连接字符串 | `postgresql://user:pass@localhost:5432/sketch_to_art` |
| `NEXTAUTH_SECRET` | 认证密钥 | 随机字符串 |
| `GLM_API_KEY` | 智谱 API Key | `xxx.xxx` |
| `GLM_BASE_URL` | 智谱 API 地址 | `https://open.bigmodel.cn/api/paas/v4` |
| `IMAGE_MODEL` | 生图模型 | `cogview-3-plus` |

### 可选

| 变量 | 说明 | 默认值 |
|------|------|--------|
| `DASHSCOPE_API_KEY` | 阿里百炼 API Key（图生图） | — |
| `COS_SECRET_ID` | 腾讯云 COS SecretId | — |
| `COS_SECRET_KEY` | 腾讯云 COS SecretKey | — |
| `COS_BUCKET` | COS 存储桶名 | — |
| `COS_REGION` | COS 区域 | `ap-shanghai` |

## 📊 数据库

使用 Drizzle ORM，主要表：

| 表 | 说明 |
|----|------|
| `users` | 用户信息 |
| `accounts` | NextAuth 账户 |
| `artworks` | 作品（草图 URL + 生成图 URL + 风格 + 积分） |
| `credits` | 积分记录 |

```bash
# 推送 Schema 到数据库
pnpm run db:push

# 打开 Drizzle Studio
pnpm run db:studio
```

## 📝 更新日志

### v0.1.0 (2026-05-27)
- ✅ MVP 完成
- ✅ tldraw v4 专业画布
- ✅ 12 种艺术风格
- ✅ 智谱 CogView-3-Plus 文生图
- ✅ 阿里万相 wan2.7-image-pro 图生图
- ✅ 腾讯云 COS 私有桶存储
- ✅ 积分系统（注册送 50，生图扣 3）
- ✅ 作品管理（查看/删除）
- ✅ 公共画廊
- ✅ 快速体验（预设草图）
- ✅ 深色/浅色双主题
- ✅ 响应式适配

## 🤝 贡献

欢迎贡献！请先阅读 [CONTRIBUTING.md](./CONTRIBUTING.md)。

## 📄 License

[MIT](./LICENSE)

## 🔗 友情链接

[Linux.do](https://linux.do/) — Linux 中文社区
