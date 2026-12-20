/**
 * ランチメニュー。
 * ここを編集すると /lunch/ とトップページに反映されます。
 *
 * ⚠️ メニュー資料がまだ反映されていません。
 *    下の「（資料待ち）」の項目は、資料の内容に置き換えてください。
 *    資料にない料理や価格は追加しないでください。不明な点は needsCheck に書いて残します。
 */
import type { MealInfo, MenuItem } from './types';

export const lunchInfo: MealInfo = {
  en: 'Lunch',
  label: 'ランチ',
  hours: '要確認',
  lead: '（資料待ち）ランチの紹介文が入ります。',
  image: undefined, // 例: 'menu/lunch-hero.jpg'
  imageAlt: 'ランチの料理写真',
};

/**
 * ランチサービスの説明（ライス・スープ・ドリンクの有無など）。
 * 1行ずつ配列に書きます。資料で確認できた内容だけを記載してください。
 */
export const lunchServices: { title: string; text: string; needsCheck?: string }[] = [
  {
    title: '（資料待ち）ランチサービス',
    text: 'ランチに付くもの・サービス内容をメニュー資料から記載します。',
    needsCheck: 'メニュー資料の内容を反映してください',
  },
];

export const lunchItems: MenuItem[] = [
  {
    id: 'lunch-pending-1',
    name: '（資料待ち）ランチメニュー 1',
    price: null,
    needsCheck: 'メニュー資料の内容を反映してください',
  },
  {
    id: 'lunch-pending-2',
    name: '（資料待ち）ランチメニュー 2',
    price: null,
    needsCheck: 'メニュー資料の内容を反映してください',
  },
  {
    id: 'lunch-pending-3',
    name: '（資料待ち）ランチメニュー 3',
    price: null,
    needsCheck: 'メニュー資料の内容を反映してください',
  },
];
