/**
 * サイト内リンクの先頭に、公開先のベースパスを付けます。
 *
 *   withBase('/lunch/')  → 通常の公開（ドメイン直下）: '/lunch/'
 *                        → GitHub Pages の確認用サイト: '/cafe-grandy/lunch/'
 *
 * ベースパスは astro.config.mjs の `base`（確認用ビルドでは環境変数 PAGES_BASE）で決まります。
 * 「#main」のようなページ内リンク、「https://」「tel:」などの外部リンクはそのまま返します。
 */
const base = import.meta.env.BASE_URL.replace(/\/$/, '');

export function withBase(path: string): string {
  if (!path.startsWith('/') || path.startsWith('//')) return path;
  return `${base}${path}`;
}
