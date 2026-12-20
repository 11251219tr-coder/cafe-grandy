/**
 * ディナーメニュー（カテゴリー別）。
 * ここを編集すると /dinner/ に反映されます。
 *
 * 転記元: Cafe Grandy メニュー転記資料（2026-12 受領）
 * 料理名・価格は資料の表記どおりです。勝手に表記を直さないでください。
 *
 * 料理の書き方:
 *   { id: 'fish-01', name: '料理名', price: 1200 },
 *   { id: 'fish-02', name: '料理名', price: null, priceLabel: '時価' },        // 数値以外の価格
 *   { id: 'fish-03', name: '料理名', price: 1500, needsCheck: '確認内容' },     // 要確認
 *   { id: 'fish-04', name: '料理名', price: 1500, image: 'menu/fish-04.jpg' }, // 写真付き
 */
import { shop } from '@/config/site';
import type { MealInfo, MenuCategory } from './types';

export const dinnerInfo: MealInfo = {
  en: 'Dinner',
  label: 'ディナー',
  hours: shop.hours.dinner, // src/config/site.ts の営業時間を参照
  lead: '特大の縞ホッケから、締めのお茶漬けまで。お酒とともに、気ままにお楽しみください。',
  cardHeading: '北海道の魚と、お酒で楽しむ夜を。',
  cardText:
    '北海道直送の魚料理をはじめ、焼き物・揚げ物・おつまみなど居酒屋メニューを豊富にご用意。ビールや日本酒、ワインとご一緒にどうぞ。',
  // 冒頭の写真（仮：メニュー写真と同じもの）。専用写真は同じファイル名で上書きすれば差し替わります
  image: 'pages/dinner-header.jpg',
  imageAlt: '縞ホッケ（特大）',
  imagePosition: 'center 60%',
  cardImage: 'home/meal-dinner.jpg',
  cardImageAlt: '魚とマグロの刺身',
};

export const dinnerCategories: MenuCategory[] = [
  {
    id: 'fish',
    label: '魚料理',
    en: 'Fish',
    description: '北海道直送',
    items: [
      {
        id: 'fish-shimahokke-l',
        name: '縞ホッケ（特大）',
        price: 2000,
        recommended: true,
        image: 'menu/dinner-shimahokke.jpg',
      },
      { id: 'fish-shimahokke-h', name: '縞ホッケ（半身）', price: 1000 },
      { id: 'fish-aburasaba-l', name: 'あぶら鯖（特大）', price: 1800 },
      { id: 'fish-aburasaba-h', name: 'あぶら鯖（半身）', price: 1200 },
      { id: 'fish-sakekama', name: '鮭カマ（2切）', price: 800 },
      { id: 'fish-shishamo', name: 'シシャモ（5尾）', price: 800 },
      {
        id: 'fish-others',
        name: 'その他の魚',
        price: null,
        priceLabel: '本日のおすすめに記載',
        needsCheck: '「本日のおすすめに記載」という運用でよいか確認',
      },
    ],
  },
  {
    id: 'stir-fry',
    label: '炒め物',
    en: 'Stir-fry',
    items: [
      { id: 'stir-cornbutter', name: 'コーンバター', price: 500 },
      {
        id: 'stir-enokibutter',
        name: '榎バター',
        price: 500,
        needsCheck: '正式な料理名を確認',
      },
      { id: 'stir-shimejibutter', name: 'しめじバター', price: 500 },
      { id: 'stir-niratama', name: 'ニラ玉', price: 500 },
      { id: 'stir-wiener', name: 'ウインナー（ボイル or 炒め）', price: 600 },
      { id: 'stir-tomatochample', name: 'トマトチャンプル', price: 800 },
      { id: 'stir-yasaiitame', name: '野菜炒め', price: 900 },
      { id: 'stir-aonaitame', name: '青菜炒め', price: 900 },
      {
        id: 'stir-mapo',
        name: '麻婆豆腐',
        price: 1000,
        image: 'menu/dinner-mapo.jpg',
        imageAlt: '麻婆豆腐',
      },
      {
        id: 'stir-butaniku-garlic',
        name: '豚肉ニンニクゴロゴロ',
        price: 900,
        needsCheck: '料理名の表記を確認',
      },
      { id: 'stir-keichan', name: '鶏ちゃん焼き', price: 1000 },
    ],
  },
  {
    id: 'pasta',
    label: 'パスタ',
    en: 'Pasta',
    items: [
      { id: 'pasta-mentaiko', name: '明太子', price: 1500 },
      { id: 'pasta-ume-bacon', name: '梅・ベーコン', price: 1500 },
      { id: 'pasta-kinoko', name: 'キノコ（クリーム・和風）', price: 1500 },
      { id: 'pasta-asari', name: 'あさりビアンコ', price: 1500 },
      { id: 'pasta-napolitan', name: '鉄板ナポリタン', price: 1500 },
      { id: 'pasta-peperoncino', name: 'ペペロンチーノ', price: 1300 },
      { id: 'pasta-aona', name: '青菜', price: 1300 },
      { id: 'pasta-tomato-garlic', name: 'トマトガーリック', price: 1300 },
    ],
  },
  {
    id: 'noodles',
    label: '麺類',
    en: 'Noodles',
    items: [
      { id: 'noodles-nyumen', name: 'にゅー麺', price: 1000 },
      { id: 'noodles-somen', name: 'そうめん単品', price: 1000 },
      {
        id: 'noodles-somen-kakiage',
        name: 'そうめんと Bigかき揚げ',
        price: 1600,
        needsCheck: '正式な商品名を確認',
      },
      { id: 'noodles-yakibifun', name: '焼きビーフン', price: 1200 },
      { id: 'noodles-yakisoba', name: '焼きそば', price: 1000 },
      { id: 'noodles-yakiudon', name: '焼きうどん', price: 1000 },
    ],
  },
  {
    id: 'rice-hotpot',
    label: 'ごはん物・鍋',
    en: 'Rice & Hot Pot',
    items: [
      { id: 'rice-chahan', name: 'チャーハン', price: 900 },
      { id: 'rice-omurice', name: '昔ながらのオムライス', price: 1000 },
      { id: 'rice-oyakodon', name: '親子丼', price: 1000 },
      { id: 'rice-katsudon', name: 'かつ丼', price: 1300 },
      { id: 'rice-ochazuke', name: 'お茶漬け', price: 800 },
      { id: 'rice-onigiri', name: 'おにぎり（梅・おかか・昆布）', price: 300 },
      { id: 'hotpot-yudofu', name: '湯豆腐', price: 900 },
      { id: 'hotpot-nabe', name: '鍋（鶏・豚）', price: 1300 },
    ],
  },
  {
    id: 'fried',
    label: '揚げ物',
    en: 'Fried',
    items: [
      { id: 'fried-potato', name: 'ポテトフライ', price: 600 },
      { id: 'fried-uzura', name: 'うずらフライ', price: 600 },
      { id: 'fried-kushikatsu', name: '串カツ（1本）', price: 200 },
      { id: 'fried-menchikatsu', name: 'メンチカツ', price: 800 },
      { id: 'fried-rosukatsu', name: 'ロースカツ', price: 800 },
      { id: 'fried-hirekatsu', name: 'ヒレカツ', price: 1200 },
      { id: 'fried-buta-cheese', name: '豚チーズ揚げ', price: 1000 },
      { id: 'fried-gesokara', name: 'げそから mix', price: 900 },
      {
        id: 'fried-karaage',
        name: '鶏唐揚げ',
        price: 1000,
        image: 'menu/lunch-karaage.jpg',
        imageAlt: '鶏唐揚げ',
      },
      { id: 'fried-yurinchi', name: '油淋鶏', price: 1300 },
    ],
  },
  {
    id: 'grilled',
    label: '焼き物',
    en: 'Grilled',
    items: [
      { id: 'grilled-kinchaku-natto', name: '巾着納豆', price: 500 },
      { id: 'grilled-chikuwa-mayo', name: 'ちくわマヨ焼き', price: 500 },
      { id: 'grilled-omelette', name: 'オムレツ（ツナ・チーズ・納豆）', price: 900 },
      { id: 'grilled-tonpei', name: 'とん平焼き', price: 900 },
      { id: 'grilled-umaki', name: '鰻巻', price: 1200 },
      {
        id: 'grilled-hamburg',
        name: 'ハンバーグ',
        price: 1300,
        image: 'menu/lunch-hamburg.jpg',
        imageAlt: 'ハンバーグ',
      },
      { id: 'grilled-oi-hamburg', name: '追いハンバーグ（1個）', price: 900 },
    ],
  },
  {
    id: 'small-plates',
    label: 'おつまみ・珍味',
    en: 'Small Plates',
    items: [
      { id: 'small-itawasa', name: '板わさ', price: 300 },
      { id: 'small-edamame', name: '枝豆', price: 300 },
      { id: 'small-chikuwa-kyuri', name: '竹輪キューリ', price: 500 },
      { id: 'small-cheese', name: 'チーズ盛', price: 700 },
      { id: 'small-eihire', name: 'エイヒレ', price: 800 },
      { id: 'small-kensaki', name: '剣先バター醤油', price: 800 },
    ],
  },
  {
    id: 'salad',
    label: 'サラダ',
    en: 'Salad',
    items: [
      { id: 'salad-carpaccio-cabbage', name: 'カルパッチョキャベツ', price: 500 },
      { id: 'salad-yasai-dip', name: '野菜ディップ', price: 800 },
      { id: 'salad-tomato-slice', name: 'トマトスライス', price: 600 },
      { id: 'salad-cheese-tomato', name: 'チーズトマト', price: 800 },
      { id: 'salad-tomato-carpaccio', name: 'トマトカルパッチョ', price: 800 },
      { id: 'salad-hakusai-tuna', name: '白菜ツナサラダ', price: 800 },
    ],
  },
  {
    id: 'drinks',
    label: 'ドリンク',
    en: 'Drinks',
    items: [
      { id: 'drink-nama-m', name: '生ビール（中）', price: 500 },
      { id: 'drink-nama-xl', name: '生ビール（特大）', price: 900 },
      { id: 'drink-bin-sapporo', name: '瓶ビール（サッポロ黒）', price: 700 },
      { id: 'drink-bin-kirin', name: '瓶ビール（キリン）', price: 700 },
      { id: 'drink-chuhai-lemon', name: '酎ハイ（レモン）', price: 500 },
      { id: 'drink-chuhai-ume', name: '酎ハイ（梅）', price: 600 },
      { id: 'drink-highball-s', name: 'ハイボール（S）', price: 500 },
      { id: 'drink-highball-w', name: 'ハイボール（W）', price: 800 },
      { id: 'drink-shochu-mizu', name: '焼酎（水割り）', price: 500 },
      { id: 'drink-shochu-cha-tansan', name: '焼酎（お茶・炭酸）', price: 600 },
      { id: 'drink-sake', name: '日本酒（1合）', price: 700 },
      { id: 'drink-nonalcohol-beer', name: 'ノンアルコールビール', price: 400 },
      {
        id: 'drink-soft',
        name: 'ソフトドリンク（コーヒー・紅茶・ハーブティー・コーラ・カルピス・他ドリンク）',
        price: 400,
      },
      {
        id: 'drink-ice-water-tansan-cha',
        name: 'ICE・WATER・タンサン・お茶',
        price: 300,
        needsCheck: '300円の対象・意味を確認',
      },
      { id: 'drink-bottle-keep', name: 'ボトルキープ', price: null, priceLabel: '各3,000円〜' },
      { id: 'drink-bottle-wine', name: 'ボトルワイン', price: null, priceLabel: '各3,000円〜' },
      { id: 'drink-glass-wine', name: 'グラスワイン', price: 1000 },
    ],
  },
];

/**
 * その他の料金・注記（資料の表記どおり。ディナーページのメニュー末尾に表示）
 */
export const dinnerExtraNotes: string[] = [
  'ボトルキープ期間：6ヶ月間（開封後の管理の為）',
  '定食のごはん・御汁物・漬物セット：300円',
  'お酒を飲まれる方と夜営業のお客様：set 300円',
];
