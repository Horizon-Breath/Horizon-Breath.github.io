import rss from '@astrojs/rss';
import { getPosts } from '../lib/posts';
import { SITE } from '../lib/site';
import { url } from '../lib/format';

export async function GET(context) {
  const posts = await getPosts();
  const origin = context.site ?? 'https://example.com';

  return rss({
    title: SITE.title,
    description: SITE.description,
    // 带 base 的站点根：/blog/ 这种项目站点也能拿到正确的订阅地址
    site: new URL(import.meta.env.BASE_URL, origin).href,
    items: posts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.date,
      description: post.data.description,
      link: url(`/posts/${post.id}/`),
      categories: [post.data.category, ...post.data.tags],
    })),
    customData: '<language>zh-CN</language>',
  });
}