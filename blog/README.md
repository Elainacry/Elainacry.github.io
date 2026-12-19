# 0xSec · 二进制安全学习笔记

基于 [Hugo](https://gohugo.io/) + [Stack](https://github.com/CaiJimmy/hugo-theme-stack) 搭建的博客，风格参考 [Expl0rer.Ct](https://expl0rer.top/)。
高还原特性：三栏布局、红色幽灵加载动画、MiSans + 霞鹜文楷字体、明暗模式切换、彩色分类标签、右侧目录、代码行号、GitHub 风格提示框。
补充复刻（对照参考站源码）：首页数字时钟、天气轮播（雪/雨/樱花/四叶草/萤火/枫叶/银杏，下雨时自动暗色）、NProgress 顶部进度条、返回顶部按钮、长代码块折叠、目录自动展开、中英文自动空格。

## 本地预览

双击 `start-dev.bat`，或在终端执行：

```bat
.tools\hugo\hugo.exe server -D
```

然后访问 <http://localhost:1313/>

## 写新文章

推荐使用 page bundle（方便放封面图）：

```text
content/post/my-post/
├── index.md
└── cover.webp
```

`index.md` 模板：

```markdown
---
title: "文章标题"
description: "一句话副标题（会显示在标题下方）"
date: 2026-12-15
categories:
  - CTFpwn
tags:
  - 标签1
image: "cover.webp"
---

正文（Markdown）

> [!TIP]
> 提示框支持 note / tip / important / warning / caution 五种类型
```

## 常用配置

| 想改什么 | 改哪里 |
| --- | --- |
| 站点名称、副标题 | `config/_default/languages.toml`、`config/_default/params.toml` |
| 头像 / favicon | `assets/img/avatar-breeze.webp`、`assets/img/favicon-breeze.png` |
| 导航菜单、社交链接 | `config/_default/menu.toml` |
| 分类标签颜色 | `content/categories/<分类>/_index.md` 的 `params.style` |
| 自定义样式 | `assets/scss/custom.scss` |
| 幽灵加载动画 | `assets/scss/ghost-loader.scss` + `layouts/_partials/custom/ghost-loader.html` |

## 构建与部署

### 方式一：部署到主页仓库（根路径，当前使用）

1. 双击项目根目录的 `publish-to-homepage.bat`
   - 自动克隆 `https://github.com/Elainacry/Elainacry.github.io.git` 到上级目录
   - 将博客源码镜像同步到该仓库的 `blog/` 子目录（`/MIR` 模式，自动清理旧文件）
   - 安装 `.github/workflows/deploy-blog.yml`
   - 自动提交
2. 进入 `D:\CodeArts_File\Elainacry.github.io`，执行 `git push -u origin main`
3. 主页仓库 **Settings → Pages → Build and deployment → Source** 选择 **GitHub Actions**
4. 访问 `https://elainacry.github.io/`（博客即主页，原 `Tips.html`、`WriteUp/` 保留）

> 部署工作流：Hugo Extended + Dart Sass 1.77.8，源码位于 `blog/` 子目录，构建产物输出到仓库根。

### 方式二：手动构建上传

```bat
build.bat
```

产物在 `public/`，可上传到 GitHub Pages（gh-pages 分支）、Cloudflare Pages、Vercel、Netlify 等。
手动部署时需先把 `config/_default/hugo.toml` 里的 `baseURL` 改成实际地址：

- 用户主页仓库：`https://<用户名>.github.io/`
- 项目仓库：`https://<用户名>.github.io/<仓库名>/`

## 目录结构

```text
├── config/_default/      # 站点配置（hugo / 语言 / 参数 / 菜单 / Markdown 渲染）
├── content/
│   ├── post/             # 文章（page bundle）
│   ├── page/             # 独立页面（关于、归档、搜索、链接、友链）
│   └── categories/       # 分类定义与标签颜色
├── assets/
│   ├── scss/custom.scss  # 自定义样式入口
│   ├── scss/ghost-loader.scss  # 幽灵加载动画
│   ├── img/              # 头像等图片资源
│   └── icons/            # 自定义图标（Bilibili）
├── layouts/              # 覆盖主题的模板（baseof、head、footer）
├── themes/hugo-theme-stack/    # Stack 主题
└── .tools/hugo/hugo.exe  # Hugo Extended 可执行文件
```