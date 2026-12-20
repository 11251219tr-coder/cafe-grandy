// @ts-check
import { defineConfig } from 'astro/config';

/*
 * 確認用サイト（GitHub Pages）のビルドだけで使う設定。
 * .github/workflows/preview-pages.yml が環境変数で渡します。
 * 通常の `npm run build`（正式公開用）では、どちらも未設定で従来どおりの出力になります。
 *   PAGES_BASE      … 公開先のベースパス（例: '/cafe-grandy'）
 *   PREVIEW_NOINDEX … 'true' のとき全ページに noindex, nofollow を付ける
 */
const env = /** @type {any} */ (globalThis).process?.env ?? {};
const pagesBase = env.PAGES_BASE || undefined;
const previewNoindex = env.PREVIEW_NOINDEX === 'true';

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  // 公開時に本番URLを設定します（例: 'https://cafegrandy.jp'）。
  // GitHub Pages のプロジェクトページで公開する場合は `base: '/cafe-grandy'` も設定します。
  // site: 'https://example.com',
  // base: '/',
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
  vite: {
    define: {
      __PREVIEW_NOINDEX__: JSON.stringify(previewNoindex),
    },
  },
});
