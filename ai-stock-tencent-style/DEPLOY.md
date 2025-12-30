# GitHub + Vercel 部署指南

## 第一步：推送到 GitHub

### 1. 在 GitHub 上创建新仓库

1. 访问 [GitHub](https://github.com)
2. 点击右上角的 "+" 按钮，选择 "New repository"
3. 填写仓库信息：
   - Repository name: `ai-stock-tencent-style` (或你喜欢的名字)
   - Description: `AI股票推荐平台 - 腾讯证券风格`
   - 选择 Public（公开）或 Private（私有）
   - **不要**勾选 "Initialize this repository with a README"
4. 点击 "Create repository"

### 2. 在本地初始化 Git 并推送

在终端中运行以下命令（在项目目录 `/Users/weiyujia/ai-stock-tencent-style` 中）：

```bash
# 进入项目目录
cd /Users/weiyujia/ai-stock-tencent-style

# 初始化 Git 仓库
git init

# 添加所有文件
git add .

# 创建初始提交
git commit -m "Initial commit: 腾讯证券风格股票推荐平台"

# 添加远程仓库（将 YOUR_USERNAME 替换为你的 GitHub 用户名）
git remote add origin https://github.com/YOUR_USERNAME/ai-stock-tencent-style.git

# 推送到 GitHub
git branch -M main
git push -u origin main
```

**注意**：如果 GitHub 要求身份验证，你可能需要：
- 使用 Personal Access Token（推荐）
- 或配置 SSH 密钥

### 3. 创建 Personal Access Token（如果需要）

1. 访问 GitHub Settings → Developer settings → Personal access tokens → Tokens (classic)
2. 点击 "Generate new token"
3. 选择权限：至少勾选 `repo`
4. 生成后复制 token
5. 推送时使用 token 作为密码

## 第二步：在 Vercel 上部署

### 方法一：通过 GitHub 导入（推荐）

1. 访问 [Vercel](https://vercel.com)
2. 使用 GitHub 账号登录
3. 点击 "Add New..." → "Project"
4. 在 "Import Git Repository" 中找到你的仓库 `ai-stock-tencent-style`
5. 点击 "Import"
6. 配置项目：
   - **Framework Preset**: Next.js（应该自动检测）
   - **Root Directory**: `./`（默认）
   - **Build Command**: `npm run build`（默认）
   - **Output Directory**: `.next`（默认）
   - **Install Command**: `npm install`（默认）
7. 点击 "Deploy"
8. 等待部署完成（通常 1-2 分钟）

### 方法二：使用 Vercel CLI

```bash
# 安装 Vercel CLI
npm i -g vercel

# 在项目目录中运行
cd /Users/weiyujia/ai-stock-tencent-style
vercel

# 按照提示操作：
# - 登录 Vercel 账号
# - 选择项目设置
# - 确认部署
```

## 部署后的操作

### 自动部署

- 每次推送到 GitHub 的 `main` 分支，Vercel 会自动重新部署
- 你可以在 Vercel 仪表板中查看部署历史和日志

### 自定义域名（可选）

1. 在 Vercel 项目设置中
2. 进入 "Domains" 标签
3. 添加你的自定义域名
4. 按照提示配置 DNS

### 环境变量（如果需要）

如果项目需要环境变量：
1. 在 Vercel 项目设置中
2. 进入 "Environment Variables"
3. 添加变量
4. 重新部署

## 常见问题

### 1. 构建失败

- 检查 `package.json` 中的依赖是否正确
- 查看 Vercel 构建日志中的错误信息
- 确保 Node.js 版本兼容（Vercel 默认使用 Node.js 18）

### 2. 页面显示 404

- 检查路由配置
- 确保 `next.config.js` 配置正确
- 查看 Vercel 部署日志

### 3. 样式不生效

- 确保 CSS Modules 文件扩展名正确（`.module.css`）
- 检查 `globals.css` 是否正确导入

## 快速命令参考

```bash
# Git 操作
git add .
git commit -m "你的提交信息"
git push origin main

# 本地开发
npm install
npm run dev

# 构建测试
npm run build
npm start
```

## 有用的链接

- [GitHub 文档](https://docs.github.com)
- [Vercel 文档](https://vercel.com/docs)
- [Next.js 部署文档](https://nextjs.org/docs/deployment)

