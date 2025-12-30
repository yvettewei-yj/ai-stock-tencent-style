# AI股票推荐 - 腾讯证券风格

基于Next.js和React构建的股票推荐平台，采用腾讯微证券的UI设计风格。

## 功能特性

- 📱 移动端优化的响应式设计
- 🎨 腾讯证券风格的UI界面
- 📊 股票列表展示（上升趋势、概念股、行业股）
- 🔍 市场解读和分析
- ⭐ 自选股管理
- 📈 实时行情展示

## 技术栈

- **框架**: Next.js 14
- **语言**: TypeScript
- **样式**: CSS Modules
- **UI风格**: 腾讯微证券设计规范

## 开始使用

### 安装依赖

```bash
npm install
```

### 开发模式

```bash
npm run dev
```

在浏览器中打开 [http://localhost:3000](http://localhost:3000) 查看效果。

### 构建生产版本

```bash
npm run build
npm start
```

## 项目结构

```
├── app/
│   ├── layout.tsx          # 根布局
│   ├── page.tsx            # 首页
│   ├── page.module.css     # 首页样式
│   └── globals.css         # 全局样式
├── components/
│   ├── Header.tsx           # 顶部导航栏
│   ├── MarketAnalysis.tsx  # 市场解读
│   ├── StockListCard.tsx   # 股票列表卡片
│   └── BottomNav.tsx       # 底部导航
└── types/
    └── index.ts            # TypeScript类型定义
```

## 设计特点

- **颜色方案**: 红色主题（#ff4444）用于强调和操作按钮
- **布局**: 单列垂直布局，适合移动端浏览
- **卡片设计**: 圆角卡片，浅红色背景突出推荐内容
- **表格布局**: 紧凑的股票信息表格展示
- **底部导航**: 固定底部导航栏，包含发现、自选、行情、开户

## 部署

### GitHub + Vercel 部署（推荐）

详细步骤请查看 [DEPLOY.md](./DEPLOY.md)

**快速步骤：**

1. **推送到 GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/YOUR_USERNAME/ai-stock-tencent-style.git
   git push -u origin main
   ```

2. **在 Vercel 部署**
   - 访问 [vercel.com](https://vercel.com)
   - 使用 GitHub 登录
   - 点击 "Import Project"
   - 选择你的 GitHub 仓库
   - 点击 "Deploy"（Vercel 会自动检测 Next.js 配置）

3. **完成！** Vercel 会自动分配一个 URL，例如：`https://ai-stock-tencent-style.vercel.app`

### 其他平台

项目支持部署到任何支持Next.js的平台，如：
- Netlify
- AWS Amplify
- Railway
- 自建服务器

## License

MIT

