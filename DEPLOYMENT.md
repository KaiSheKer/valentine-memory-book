# 部署指引

## 当前状态
✅ 项目已完全配置好
✅ 22张照片已上传
✅ CSV内容已配置（从2025.10.25到2026.01.25的回忆）
✅ 代码已提交到Git

## 部署到Vercel（3步完成）

### 步骤1：登录Vercel
```bash
cd /Users/ericcao/CascadeProjects/valentine-memory-book
vercel login
```
这会打开浏览器，让你登录或注册Vercel账号（免费）

### 步骤2：部署项目
```bash
vercel --prod
```

部署过程会：
1. 询问项目名称（默认：valentine-memory-book）
2. 上传代码到Vercel
3. 自动构建（约2-3分钟）
4. 生成一个HTTPS链接，比如：
   `https://valentine-memory-book.vercel.app`

### 步骤3：测试链接
部署完成后，你会在终端看到链接，比如：
```
✓ Production: https://valentine-memory-book.vercel.app [3m]
```

直接用手机或电脑打开这个链接就能看到你的回忆录网站了！

---

## 当前项目内容
- **照片数量：** 22张
- **时间跨度：** 2025.10.25 - 2026.01.25
- **回忆包括：**
  - 第一次去肖老师家
  - 冒雨夜跑二沙岛
  - 完美的早餐
  - 第一次吃衢州菜
  - 第一次打边炉
  - 动物园的一天
  - 公子周威士忌吧
  - 网球、徒步、半马
  - 绝美夕阳
  - ...

## 还需要的（可选）
- **背景音乐：** 放到 `public/music/background-music.mp3`
  - 推荐曲目：River Flows In You - Yiruma
  - 如果没有音乐，网站也能正常工作，只是没有背景音乐

## 快速测试
部署前可以先本地测试：
```bash
npm run dev
# 访问 http://localhost:3000
```

---

祝情人节快乐！❤️
