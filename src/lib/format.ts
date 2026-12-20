import type { MenuItem } from '@/data/menu/types';

/** 価格の表示用文字列（資料と同じ「1,600円」形式）。不明な場合は「要確認」 */
export function formatPrice(item: Pick<MenuItem, 'price' | 'priceLabel'>): string {
  if (item.priceLabel) return item.priceLabel;
  if (item.price === null) return '要確認';
  return `${item.price.toLocaleString('ja-JP')}円`;
}

/** 価格が未確定かどうか */
export function isPriceUnknown(item: Pick<MenuItem, 'price' | 'priceLabel'>): boolean {
  return !item.priceLabel && item.price === null;
}

/** 「本日のおすすめに記載」など、数値以外の価格表記かどうか */
export function isPriceLabel(item: Pick<MenuItem, 'priceLabel'>): boolean {
  return Boolean(item.priceLabel);
}
