# Luminesyx's Blog

个人博客，基于 [Astro](https://astro.build/) 和 [Gyoza](https://github.com/lxchapu/astro-gyoza) 主题构建，内容由旧的 AstroPaper 博客迁移并重新整理。

- 站点地址：https://blog.walterfang.site/
- 作者：Luminesyx
- 技术栈：Astro 4、React、Tailwind CSS、Framer Motion、Jotai、Pagefind、Waline

## 功能特性

- 文章、归档、分类、标签、RSS 和站点地图
- 支持 Markdown / MDX 内容，数学公式使用 KaTeX 渲染
- 全站使用霞鹜文楷（LXGW WenKai）字体
- 明暗主题切换，特殊日期自动变灰
- 主题色支持自定义：
  - 第一次访问时随机选择一个预设配色并持久化
  - 右上角主题色按钮可以打开配色面板
  - 支持 10 个预设配色和自定义取色
  - 选择结果保存在浏览器 `localStorage` 中，切换页面不会变化
- 基于 Pagefind 的全文搜索，开发模式和生产构建都可以使用
- 基于 Waline 的评论系统
- 支持赞助二维码
- 友链页面自动读取 `src/content/friends/` 下的 YAML 数据
- 站点地图通过自定义 Astro 端点实时生成，开发模式也可访问
- 响应式布局，支持 Swup 页面切换动画

## 本地运行

### 环境要求

- Node.js >= 18.18.0
- pnpm

### 安装依赖

```sh
pnpm install
```

### 开发

```sh
pnpm dev
```

默认运行在 `http://localhost:4321/`。

> 搜索功能依赖 Pagefind 索引。首次克隆仓库后如果还没有 `public/pagefind/`，请先执行一次 `pnpm build` 生成搜索索引，然后再启动开发服务器。

### 构建与预览

```sh
pnpm build
pnpm preview
```

`pnpm build` 会依次执行：

1. `astro check`：检查 Astro 类型
2. `astro build`：生成静态站点到 `dist/`
3. `pagefind --site dist`：生成搜索索引
4. 将 Pagefind 索引复制到 `public/pagefind/`，供开发模式使用

### 其他命令

| 命令               | 说明                                     |
| ------------------ | ---------------------------------------- |
| `pnpm new-post`    | 交互式创建新文章                         |
| `pnpm new-friend`  | 交互式添加友链                           |
| `pnpm new-project` | 交互式添加项目数据（项目页面目前未启用） |
| `pnpm lint`        | 使用 Prettier 格式化所有文件             |
| `pnpm astro`       | 直接运行 Astro CLI                       |

## 目录结构

```text
├── public/
│   ├── fonts/                         # 图标字体
│   ├── sponsor/wechat.png             # 微信赞助码
│   ├── luminesyx-favicon.svg          # 圆形站点图标
│   ├── luminesyx-favicon.ico          # 多尺寸 ICO 图标
│   ├── luminesyx-favicon-16.png
│   ├── luminesyx-favicon-32.png
│   ├── luminesyx-apple-touch-icon.png # 苹果设备方形图标
│   ├── default-og.jpg
│   └── pagefind/                      # 构建生成的搜索索引（已 gitignore）
├── scripts/                           # 新建文章、友链等脚本
├── src/
│   ├── assets/
│   │   ├── images/                    # 文章图片
│   │   └── signature.svg              # 文章底部签名
│   ├── components/                    # 页面组件
│   │   ├── header/                    # 顶部导航、搜索、主题色按钮
│   │   ├── head/                      # Meta、主题色注入、统计等
│   │   ├── comment/                   # Waline 评论组件
│   │   ├── post/                      # 文章相关组件
│   │   └── ...
│   ├── content/
│   │   ├── config.ts                  # 内容集合 schema
│   │   ├── posts/                     # 文章 Markdown
│   │   ├── friends/                   # 友链 YAML
│   │   ├── projects/                  # 项目 YAML（页面未启用）
│   │   └── spec/                      # 关于、友链等独立页面
│   ├── layouts/                       # 页面布局
│   ├── pages/                         # 页面路由
│   │   ├── sitemap-index.xml.ts       # 站点地图索引
│   │   └── sitemap-0.xml.ts           # 站点地图 URL 列表
│   ├── plugins/                       # Markdown 插件
│   ├── store/                         # Jotai 状态
│   ├── styles/                        # 全局、Markdown、代码高亮样式
│   ├── utils/
│   │   ├── accentColor.ts             # 主题色持久化与计算
│   │   ├── content.ts                 # 文章、分类、标签工具函数
│   │   └── theme.ts                   # 明暗主题工具
│   └── config.json                    # 站点配置
├── astro.config.js
├── tailwind.config.ts
├── package.json
└── README.md
```

## 站点配置

主要配置在 `src/config.json`：

| 字段                                          | 说明                                   |
| --------------------------------------------- | -------------------------------------- |
| `site.url`                                    | 站点地址，影响 RSS、站点地图和分享链接 |
| `site.title`                                  | 站点标题                               |
| `site.description`                            | SEO 描述                               |
| `site.keywords`                               | SEO 关键词                             |
| `site.favicon`                                | 浏览器图标路径                         |
| `site.appleTouchIcon`                         | 苹果桌面图标路径                       |
| `author.name`                                 | 作者名                                 |
| `author.twitterId`                            | Twitter/X 账号，用于 Open Graph        |
| `author.avatar`                               | 头像地址                               |
| `hero.name` / `hero.bio` / `hero.description` | 首页 Hero 文案                         |
| `hero.socials`                                | 首页社交链接                           |
| `hero.yiyan`                                  | 首页一言                               |
| `color.accent`                                | 主题色预设列表                         |
| `color.bg` / `color.text` / `color.border`    | 明暗主题基础色                         |
| `menus`                                       | 顶部导航菜单                           |
| `posts.perPage`                               | 首页每页文章数                         |
| `footer.startTime`                            | 博客开始时间                           |
| `waline.serverURL`                            | Waline 服务端地址，留空则隐藏评论区    |
| `sponsor.wechat`                              | 赞助二维码图片地址                     |
| `analytics`                                   | 网站统计配置，默认关闭                 |

### 主题色

主题色逻辑位于 `src/utils/accentColor.ts`，样式注入在 `src/components/head/AccentColorInjector.astro`，按钮组件在 `src/components/header/AccentColorButton.tsx`。

- 首次访问会从 `color.accent` 中随机选一组预设色并写入 `localStorage` 的 `gyoza-accent-color`
- 点击右上角调色盘按钮打开面板，选择预设色或自定义颜色都会立即生效并保存
- 深色模式的强调色会根据所选颜色自动计算提亮版本

### Waline 评论

评论区组件位于 `src/components/comment/Waline.tsx`，配置步骤如下：

1. 参考 [Waline 官方文档](https://waline.js.org/guide/get-started/) 部署服务端
2. 在 `src/config.json` 中填写 `waline.serverURL`
3. 重新构建或重启开发服务器

`serverURL` 为空时，文章页不会渲染评论区。当前评论相关选项（登录方式、表情包、图片上传等）在 `Waline.tsx` 中直接配置。

### 搜索

搜索使用 [Pagefind](https://pagefind.app/)。构建时会在 `dist/pagefind/` 生成索引并复制到 `public/pagefind/`，`public/pagefind/` 已被加入 `.gitignore`。

开发模式下需要先执行一次 `pnpm build` 生成索引，之后修改代码时搜索仍可正常使用；新增或修改文章后重新构建即可更新索引。

### 站点地图

站点地图由两个 Astro 端点生成：

- `/sitemap-index.xml`
- `/sitemap-0.xml`

包含首页分页、文章页、归档页、标签页、分类页以及 `src/content/spec/` 中的页面。开发模式和生产构建下都可以直接访问，`robots.txt` 也指向 `sitemap-index.xml`。

## 写文章

文章放在 `src/content/posts/`，文件格式为 Markdown。Frontmatter 示例：

```md
---
title: 文章标题
date: 2025-08-09T04:59:04.866Z
lastMod: 2026-07-31T19:06:00.000Z
summary: 文章摘要
category: OI
tags:
  - OI
  - Math
comments: true
draft: false
sticky: 0
slug: custom-slug
---

正文内容
```

字段说明：

| 字段       | 必填 | 说明                                             |
| ---------- | ---- | ------------------------------------------------ |
| `title`    | 是   | 文章标题                                         |
| `date`     | 是   | 发布日期                                         |
| `lastMod`  | 否   | 最后修改日期                                     |
| `summary`  | 否   | 文章摘要，用于卡片、RSS 和搜索展示               |
| `cover`    | 否   | 封面图                                           |
| `category` | 否   | 分类名称，例如 `OI`、`生活`、`数学`              |
| `tags`     | 否   | 标签数组                                         |
| `comments` | 否   | 是否显示评论，默认 `true`                        |
| `draft`    | 否   | 是否为草稿                                       |
| `sticky`   | 否   | 置顶权重，数字越大越靠前                         |
| `slug`     | 否   | 自定义文章 URL 路径，最终地址为 `/posts/<slug>/` |

文章中的本地图片放在 `src/assets/images/`，可以使用相对路径引用：

```md
![](../../assets/images/你的目录/图片.webp)
```

## 友链

友链数据位于 `src/content/friends/*.yaml`：

```yaml
title: 网站名称
description: 一句话介绍
link: https://example.com
avatar: https://example.com/avatar.png
```

友链页面内容在 `src/content/spec/friends.md`。

## 独立页面

`src/content/spec/` 下的 Markdown 会自动生成对应路由：

- `about.md` -> `/about/`
- `friends.md` -> `/friends/`

Frontmatter 格式：

```md
---
title: 页面标题
description: 页面描述
comments: false
---
```

## 部署

执行 `pnpm build`，将生成的 `dist/` 目录部署到任意静态托管平台即可，例如 Vercel、Cloudflare Pages 或自己的服务器。

- 构建命令：`pnpm build`
- 输出目录：`dist`

## 字体与图标

- 正文字体：霞鹜文楷（`lxgw-wenkai-webfont`）
- 代码字体：等宽字体栈
- 站点图标：由 `luminesyx.png` 生成的圆形 favicon 和方形 Apple Touch Icon
- 数学公式：KaTeX

## 致谢

- [Astro](https://astro.build/)
- [Gyoza](https://github.com/lxchapu/astro-gyoza)
- [LXGW WenKai](https://github.com/lxgw/LxgwWenkai)
- [Waline](https://waline.js.org/)
- [Pagefind](https://pagefind.app/)

## License

[MIT](./LICENSE)
