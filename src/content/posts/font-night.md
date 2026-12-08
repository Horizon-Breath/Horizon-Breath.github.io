---
title: 一个晚上，只为了字体
description: 在 Windows 上让中文网页看起来「不廉价」，到底要调多少东西。
date: 2026-11-05
category: 折腾
tags: [字体, Windows, 排版]
---

起因很简单：同一份 CSS，在 Mac 上看着干干净净，在 Windows 上一打开就觉得哪里不对，但说不上来。

于是花了一个晚上，把中文网页排版里那些平时被忽略的开关挨个试了一遍。

## 第一件事：默认字体是错的

大多数中文站直接写 `font-family: sans-serif`，于是 Windows 拿到的是微软雅黑。雅黑本身不差，但它的问题在于**字重只有两档**：Regular 和 Bold，而 Bold 又格外粗。

当我想要一个「中等粗细」的标题时，`font-weight: 500` 会被四舍五入到 400 或者 700，视觉上要么太轻要么太重。

解决方案是把字重往极端推：要么 400，要么 600 以上，不要试图用中间值。

```css
h1 { font-weight: 600; }   /* 而不是 500 */
```

## 第二件事：行高要和字号一起想

中文的方块字没有西文的升降部（ascender / descender），所以同样的 `line-height: 1.5`，中文看起来比英文挤。

我最后定的是：

```css
body { font-size: 15.5px; line-height: 1.9; }   /* 正文，宽松 */
.prose h2 { font-size: 21px; line-height: 1.4; } /* 标题，收紧 */
```

规律是**字号越大，行高比例越小**。33px 的标题用 1.35 就够了，15.5px 的正文得给到 1.9，否则整段文字会糊成一片灰。

## 第三件事：`-webkit-font-smoothing`

这一行在 Windows 上没有任何作用（它只影响 macOS 的次像素渲染），但只要漏掉，Mac 用户就会看到笔画偏粗的字。

```css
body {
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}
```

纯属防御性代码：写上去，忘掉它。

## 第四件事：标点挤压

中文排版里，连续的标点（比如「」和，之间）默认会各占一个全角宽度，看起来很空。CSS 有个几乎没人用的属性可以解决：

```css
.prose p {
  text-spacing-trim: trim-start;   /* Chrome 123+ 支持 */
}
```

兼容性一般，我最后没有启用，只是把它记在了这里。真正生效的是 `text-wrap: pretty`，它至少能解决段尾孤字的问题。

## 结论

一个晚上没解决什么大问题，但把「看起来廉价」拆成了四个可解释的原因。排版这件事大概就是这样：**没有一处是关键，但每一处都在减分**。

顺带一提，这篇博客的字体全部来自系统：

```css
--font-sans: "Inter", -apple-system, "Segoe UI", "PingFang SC",
             "Hiragino Sans GB", "Microsoft YaHei", sans-serif;
```

不加载任何 webfont。在这个问题上，快比好看重要。