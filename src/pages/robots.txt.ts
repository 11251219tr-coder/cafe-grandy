/**
 * robots.txt（公開先ごとに内容を切り替えて生成します）。
 *
 * - 正式公開（Cloudflare Pages・npm run build）: すべて許可し、sitemap の場所を記載
 * - 確認用サイト（GitHub Pages・PREVIEW_NOINDEX=true）: すべて拒否（各ページにも noindex を付けています）
 */
import type { APIRoute } from 'astro';
import { withBase } from '@/lib/url';

export const GET: APIRoute = ({ site }) => {
  const lines = __PREVIEW_NOINDEX__
    ? ['# 確認用サイトのため、検索エンジンに登録しません。', 'User-agent: *', 'Disallow: /']
    : [
        'User-agent: *',
        'Allow: /',
        '',
        `Sitemap: ${new URL(withBase('/sitemap-index.xml'), site).href}`,
      ];
  return new Response(`${lines.join('\n')}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
