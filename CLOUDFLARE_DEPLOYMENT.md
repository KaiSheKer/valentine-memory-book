# 部署到 Cloudflare Pages

## 当前状态
✅ 项目已成功构建
✅ 生产版本已生成（.next 目录）
✅ 22张照片已转换并优化
✅ 所有功能正常工作

## 方法1：通过 Cloudflare Pages 仪表板部署（最简单）

### 步骤 1：上传项目文件
1. 访问 [Cloudflare Pages Dashboard](https://dash.cloudflare.com/)
2. 点击 **"Create application"**
3. 选择 **"Upload Assets"**
4. 将以下文件和文件夹拖拽上传：
   ```
   valentine-memory-book/
   ├── .next/          # 构建输出（整个文件夹）
   ├── public/           # 静态资源
   │   ├── photos/    # 22张照片
   │   ├── music/     # 音乐文件
   │   └── photos.csv  # 照片数据
   ├── app/             # Next.js App Router
   ├── components/      # React 组件
   ├── lib/            # 工具函数
   ├── package.json
   ├── tsconfig.json
   ├── next.config.ts
   └── tailwind.config.ts
   ```

### 步骤 2：配置构建设置
1. **Framework preset**: 选择 `Next.js`
2. **Build command**: 留空（Cloudflare 会自动检测）
3. **Build output directory**: 设置为 `.next`
4. 点击 **"Deploy"**

### 步骤 3：配置自定义域名
1. 部署完成后，点击 **"Custom domains"**
2. 添加你在 Cloudflare 购买的域名
3. 按照指引配置 DNS 记录

---

## 方法2：通过 Git 仓库部署（推荐，支持自动更新）

### 步骤 1：推送到 GitHub
```bash
cd /Users/ericcao/CascadeProjects/valentine-memory-book
git add .
git commit -m "feat: 完成情人节回忆录网站"
git push origin main
```

### 步骤 2：连接 GitHub 到 Cloudflare Pages
1. 访问 [Cloudflare Pages Dashboard](https://dash.cloudflare.com/)
2. 点击 **"Create application"**
3. 选择 **"Connect to Git"**
4. 授权连接到你的 GitHub 账号
5. 选择 `valentine-memory-book` 仓库
6. 配置构建设置：
   - **Framework preset**: `Next.js`
   - **Build command**: `npm run build`
   - **Build output directory**: `.next`
7. 点击 **"Save and Deploy"**

### 步骤 3：配置自定义域名
部署完成后，在 Pages 设置中添加你的域名

---

## 方法3：使用 Wrangler CLI（高级用户）

```bash
# 安装 Wrangler CLI
npm install -g wrangler

# 登录 Cloudflare
wrangler login

# 部署
cd /Users/ericcao/CascadeProjects/valentine-memory-book
wrangler pages deploy .next --project-name=valentine-memory-book
```

---

## 环境变量（可选）

如果需要在部署时设置环境变量：

```bash
# 通过 wrangler
wrangler pages secret put NODE_ENV production
```

或在 Cloudflare Dashboard 中添加环境变量。

---

## 验证部署

部署完成后，访问你的域名检查：
- ✅ 首页能正常加载
- ✅ 照片能显示（22张）
- ✅ 导航按钮在底部中央
- ✅ 音乐播放按钮在右上角
- ✅ 点击音乐按钮能播放音乐
- ✅ 可以切换浏览所有照片

---

## 域名配置提示

如果你在 Cloudflare 买了域名（例如 `yourdomain.com`），可以：

1. 在 Cloudflare Pages 项目中添加自定义域名
2. 设置 DNS 记录：
   - 类型：`CNAME`
   - 名称：`@` 或 `www`
   - 目标：`your-project.pages.dev`（Cloudflare 提供的默认域名）
3. 等待 DNS 生效（通常几分钟到几小时）

或者使用 Cloudflare DNS 托管，完全控制你的域名。

---

## 文件大小参考

- 总构建输出：约 **112 KB**
- 首次加载 JS：约 **102 KB**
- 符合 Cloudflare Pages 免费计划的限制（单个文件 25 MB）

---

## 故障排除

**如果部署后照片不显示：**
- 检查 `public/photos/` 目录是否正确上传
- 验证路径大小写（`/photos/photo-001.JPG`）

**如果音乐不播放：**
- 确认 `public/music/background.mp3` 文件存在
- 检查浏览器控制台是否有错误

**如果样式不正确：**
- 确认 `public/photos.csv` 文件已上传
- 检查 Tailwind CSS 是否正确构

---

## 更新网站

部署后，如需更新内容：

**方法 1：更新 CSV**
直接编辑 `public/photos.csv`，推送更新

**方法 2：添加照片**
1. 将新照片放入 `public/photos/`
2. 在 `public/photos.csv` 添加对应记录
3. 推送更新到 Git
4. Cloudflare 会自动重新部署

---

祝你情人节快乐！❤️
