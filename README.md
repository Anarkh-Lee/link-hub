# Anarkh 个人主页

一个现代化的极客风格个人主页，采用 React + Three.js 构建，具有酷炫的 3D 动画效果和深浅主题切换。

## ✨ 特性

- 🎨 **极客风格设计** - 毛玻璃效果、渐变色彩、3D 动画背景
- 🌓 **深浅主题切换** - 完美适配明暗模式
- 🎬 **3D 动画效果** - 使用 Three.js + React Three Fiber 实现
- 📱 **响应式布局** - 完美适配桌面端和移动端
- ⚡ **性能优化** - 3D 场景懒加载，流畅体验

## 🛠️ 技术栈

- **框架**: React 18 + TypeScript
- **构建工具**: Vite
- **样式**: Tailwind CSS + shadcn/ui
- **3D 渲染**: Three.js + @react-three/fiber + @react-three/drei
- **动画**: Framer Motion
- **路由**: React Router

## 📦 项目结构

```
src/
├── components/
│   ├── 3d/                 # 3D 场景组件
│   │   ├── ProfileScene.tsx
│   │   ├── BlogScene.tsx
│   │   ├── WikiScene.tsx
│   │   ├── AIScene.tsx
│   │   ├── NavScene.tsx
│   │   ├── OpenSourceScene.tsx
│   │   └── TechStackScene.tsx
│   ├── ui/                 # shadcn/ui 组件
│   ├── ProfileCard.tsx     # 个人资料卡片
│   ├── NavigationHub.tsx   # 导航卡片集合
│   ├── OpenSourceCard.tsx  # 开源项目卡片
│   ├── TechStackCard.tsx   # 技术栈卡片
│   └── ThemeToggle.tsx     # 主题切换
├── pages/
│   └── Index.tsx           # 主页
└── index.css               # 全局样式与设计系统
```

## 🚀 快速开始

### 环境要求

- Node.js 18+
- npm 或 bun

### 安装依赖

```bash
npm install
# 或
bun install
```

### 启动开发服务器

```bash
npm run dev
# 或
bun dev
```

### 构建生产版本

```bash
npm run build
# 或
bun run build
```

## 🔗 相关链接

- **个人博客**: https://anarkh.site/
- **知识库**: https://wiki.anarkh.site/
- **知识库 AI**: https://chat.anarkh.site/
- **导航站**: https://nav.anarkh.site/
- **GitHub**: https://github.com/Anarkh-Lee

## 📂 开源项目

| 项目 | 描述 | 链接 |
|------|------|------|
| visual-docker-compose | Docker Compose 可视化生成器 | [compose.anarkh.site](https://compose.anarkh.site) |
| resume-polish | 程序员简历亮点润色神器 | [refine.qzz.io](https://refine.qzz.io) |
| nous | 极简毛玻璃风格纪念日计时器 | [nous.de5.net](https://nous.de5.net/) |
| love-footprint | 3D 地球纪念网站 | [20130506.xyz](https://20130506.xyz/) |
| vitepress-starter | VitePress 知识库脚手架 | [GitHub](https://github.com/Anarkh-Lee/vitepress-starter) |
| vuepress-docs-starter | VuePress 文档脚手架 | [GitHub](https://github.com/Anarkh-Lee/vuepress-docs-starter) |
| anarkh-faq-py3 | FAQ 智能检索服务 | [GitHub](https://github.com/Anarkh-Lee/anarkh-faq-py3) |
| anarkh-qzz-io | 极简个人作品集网站 | [anarkh.qzz.io](https://anarkh.qzz.io) |

## 📄 许可证

MIT License
