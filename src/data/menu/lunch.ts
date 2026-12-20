/**
 * ランチメニュー。
 * ここを編集すると /lunch/ とトップページに反映されます。
 *
 * 転記元: Cafe Grandy メニュー転記資料（2026-12 受領）
 * 料理名・価格は資料の表記どおりです。勝手に表記を直さないでください。
 */
import { shop } from '@/config/site';
import type { MealInfo, MenuItem } from './types';

export const lunchInfo: MealInfo = {
  en: 'Lunch',
  label: 'ランチ',
  hours: shop.hours.lunch, // src/config/site.ts の営業時間を参照
  lead: '肉の日も、魚の日も。その日の気分で選べる定食をご用意しています。',
  cardHeading: 'しっかり食べたい日の、定食ランチ。',
  cardText:
    'ハンバーグや鶏唐揚げ、焼魚などの定食を中心にご用意。ごはん・お味噌汁・サラダ小鉢付きで、気軽にお楽しみいただけます。',
  // 冒頭の写真（仮：メニュー写真と同じもの）。専用写真は同じファイル名で上書きすれば差し替わります
  image: 'pages/lunch-header.jpg',
  imageAlt: 'ハンバーグ',
  imagePosition: 'center 70%',
  cardImage: 'home/meal-lunch.jpg',
  cardImageAlt: 'ハンバーグ',
};

/** ランチサービスの内容（資料の表記どおり） */
export const lunchServices: string[] = [
  '定食には、ごはん・お味噌汁・サラダ小鉢が含まれます。',
  'コーヒー・紅茶・ハーブティーはサービスカウンターでセルフサービス。',
  'お1人様1杯。',
  '店内利用分以外のお持ち帰りは不可。',
];

export const lunchItems: MenuItem[] = [
  {
    id: 'lunch-hamburg',
    name: 'ハンバーグ',
    price: 1600,
    recommended: true,
    image: 'menu/lunch-hamburg.jpg',
  },
  { id: 'lunch-shogayaki', name: '豚生姜焼き', price: 1300 },
  {
    id: 'lunch-karaage',
    name: '鶏唐揚げ',
    price: 1300,
    recommended: true,
    image: 'menu/lunch-karaage.jpg',
  },
  { id: 'lunch-rosukatsu', name: 'ロースかつ', price: 1100 },
  { id: 'lunch-hirekatsu', name: 'ヒレカツ', price: 1500 },
  { id: 'lunch-menchikatsu', name: 'メンチカツ', price: 1100 },
  { id: 'lunch-yakisaba', name: '焼鯖', price: 1500 },
  { id: 'lunch-hokke', name: '焼ホッケ（半身）', price: 1300 },
  { id: 'lunch-omurice', name: 'オムライス', price: 1000 },
];
