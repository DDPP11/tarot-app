# 塔罗智慧 - Tarot Wisdom

一个基于 Vue 3 + TypeScript 的现代化塔罗牌占卜 Web 应用，支持移动端 PWA 安装。

## ✨ 功能特性

- 🔮 **多种牌阵**：三张牌阵、身心灵、情境-行动-结果、凯尔特十字等
- 🎴 **完整牌组**：22 张大阿卡纳牌，含正逆位解读
- ✨ **流畅动画**：洗牌、抽牌、翻牌动画效果
- 📱 **PWA 支持**：可安装到手机桌面，离线使用
- 💾 **历史记录**：保存占卜记录，随时回顾
- 🌙 **精美界面**：深色主题，神秘紫配色

## 🛠️ 技术栈

- **框架**：Vue 3 + TypeScript
- **构建**：Vite
- **路由**：Vue Router 4
- **状态**：Pinia
- **样式**：Tailwind CSS
- **动画**：GSAP + CSS Animations
- **图标**：Lucide Vue
- **PWA**：Vite PWA Plugin

## 📦 项目结构

```
tarot-app/
├── public/                 # 静态资源
├── src/
│   ├── assets/            # 资源文件
│   │   └── styles/        # 全局样式
│   ├── components/        # 组件
│   │   └── tarot/         # 塔罗牌相关组件
│   ├── composables/       # 组合式函数
│   ├── data/              # 静态数据
│   │   ├── majorArcana.ts # 大阿卡纳数据
│   │   └── spreads.ts     # 牌阵数据
│   ├── router/            # 路由配置
│   ├── stores/            # Pinia 状态
│   ├── types/             # TypeScript 类型
│   ├── utils/             # 工具函数
│   ├── views/             # 页面视图
│   ├── App.vue            # 根组件
│   └── main.ts            # 入口文件
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── tailwind.config.js
```

## 🚀 开发运行

### 安装依赖

```bash
cd tarot-app
npm install
```

### 启动开发服务器

```bash
npm run dev
```

访问 http://localhost:5173

### 构建生产版本

```bash
npm run build
```

构建后的文件在 `dist` 目录

### 预览生产构建

```bash
npm run preview
```

## 📱 部署到 Vercel（推荐）

1. 将代码推送到 GitHub
2. 登录 [Vercel](https://vercel.com)
3. 导入项目
4. 使用默认设置部署

部署后手机访问网址即可，支持添加到主屏幕。

## 📝 数据说明

### 塔罗牌数据

目前包含 22 张大阿卡纳牌：
- 愚人(The Fool) 到 世界(The World)
- 每张牌包含：名称、编号、关键词、正逆位含义

### 牌阵数据

1. **三张牌阵** - 过去/现在/未来
2. **身心灵牌阵** - 思想/身体/灵魂
3. **情境-行动-结果** - 清晰的问题解决
4. **凯尔特十字** - 最全面的10张牌阵

## 🔮 使用流程

1. **选择牌阵** - 根据问题选择合适的牌阵
2. **专注问题** - 在心中默念你想问的问题
3. **洗牌** - 观看洗牌动画，集中精神
4. **抽牌** - 一张一张抽取塔罗牌
5. **查看解读** - 查看每张牌的含义和整体解读

## 🎨 自定义主题

修改 `tailwind.config.js` 中的颜色配置：

```javascript
colors: {
  mystical: {
    // 神秘紫色调
  },
  cosmic: {
    // 深邃蓝色调
  },
  gold: {
    // 金色点缀
  }
}
```

## 📄 开源协议

MIT License

## 🙏 致谢

- 图标：[Lucide](https://lucide.dev)
- 字体：Google Fonts
- 灵感：Rider-Waite 塔罗牌

---

Made with 💜 and Vue 3
