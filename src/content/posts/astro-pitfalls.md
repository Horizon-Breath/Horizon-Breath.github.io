---
title: Astro 内容集合里踩过的三个坑
description: glob 加载器、id 与 slug 的区别、还有那个永远对不上的时区。
date: 2026-11-18
category: 技术
tags: [Astro, Markdown, 踩坑]
---

记录三个花了超过半小时才搞明白的问题，省得下次再踩。

## 一、`id` 不是 `slug`

Astro 5 的内容层（Content Layer）用 `id` 取代了原来的 `slug`。这两者最容易混：

```ts
const posts = await getCollection('posts');
posts.map((p) => p.id);   // ✅ hello-world
posts.map((p) => p.slug); // ❌ undefined，类型上就没有
```

静态路由里也要跟着改：

```astro
---
export async function getStaticPaths() {
  const posts = await getCollection('posts');
  return posts.map((post) => ({
    params: { id: post.id },        // 注意是 id
    props: { post },
  }));
}
---
```

`id` 是相对于 `base` 目录的路径、去掉扩展名。如果你的文件放在 `posts/2026/hello.md`，那 `id` 就是 `2026/hello`，网址也会多一层目录。

## 二、渲染正文要显式 `render()`

以前的写法是 `const { Content } = await entry.render()`，现在 `render` 是个独立函数：

```ts
import { render } from 'astro:content';

const { Content, headings } = await render(post);
```

`headings` 是自动提取的标题目录，做右侧 TOC 很方便。这个函数是异步的，忘了 `await` 会得到一个 Promise，然后模板里什么都不显示——而且不报错。

## 三、日期差一天

这是最阴的一个。YAML 里的 `date: 2026-11-18` 会被解析成 **UTC 零点**：

```ts
post.data.date.toISOString();      // '2026-11-18T00:00:00.000Z'
```

如果你在东八区用本地方法格式化：

```ts
post.data.date.toLocaleDateString();  // '2026/11/18' —— 看起来没问题
```

但只要站点部署到 UTC 时区的构建机（所有 CI 都是），或者有人从西半球访问，日期就可能跳到 17 号。

我的做法是**只做字符串切片**，从不做时区转换：

```ts
const iso = (d: Date) => d.toISOString().slice(0, 10);  // '2026-11-18'
```

在 `<time datetime>` 里也放同一个字符串，机器可读的部分就永远一致了。

## 小结

三个坑的共同点：**都不报错**。`slug` 是 undefined、`render` 忘了 await、日期差一天——构建照样成功，页面照样能开，只是内容悄悄不对。

这类问题没法靠编译器发现，只能靠随手检查产物。所以我在 `npm run build` 之后会习惯性地翻一下 `dist/` 里的几个 HTML，看标题、日期、链接是不是都还在。