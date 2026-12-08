import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

/**
 * 站点地址与部署路径
 * ─────────────────────────────────────────────────────────────
 * 这两个值由 .github/workflows/deploy.yml 在部署时按仓库名自动注入：
 *
 *   仓库 Horizon-Breath.github.io  ->  https://horizon-breath.github.io/       (base = '/')
 *   仓库 blog                      ->  https://horizon-breath.github.io/blog/  (base = '/blog/')
 *
 * 本地不设环境变量，所以默认是根路径：
 *   npm run dev      ->  http://localhost:4321/
 *   npm run build    ->  产物按根路径生成
 *
 * 想本地模拟「仓库叫 blog」的部署效果（PowerShell）：
 *   $env:BASE_PATH='/blog/'; npm run build; npm run preview
 *
 * 注意：别在 Git Bash 里直接写 `BASE_PATH=/blog/ npm run build`，
 * bash 会把这个值当成路径改写成 C:/... 之类的东西。
 *
 * 注意：这里必须用对象形式导出。Astro 5.18 的配置函数形式
 * （defineConfig(({ command }) => ...)）会丢失 site，导致构建时
 * Astro.site 为 undefined 而报 Invalid URL。
 */
const SITE_URL = process.env.SITE_URL ?? 'https://horizon-breath.github.io';
const BASE_PATH = process.env.BASE_PATH ?? '/';

export default defineConfig({
  site: SITE_URL,
  base: BASE_PATH,

  trailingSlash: 'ignore',
  build: {
    format: 'directory',
    // 资源目录不能以 _ 开头：GitHub Pages 默认跑 Jekyll，
    // 会忽略 _astro 这类下划线目录，导致整站没有样式。
    assets: 'assets',
  },

  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404'),
    }),
  ],

  markdown: {
    // 代码块用暗色主题：在明暗两种模式下都成立
    shikiConfig: {
      theme: 'github-dark-dimmed',
      wrap: true,
    },
  },
});