# 💕 情人节时光回忆录

一个复古胶片风格的照片回忆录网站，专为情人节制作。

## 快速开始

### 1. 准备照片

将你的照片放到 `public/photos/` 文件夹：
- 命名为：photo-001.jpg, photo-002.jpg, ...
- 格式：JPG或PNG
- iPhone HEIC格式需先转换为JPG

### 2. 编辑内容

编辑 `public/photos.csv` 文件：

```csv
image,date,location,title,story
photo-001.jpg,2024.03.15,星巴克,那个下午你说,还记得我们在咖啡馆...
photo-002.jpg,2024.05.20,外滩,第一次看夜景,那天风很大...
```

### 3. 添加音乐

将背景音乐放到 `public/music/background-music.mp3`

推荐：River Flows In You - Yiruma

### 4. 本地开发

```bash
npm install
npm run dev
```

访问 http://localhost:3000

### 5. 部署到Vercel

```bash
npm install -g vercel
vercel login
vercel
```

## 功能特性

- ✅ 复古胶片视觉效果（噪点、暗角、胶卷边框）
- ✅ 自动播放背景音乐（淡入效果）
- ✅ 键盘导航（← → 方向键）
- ✅ 触摸滑动（移动端）
- ✅ CSV内容管理（用Excel编辑）
- ✅ 响应式设计（手机电脑完美展示）
- ✅ Vercel一键部署（HTTPS + 全球CDN）

## 技术栈

- Next.js 15
- Tailwind CSS
- Papa Parse (CSV解析)
- Lucide React (图标)
- Vercel (部署)

## 项目结构

```
valentine-memory-book/
├── app/
│   ├── layout.tsx          # 全局布局和字体配置
│   ├── page.tsx            # 主页面组件
│   └── globals.css         # 全局样式（胶片效果）
├── components/
│   ├── MusicPlayer.tsx    # 音乐播放器
│   ├── PhotoDisplay.tsx   # 照片展示
│   └── Navigation.tsx     # 导航控制
├── lib/
│   └── parseCSV.ts        # CSV解析工具
├── hooks/
│   └── useSwipe.ts        # 滑动手势
├── types/
│   └── photo.ts           # TypeScript类型
├── public/
│   ├── photos/           # 照片文件夹
│   ├── music/            # 音乐文件夹
│   └── photos.csv        # 内容配置文件
└── README.md
```

## 更新内容

1. 添加新照片到 `public/photos/`
2. 编辑 `public/photos.csv` 添加对应记录
3. 重新部署：`vercel --prod`

## 许可证

MIT License - 专为爱制作 ❤️
