/**
 * お知らせ（仮）。
 * 新しいお知らせは配列の先頭に追加します（新しい順に並べてください）。
 * 件数が増えてきたら、Markdown で1件ずつ書ける「コンテンツコレクション」への移行がおすすめです。
 */
export type NewsItem = {
  /** 日付（YYYY-MM-DD） */
  date: string;
  category: string;
  title: string;
  /** 詳細ページやSNS投稿へのリンク（任意） */
  href?: string;
};

export const news: NewsItem[] = [
  { date: '2026-01-01', category: 'Info', title: '（仮）お知らせのタイトルが入ります' },
  { date: '2026-01-01', category: 'Menu', title: '（仮）お知らせのタイトルが入ります' },
  { date: '2026-01-01', category: 'Info', title: '（仮）お知らせのタイトルが入ります' },
];
