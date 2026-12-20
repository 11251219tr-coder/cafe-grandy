/**
 * メニューデータの型定義。
 * ランチ・ディナーのデータファイル（lunch.ts / dinner.ts）はこの形で書きます。
 */

export type MenuItem = {
  /** 一意のID（英数字とハイフン）。並び替えても変わらないようにします。 */
  id: string;
  /** 料理名 */
  name: string;
  /** 価格（円・数値）。不明な場合は null にすると「要確認」と表示されます。 */
  price: number | null;
  /** 「時価」「1杯」など、数値以外で価格を表したいとき（price より優先して表示） */
  priceLabel?: string;
  /** 説明文（任意） */
  description?: string;
  /**
   * 写真のファイル名（src/assets/images/ からのパス）。例: 'menu/lunch-hamburg.jpg'
   * 未設定、またはファイルが見つからない場合は仮枠を表示します。
   */
  image?: string;
  /** 写真の説明（読み上げ用）。省略時は料理名を使います。 */
  imageAlt?: string;
  /** トップページの「おすすめ料理」に表示する場合は true */
  recommended?: boolean;
  /**
   * 資料の表記や価格に不明点がある場合に、その内容を書きます。
   * 設定すると画面に「要確認」マークが表示されます。公開前にすべて解消してください。
   */
  needsCheck?: string;
};

export type MenuCategory = {
  /** ページ内リンク用のID（英数字とハイフン） */
  id: string;
  /** カテゴリー名（日本語） */
  label: string;
  /** 英字の見出し（デザイン用） */
  en: string;
  description?: string;
  items: MenuItem[];
};

/** ランチ・ディナー入口カードと各ページ冒頭の情報 */
export type MealInfo = {
  en: string;
  label: string;
  /** 提供時間。未確定なら「要確認」 */
  hours: string;
  /** ランチ・ディナーページの冒頭に表示する短い紹介文。「。」ごとに改行して表示します */
  lead: string;
  /** トップページの入口カードの見出し。「、」の後ろで改行できます */
  cardHeading: string;
  /** トップページの入口カードの本文 */
  cardText: string;
  /**
   * ランチ・ディナーページ冒頭の写真（src/assets/images/ からのパス）。16:10 の枠で表示します。
   * 冒頭専用のファイル（pages/lunch-header.jpg など）なので、同じ名前で上書きすれば差し替えられます。
   */
  image?: string;
  imageAlt: string;
  /** 冒頭写真の見せる位置（例: 'center 70%' で少し下寄り）。写真を差し替えたら合わせて調整します */
  imagePosition?: string;
  /** トップページの入口カードの写真（src/assets/images/ からのパス）。4:3 で表示します */
  cardImage?: string;
  cardImageAlt?: string;
  /** 入口カードの写真に重ねる小さな注記（日替わり料理の写真であることを示す場合など）。空なら表示しません */
  cardImageNote?: string;
};
