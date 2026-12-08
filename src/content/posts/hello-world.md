---
title: 这个博客是怎么搭起来的
description: 从零开始的一个 Astro 站点：为什么不用现成主题、目录结构长什么样、以及以后怎么加一篇文章。
date: 2026-12-02
category: 技术
tags: [Astro, 建站, CSS]
---

这个站是从零手写的，没有套现成主题。写下这篇当作给未来的自己（以及偶然路过的你）的说明书。

## 为什么不用现成主题

主流主题都很好用，但它们有三件事让我不舒服：

1. **默认带的东西太多**：评论、统计、字体 CDN、社交分享按钮，一上来就是几十个请求。
2. **改起来是逆向工程**：想调一个间距，得先找到它藏在三层嵌套的变量里。
3. **长得都一样**：用的人多了，翻十个博客九个同款，反而看不出是谁的。

手写的成本其实比想象中低。整个站只有一次 `npm create astro`、一份 CSS、六个组件。

## 目录结构

```text
.
├── astro.config.mjs        # 站点地址、base 路径
├── src
│   ├── content.config.ts   # 文章字段的定义
│   ├── content/posts/      # 所有文章（Markdown）
│   ├── components/         # 页头、统计卡、列表行、搜索框、页脚
│   ├── layouts/            # 页面外壳
│   ├── lib/                # 站名、字数统计、日期格式化
│   ├── pages/              # 路由
│   └── styles/global.css   # 全部样式，一个文件
└── public/                 # 头像、图标
```

`src/pages/` 下的文件名直接决定网址：

| 文件 | 地址 |
| --- | --- |
| `index.astro` | `/` |
| `posts/[...id].astro` | `/posts/hello-world/` |
| `tags/index.astro` | `/tags/` |
| `tags/[tag].astro` | `/tags/Astro/` |
| `about.astro` | `/about/` |

## 加一篇文章

在 `src/content/posts/` 里新建一个 `.md`，文件名就是地址：

```markdown
---
title: 标题
description: 一句话摘要，会出现在首页和搜索结果里
date: 2026-12-02
category: 技术
tags: [Astro, CSS]
---

正文从这里开始。
```

`category` 决定统计条上的颜色，`tags` 随便写，中文英文都行。

## 几个刻意的取舍

> 一个博客最容易犯的错，是把「能加的功能」全加上。

- **不加载任何外部字体**：全部用系统字库。省掉一个 Google Fonts 的请求，首屏快很多，在国内也不用担心被墙。
- **没有评论系统**：想说话可以发邮件。真要评论，以后接一个 giscus（基于 GitHub Discussions）就够。
- **搜索是构建时生成的静态索引**：一个 JSON 文件，几百 KB，`⌘K` 打开，不走服务器。
- **没有 JS 框架**：除了搜索框和主题切换，页面是纯静态 HTML。

## 部署

推到 GitHub，仓库里的 Actions 会自动构建并发布到 Pages。`astro.config.mjs` 顶部有两个常量要改成你自己的地址：

```js
const SITE_URL = 'https://你的用户名.github.io';
const BASE_PATH = '/';   // 如果仓库不叫 <用户名>.github.io，这里写 '/仓库名/'
```

改完提交，等一分钟，站就上线了。