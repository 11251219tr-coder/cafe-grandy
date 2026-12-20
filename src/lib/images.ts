/**
 * 写真をファイル名で取り出すためのヘルパー。
 *
 * src/assets/images/ に置いた写真は、データファイルに
 *   image: 'menu/lunch-01.jpg'
 * のようにファイル名を書くだけで表示されます（import 文は不要）。
 */
import type { ImageMetadata } from 'astro';

const files = import.meta.glob<{ default: ImageMetadata }>(
  '/src/assets/images/**/*.{jpg,jpeg,png,webp,avif}',
  { eager: true },
);

export function getImage(path?: string): ImageMetadata | undefined {
  if (!path) return undefined;
  const image = files[`/src/assets/images/${path}`]?.default;
  if (!image) {
    console.warn(`[images] 写真が見つかりません: src/assets/images/${path}（仮枠を表示します）`);
  }
  return image;
}
