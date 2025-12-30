# 快速修复推送问题

## 问题
Git 推送遇到 403 权限错误。

## 最可能的原因
Token 没有 `repo` 写权限，或者仓库有分支保护规则。

## 立即解决方案

### 方法 1：在 GitHub 网页上手动上传（5分钟）

1. **访问仓库**：https://github.com/yvettewei-yj/ai-stock-tencent-style
2. **删除现有内容**（如果有）：
   - 点击 Settings → 最下方 "Delete this repository"
   - 重新创建空仓库
3. **上传文件**：
   - 点击 "uploading an existing file"
   - 选择项目文件夹中的所有文件（**不要**选择 `.git` 文件夹）
   - 提交

### 方法 2：检查 Token 权限

1. 访问：https://github.com/settings/tokens
2. 找到你的 Token，点击编辑
3. 确保勾选：**`repo`** (完整仓库访问权限)
4. 保存后，在终端运行：
   ```bash
   cd /Users/weiyujia/ai-stock-tencent-style
   git push -u origin main --force
   ```

### 方法 3：使用 GitHub Desktop（图形界面）

1. 下载：https://desktop.github.com/
2. 使用 GitHub 账号登录
3. 添加本地仓库：`/Users/weiyujia/ai-stock-tencent-style`
4. 点击 "Publish repository"

## 当前代码已准备好 ✅

- 所有文件已提交
- 提交 ID: `c760496`
- 代码完整，可以直接使用

## 推送成功后

访问 https://vercel.com，导入仓库并部署。

