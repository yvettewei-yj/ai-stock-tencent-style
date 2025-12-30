# Node.js 安装指南

您的系统需要安装 Node.js 和 npm 才能运行本项目。

## 方法一：使用 Homebrew 安装（推荐）

### 1. 安装 Homebrew（如果还没有安装）

在终端中运行：

```bash
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
```

### 2. 安装 Node.js

```bash
brew install node
```

### 3. 验证安装

```bash
node --version
npm --version
```

## 方法二：使用 nvm 安装（推荐用于多版本管理）

### 1. 安装 nvm

```bash
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
```

### 2. 重新加载 shell 配置

```bash
source ~/.zshrc
```

### 3. 安装 Node.js LTS 版本

```bash
nvm install --lts
nvm use --lts
```

### 4. 验证安装

```bash
node --version
npm --version
```

## 方法三：直接从官网下载安装

1. 访问 [Node.js 官网](https://nodejs.org/)
2. 下载 macOS 安装包（推荐 LTS 版本）
3. 运行安装程序
4. 按照提示完成安装

## 安装完成后

安装完 Node.js 后，在项目目录中运行：

```bash
cd /Users/weiyujia/ai-stock-tencent-style
npm install
npm run dev
```

然后在浏览器中打开 `http://localhost:3000` 查看项目。

## 常见问题

### 如果安装后仍然提示 "command not found"

1. 重新打开终端窗口
2. 或者运行：`source ~/.zshrc`
3. 检查 PATH 环境变量：`echo $PATH`

### 如果使用 Homebrew 安装后找不到命令

运行以下命令添加 Homebrew 到 PATH：

```bash
echo 'eval "$(/opt/homebrew/bin/brew shellenv)"' >> ~/.zshrc
eval "$(/opt/homebrew/bin/brew shellenv)"
```

