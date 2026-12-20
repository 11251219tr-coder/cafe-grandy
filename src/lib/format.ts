import type { MenuItem } from '@/data/menu/types';

/** 価格の表示用文字列。不明な場合は「要確認」 */
export function formatPrice(item: Pick<MenuItem, 'price' | 'priceLabel'>): string {
  if (item.priceLabel) return item.priceLabel;
  if (item.price === null) return '要確認';
  return `¥${item.price.toLocaleString('ja-JP')}`;
}

/** 価格が未確定かどうか */
export function isPriceUnknown(item: Pick<MenuItem, 'price' | 'priceLabel'>): boolean {
  return !item.priceLabel && item.price === null;
}
