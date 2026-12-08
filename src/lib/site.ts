/**
 * 站点信息 —— 想改站名、简介、导航、社交链接，都在这个文件里改。
 */

export const SITE = {
  // 站名（页头左边那个名字，也是浏览器标签页标题）
  title: 'Horizon_Breath',
  // 站点副标题，出现在首页标题下方与 RSS 里
  subtitle: '记录技术、折腾与生活',
  // 作者名
  author: 'Horizon_Breath',
  // 简介，用于 meta description 与 RSS
  description: 'Horizon_Breath 的个人博客：记录技术、折腾与日常。',
  lang: 'zh-CN',
  // 头像：把图片放到 public/ 下，这里写 /avatar.png 或 /avatar.svg
  avatar: '/avatar.svg',
  email: '',
  // 页头右侧导航，顺序即显示顺序
  nav: [
    { label: '标签', href: '/tags/' },
    { label: '关于', href: '/about/' },
  ],
  // 页脚 / 关于页里的社交链接，不需要就留空数组 []
  social: [] as { label: string; href: string }[],
  // 统计卡上「写作总览」的起始年（没有文章时用它兜底）
  startYear: 2026,
};

/**
 * 分类 -> 颜色。统计条的色块和文章行左侧的小圆点都用这里。
 * 新增分类时加一行即可，没用到的分类不会显示。
 */
export const CATEGORY_COLORS: Record<string, string> = {
  技术: '#7fb069',
  折腾: '#6ea8fe',
  交易: '#e0736a',
  思考: '#e0b168',
  生活: '#9a9aa2',
  随笔: '#b48ead',
};

export const DEFAULT_CATEGORY_COLOR = '#9a9aa2';

export function categoryColor(name: string): string {
  return CATEGORY_COLORS[name] ?? DEFAULT_CATEGORY_COLOR;
}