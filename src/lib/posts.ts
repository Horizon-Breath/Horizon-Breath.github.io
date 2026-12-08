import { getCollection, type CollectionEntry } from 'astro:content';
import { countWords, readingMinutes } from './format';

export type Post = CollectionEntry<'posts'>;

export interface PostMeta {
  words: number;
  minutes: number;
}

/** 所有已发布文章，按日期从新到旧 */
export async function getPosts(): Promise<Post[]> {
  const posts = await getCollection('posts', ({ data }) => !data.draft);
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

/** 单篇的字数与阅读时长 */
export function postMeta(post: Post): PostMeta {
  const words = countWords(post.body ?? '');
  return { words, minutes: readingMinutes(words) };
}

/** 汇总全部文章的统计信息，首页统计卡用 */
export function buildStats(posts: Post[]) {
  let words = 0;
  let minutes = 0;
  const categories = new Map<string, number>();
  const tags = new Map<string, number>();

  for (const post of posts) {
    const meta = postMeta(post);
    words += meta.words;
    minutes += meta.minutes;
    categories.set(post.data.category, (categories.get(post.data.category) ?? 0) + 1);
    for (const tag of post.data.tags) {
      tags.set(tag, (tags.get(tag) ?? 0) + 1);
    }
  }

  return {
    count: posts.length,
    words,
    minutes,
    tagCount: tags.size,
    categories: [...categories.entries()]
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count),
    tags,
    firstDate: posts.length ? posts[posts.length - 1].data.date : null,
    lastDate: posts.length ? posts[0].data.date : null,
  };
}

export function tagCounts(posts: Post[]) {
  const tags = new Map<string, number>();
  for (const post of posts) {
    for (const tag of post.data.tags) {
      tags.set(tag, (tags.get(tag) ?? 0) + 1);
    }
  }
  return [...tags.entries()]
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, 'zh'));
}