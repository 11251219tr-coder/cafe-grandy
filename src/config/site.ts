import { news } from '@/data/news';

/**
 * サイト全体の設定。
 * 店名・ナビゲーション・店舗情報などはこのファイルだけを編集すれば全ページに反映されます。
 *
 * 店舗情報（住所・電話・営業時間・定休日）は 2026-12 にお店に確認済みの内容です。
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
const navigationItems: NavItem[] = [
  { label: 'お店について', en: 'About', href: '/#about' },
  { label: 'ランチ', en: 'Lunch', href: '/lunch/' },
  { label: 'ディナー', en: 'Dinner', href: '/dinner/' },
  { label: 'お知らせ', en: 'News', href: '/#news' },
  { label: '店舗情報', en: 'Access', href: '/#access' },
];

/** お知らせが1件もないときは「お知らせ」を表示しません（src/data/news.ts） */
export const navigation = navigationItems.filter(
  (item) => item.href !== '/#news' || news.length > 0,
);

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
  /** Googleマップのお店のページ（お店から共有されたリンク。スマホではマップアプリが開きます） */
  mapUrl: 'https://maps.app.goo.gl/vE3SWayr7gJBv3hBA',
  /**
   * Googleマップの埋め込み（お店のページの「共有 → 地図を埋め込む」で取得したURL）。
   * 地図を変えるときは、同じ手順で出てくる <iframe> の src の値に差し替えます。
   */
  mapEmbedUrl:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d203.51761619016813!2d136.755253994635!3d35.29897735169822!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6003a767547ee061%3A0x9da36402ee4515bc!2z44Kr44OV44Kn44Kw44Op44Oz44OH44Kj!5e0!3m2!1sja!2sjp!4v1797771575227!5m2!1sja!2sjp',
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
