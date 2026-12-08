import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

/**
 * 文章集合。
 * 每篇 Markdown 放在 src/content/posts/ 下，文件名就是 URL：
 *   src/content/posts/hello-world.md  ->  /posts/hello-world/
 */
const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    description: z.string().default(''),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),

    /** 分类只用来做颜色和时间轴分组，一个文章只属于一个分类 */
    category: z.string().default('随笔'),

    /** 标签，随便写 */
    tags: z.array(z.string()).default([]),

    /** 草稿：写 true 就不会被构建进去 */
    draft: z.boolean().default(false),
  }),
});

/**
 * 固定页面的文字。想改首页自我介绍、关于页正文，改这两个文件就行：
 *   src/content/pages/home.md    首页自我介绍
 *   src/content/pages/about.md   关于页正文
 */
const pages = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/pages' }),
  schema: z.object({
    /** 首页那句大字，比如「你好，我是 XXX。」 */
    lead: z.string().optional(),
  }),
});

export const collections = { posts, pages };