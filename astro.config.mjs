// @ts-check
import { defineConfig } from 'astro/config';

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  // 公開時に本番URLを設定します（例: 'https://cafegrandy.jp'）。
  // GitHub Pages のプロジェクトページで公開する場合は `base: '/cafe-grandy'` も設定します。
  // site: 'https://example.com',
  // base: '/',
  trailingSlash: 'ignore',
  build: {
    format: 'directory',
  },
  image: {
    // 写真を画面幅に合わせた複数サイズ（srcset）で自動生成します。
    layout: 'constrained',
    responsiveStyles: true,
  },
});
