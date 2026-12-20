/**
 * サイト全体の設定。
 * 店名・ナビゲーション・店舗情報などはこのファイルだけを編集すれば全ページに反映されます。
 *
 * ※ 現在の店舗情報はすべて「仮」です。実際の情報が決まったら差し替えてください。
 */

export const site = {
  name: 'Cafe Grandy',
  nameJa: 'カフェ グランディ',
  tagline: 'ひと皿に、ゆっくりと流れる時間を。',
  description:
    'Cafe Grandy（カフェ グランディ）の公式ホームページ。季節の食材を使った料理とコーヒーで、心地よいひとときをお届けします。',
  lang: 'ja',
  locale: 'ja_JP',
} as const;

export type NavItem = {
  label: string;
  /** 英字の小見出し（デザイン用） */
  en: string;
  href: string;
};

/**
 * グローバルナビゲーション（ヘッダー・スマホメニュー・フッター共通）。
 * `/lunch/` のようなページURL、または `/#news` のようなトップページ内の位置を指定します。
 */
export const navigation: NavItem[] = [
  { label: 'お店について', en: 'About', href: '/#about' },
  { label: 'ランチ', en: 'Lunch', href: '/lunch/' },
  { label: 'ディナー', en: 'Dinner', href: '/dinner/' },
  { label: 'お知らせ', en: 'News', href: '/#news' },
  { label: '店舗情報', en: 'Access', href: '/#access' },
];

/** 店舗情報（仮）。未確定の項目は空文字のままにすると表示されません。 */
export const shop = {
  address: '〒000-0000 ○○県○○市○○ 0-0-0（仮）',
  tel: '',
  hours: [
    { label: '平日', value: '00:00 – 00:00（仮）' },
    { label: '土日祝', value: '00:00 – 00:00（仮）' },
  ],
  closed: '○曜日（仮）',
  seats: '',
  /** Googleマップの埋め込みURL。決まったら設定します。 */
  mapEmbedUrl: '',
};

/** SNSリンク。URLが空のものは表示されません。 */
export const social: { label: string; href: string }[] = [
  { label: 'Instagram', href: '' },
];
