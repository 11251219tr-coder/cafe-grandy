/**
 * お知らせ。
 * 1件もないときは、トップページのお知らせ欄とメニューの「お知らせ」リンクを表示しません。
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

// 追加する場合の例:
//   { date: '2027-01-05', category: 'Info', title: '年始の営業について' },
export const news: NewsItem[] = [];
