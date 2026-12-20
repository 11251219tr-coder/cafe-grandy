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
