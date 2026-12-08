/** 带 base 前缀的内部链接，GitHub Pages 项目站点也能用 */
const BASE = import.meta.env.BASE_URL || '/';

export function url(path: string): string {
  const p = path.startsWith('/') ? path.slice(1) : path;
  return BASE.endsWith('/') ? BASE + p : BASE + '/' + p;
}

/** 2026-11-25 */
export function isoDate(d: Date): string {
  return d.toISOString().slice(0, 10);
}

/** 2026.11 */
export function yearMonth(d: Date): string {
  return d.toISOString().slice(0, 7).replace('-', '.');
}

/** 2026 年 11 月 25 日 */
export function longDate(d: Date): string {
  const [y, m, day] = isoDate(d).split('-');
  return `${y} 年 ${Number(m)} 月 ${Number(day)} 日`;
}

/**
 * 中英混排的字数统计：中日韩字符按字算，拉丁文按词算。
 * 去掉代码块、图片、链接地址，避免把代码行算进「总字数」。
 */
export function countWords(markdown: string): number {
  const text = markdown
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/~~~[\s\S]*?~~~/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/<\/?[a-zA-Z][^>]*>/g, ' ')
    .replace(/[#>*_`~|-]/g, ' ');

  const cjk = text.match(/[\u3400-\u4dbf\u4e00-\u9fff\u3040-\u30ff\uac00-\ud7af]/g)?.length ?? 0;
  const latin = text.match(/[A-Za-z0-9]+(?:['’-][A-Za-z0-9]+)*/g)?.length ?? 0;
  return cjk + latin;
}

/** 中文按每秒 5~6 字读，这里取 350 字/分钟；至少 1 分钟 */
export function readingMinutes(words: number): number {
  return Math.max(1, Math.round(words / 350));
}

/** 12345 -> 1.2 万 */
export function compactNumber(n: number): string {
  if (n >= 100000) return `${(n / 10000).toFixed(0)} 万`;
  if (n >= 10000) return `${(n / 10000).toFixed(1)} 万`;
  return String(n);
}