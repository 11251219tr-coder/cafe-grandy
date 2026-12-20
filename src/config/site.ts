/**
 * サイト全体の設定。
 * 店名・ナビゲーション・店舗情報などはこのファイルだけを編集すれば全ページに反映されます。
 *
 * ※ 現在の店舗情報はすべて「仮」です。実際の情報が決まったら差し替えてください。
 */

export const site = {
  name: 'Cafe Grandy',
  nameJa: 'カフェ グランディ',
  /** トップのメインキャッチ（フッター・ページタイトルにも使用）。「、」の後ろで改行できます */
  tagline: 'おいしいものを、心ゆくまで。',
  /** メインキャッチに控えめに添える英字 */
  taglineEn: 'Lunch & Dinner',
  description:
    'Cafe Grandy（カフェ グランディ）の公式ホームページ。昼は定食を中心としたランチ、夜は北海道直送の魚料理をはじめとする居酒屋メニューとお酒をご用意しています。',
  lang: 'ja',
  locale: 'ja_JP',
} as const;

/**
 * トップページ「お店について」の文章。
 * - lead: 見出し。配列の区切りの位置で改行されます（画面が広いときは1行）。
 * - paragraphs: 段落ごとの配列。段落の中の各要素は、それぞれ行頭から始まります。
 */
export const about = {
  lead: ['素材にこだわった、', '満足のいく一皿を。'],
  paragraphs: [
    ['自慢は、北海道直送の魚料理。素材の持ち味を活かし、食べ応えにもこだわった料理をご用意しています。'],
    [
      '昼は、お仕事の合間にもご友人とのひとときにも、しっかり食べられるランチ・定食を。',
      '夜は、魚料理をはじめとする居酒屋メニューとお酒を。',
    ],
    ['毎日のランチから仕事帰りの一杯まで、お腹も心も満たされる時間をお過ごしください。'],
  ],
};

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

/** 店舗情報（2026-12 確定）。席数など空文字の項目は表示されません。 */
const postalCode = '〒494-0003';
const address = '愛知県一宮市三条字郷西25-1';
const tel = '090-9029-0798';

export const shop = {
  postalCode,
  address,
  tel,
  /** 発信用リンク（tel:09090290798） */
  telHref: `tel:${tel.replace(/[^\d+]/g, '')}`,
  /** 提供時間。トップの店舗情報・LUNCH/DINNERカード・各ページ冒頭で共通に使います */
  hours: {
    lunch: '11:00〜14:00',
    dinner: '17:00〜22:00',
  },
  closed: '火曜日・水曜日',
  seats: '',
  /** Googleマップで住所の位置を開くリンク（スマホではマップアプリが開きます） */
  mapUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`,
  /**
   * Googleマップの埋め込み（APIキー不要の住所検索表示）。
   * Googleマップの「共有 → 地図を埋め込む」で取得したURLに差し替えることもできます。
   */
  mapEmbedUrl: `https://maps.google.com/maps?q=${encodeURIComponent(address)}&hl=ja&z=17&output=embed`,
};

export type SocialLink = {
  label: string;
  href: string;
  /** 表示用のアカウント名（例: @xxxx） */
  handle?: string;
};

/** SNSリンク。URLが空のものは表示されません。 */
export const social: SocialLink[] = [
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/cafe_grandy2023/',
    handle: '@cafe_grandy2023',
  },
];
