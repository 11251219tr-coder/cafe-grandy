// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

/** 正式公開先（Cloudflare Pages・本番ブランチは main） */
const PRODUCTION_URL = 'https://cafe-grandy.pages.dev';

/*
 * 確認用サイト（GitHub Pages）のビルドだけで使う設定。
 * .github/workflows/preview-pages.yml が環境変数で渡します。
 * 通常の `npm run build`（正式公開用・Cloudflare Pages）では、どれも未設定で正式公開の出力になります。
 *   SITE_URL        … 公開先のURL（例: 'https://<アカウント名>.github.io'）。未設定なら PRODUCTION_URL
 *   PAGES_BASE      … 公開先のベースパス（例: '/cafe-grandy'）
 *   PREVIEW_NOINDEX … 'true' のとき全ページに noindex, nofollow を付け、
 *                     robots.txt で全体を拒否し、sitemap.xml は作らない
 */
const env = /** @type {any} */ (globalThis).process?.env ?? {};
const siteUrl = env.SITE_URL || PRODUCTION_URL;
const pagesBase = env.PAGES_BASE || undefined;
const previewNoindex = env.PREVIEW_NOINDEX === 'true';

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  // canonical・og:url・og:image・sitemap.xml・robots.txt・構造化データのURLはここから作られます
  site: siteUrl,
  base: pagesBase,
  trailingSlash: 'ignore',
  build: {
    format: 'directory',
  },
  image: {
    // 写真を画面幅に合わせた複数サイズ（srcset）で自動生成します。
    layout: 'constrained',
    responsiveStyles: true,
  },
  // sitemap.xml（sitemap-index.xml）は正式公開のビルドだけで作成。404ページは含めない
  integrations: previewNoindex
    ? []
    : [sitemap({ filter: (page) => !/\/404\/?$/.test(new URL(page).pathname) })],
  vite: {
    define: {
      __PREVIEW_NOINDEX__: JSON.stringify(previewNoindex),
    },
  },
});
