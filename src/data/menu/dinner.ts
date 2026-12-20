/**
 * ディナーメニュー（カテゴリー別）。
 * ここを編集すると /dinner/ に反映されます。
 *
 * 料理の書き方:
 *   { id: 'fish-01', name: '料理名', price: 1200 },
 *   { id: 'fish-02', name: '料理名', price: null, needsCheck: '価格が資料で読み取れない' },
 *   { id: 'fish-03', name: '料理名', price: 1500, image: 'menu/fish-03.jpg' },  // 写真付き
 *
 * ⚠️ メニュー資料がまだ反映されていません。各カテゴリーの items は空です。
 *    資料にない料理や価格は追加しないでください。
 */
import type { MealInfo, MenuCategory } from './types';

export const dinnerInfo: MealInfo = {
  en: 'Dinner',
  label: 'ディナー',
  hours: '要確認',
  lead: '（資料待ち）ディナーの紹介文が入ります。',
  image: undefined, // 例: 'menu/dinner-hero.jpg'
  imageAlt: 'ディナーの料理写真',
};

export const dinnerCategories: MenuCategory[] = [
  { id: 'fish', label: '魚料理', en: 'Fish', items: [] },
  { id: 'stir-fry', label: '炒め物', en: 'Stir-fry', items: [] },
  { id: 'pasta', label: 'パスタ', en: 'Pasta', items: [] },
  { id: 'noodles', label: '麺類', en: 'Noodles', items: [] },
  { id: 'rice-hotpot', label: 'ごはん物・鍋', en: 'Rice & Hot Pot', items: [] },
  { id: 'fried', label: '揚げ物', en: 'Fried', items: [] },
  { id: 'grilled', label: '焼き物', en: 'Grilled', items: [] },
  { id: 'small-plates', label: 'おつまみ・珍味', en: 'Small Plates', items: [] },
  { id: 'salad', label: 'サラダ', en: 'Salad', items: [] },
  { id: 'drinks', label: 'ドリンク', en: 'Drinks', items: [] },
];
