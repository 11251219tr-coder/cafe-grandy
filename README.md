# Cafe Grandy 公式ホームページ

[Astro](https://astro.build/) で作る静的サイトです。白・ベージュ・グレーを基調に、余白を広くとり、料理写真が映えるデザインを目指しています。

> 現在は制作中です。店舗情報・メニュー（価格はすべて税込）は 2026-12 確定分を反映済みです。店内写真は未設定（仮枠）です。お知らせは掲載内容がないため非表示にしています（`src/data/news.ts` に追加すると表示されます）。

## 必要な環境

- Node.js 22.23.4 以上（`.nvmrc` 参照）
- npm

## よく使うコマンド

| コマンド | 内容 |
| --- | --- |
| `npm install` | 依存パッケージをインストール |
| `npm run dev` | 開発サーバーを起動（http://localhost:4321） |
| `npm run build` | 公開用ファイルを `dist/` に生成 |
| `npm run preview` | ビルド結果をローカルで確認 |
| `npm run check` | 型・テンプレートのエラーチェック |

## フォルダ構成

```
public/                  そのまま配信するファイル（favicon, OGP画像など）
src/
├── config/site.ts       店名・ナビゲーション・店舗情報・SNS（ここを編集すると全ページに反映）
├── data/
│   ├── news.ts          お知らせ一覧
│   └── menu/
│       ├── lunch.ts     ランチ（紹介文・提供時間・サービス内容・メニュー）
│       ├── dinner.ts    ディナー（カテゴリー別メニュー）
│       ├── common.ts    価格表記などメニュー共通の注記
│       └── types.ts     メニューデータの型（書き方のルール）
├── lib/                 写真の読み込み・価格表示などの小さな処理
├── styles/global.css    色・文字・余白などのデザイン設定（CSS変数）
├── layouts/
│   └── BaseLayout.astro 全ページ共通の枠（<head>, ヘッダー, フッター）
├── components/
│   ├── Header.astro     ヘッダー（スマホではハンバーガーメニュー）
│   ├── Footer.astro
│   ├── Photo.astro      写真（未設定のときはベージュの仮枠を表示）
│   ├── Section.astro    余白を持ったセクションの箱
│   ├── SectionHeading.astro  英字＋日本語の見出し
│   ├── Button.astro
│   ├── PageHeader.astro 下層ページの冒頭（パンくず・見出し・写真）
│   ├── menu/            メニュー表示用（カード・1行・カテゴリー・要確認マーク）
│   └── home/            トップページの各セクション（LUNCH/DINNER入口・おすすめ料理など）
├── assets/images/       写真を置く場所（自動でWebP・複数サイズに変換）
└── pages/               1ファイル = 1ページ
    ├── index.astro      トップページ
    ├── lunch.astro      /lunch/
    ├── dinner.astro     /dinner/
    └── 404.astro
```

## 編集のしかた

### 店舗情報・ナビゲーションを変える

`src/config/site.ts` を編集します。住所・電話番号・営業時間・定休日・Instagram はここだけで管理しており、
トップの店舗情報欄・フッター・LUNCH/DINNERカード・各メニューページの「提供時間」に反映されます。

### メニュー・価格を変える

料理名・価格・説明文はページのファイルではなく、`src/data/menu/` のデータファイルで管理しています。

```ts
// src/data/menu/dinner.ts の例
{ id: 'fish', label: '魚料理', en: 'Fish', items: [
  { id: 'fish-01', name: '料理名', price: 1200 },
  { id: 'fish-02', name: '料理名', price: 1500, image: 'menu/fish-02.jpg' }, // 写真付き
  { id: 'fish-03', name: '料理名', price: null, needsCheck: '価格が資料で読み取れない' },
] },
```

- `price: null` にすると価格欄に「要確認」と表示されます。
- 資料の表記や価格に不明点があるときは `needsCheck` に理由を書きます。「要確認」マークは内部管理用のため、開発中（`npm run dev`）の画面にだけ表示され、公開用のビルド（`npm run build`）には出ません。確認が取れたら削除してください。
- `recommended: true` を付けた料理は、トップページの「おすすめ料理」に表示されます（最大6件）。
- ディナーは写真のある料理がカード、ない料理が1行のリストで表示されます。

- 価格は「1,600円」の形式で表示されます。「各3,000円〜」など数値以外は `priceLabel` に書きます。
- `needsCheck` の付いた項目は、確認が取れるまで削除せずに残してください。

> 現在のメニューは、Cafe Grandy メニュー転記資料（2026-12 受領）の内容を反映しています。

### ページを追加する

`src/pages/` にファイルを作ると、そのままURLになります（例: `src/pages/menu.astro` → `/menu/`）。

```astro
---
import BaseLayout from '@/layouts/BaseLayout.astro';
import Section from '@/components/Section.astro';
import SectionHeading from '@/components/SectionHeading.astro';
---

<BaseLayout title="メニュー" description="Cafe Grandyのメニュー">
  <Section>
    <SectionHeading as="h1" en="Menu" ja="メニュー" />
    <!-- 内容 -->
  </Section>
</BaseLayout>
```

追加したら `src/config/site.ts` の `navigation` の `href` を `/menu/` に変更します。

### 写真を入れる・差し替える

**メニューの写真**は、`src/assets/images/menu/` に写真を置き、データファイルの `image` にファイル名を書くだけです。

```ts
{ id: 'lunch-01', name: '料理名', price: 1200, image: 'menu/lunch-01.jpg' },
```

差し替えるときは、同じファイル名で写真を上書きするか、`image` のファイル名を変えます。
ファイルが見つからない場合は仮枠が表示され、ビルド時に警告が出ます。
ランチ・ディナーの入口カードとページ冒頭の写真は、`lunchInfo.image` / `dinnerInfo.image` で指定します。

**それ以外の写真**は、使う場所で読み込み、`Photo` の `src` に渡します。

```astro
---
import Photo from '@/components/Photo.astro';
import dish01 from '@/assets/images/dish-01.jpg';
---
<Photo src={dish01} alt="季節のフルーツタルト" ratio="4 / 5" />
```

画面幅に合わせたサイズ（WebP）が自動で作られ、スマホでも軽く表示されます。

### 色や余白を変える

`src/styles/global.css` の先頭にある `:root { ... }` の変数を変更します。

## スマートフォン対応の方針

- スマホの画面を基準にスタイルを書き、`48rem`（768px）・`64rem`（1024px）以上で段階的にレイアウトを広げます。
- ボタンやリンクのタップ領域は 44px 以上を確保しています。
- 本文は 16px 以上、行間は広めにしています。
- 動きを減らす設定（OSの「視差効果を減らす」）が有効な場合はアニメーションを止めます。

## 公開について

### 正式公開（Cloudflare Pages）

正式公開先は `https://cafe-grandy.pages.dev`（Cloudflare Pages・無料プラン）、本番ブランチは `main` です。

- 公開URLは `astro.config.mjs` の `PRODUCTION_URL` で設定しています。canonical・og:url・og:image・
  構造化データ（url・image）・`sitemap-index.xml`・`robots.txt` は、ここから自動で作られます。
- `robots.txt` は `src/pages/robots.txt.ts` が公開先に合わせて生成します（正式公開: すべて許可＋Sitemap）。
- 通常の `npm run build` が正式公開用のビルドです。環境変数は不要です。

Cloudflare Pages のプロジェクト設定（Workers & Pages → Create → Pages → Connect to Git）:

| 項目 | 値 |
|---|---|
| Project name | `cafe-grandy`（`.pages.dev` のURLになります。使用済みだと末尾に文字が付くので確認） |
| Production branch | `main` |
| Framework preset | Astro |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Node.js | `.nvmrc`（22）が使われます。環境変数は設定しません |

`main` 以外のブランチは、Cloudflare の確認用URL（`<ブランチ名>.cafe-grandy.pages.dev`）に公開され、
Cloudflare が自動で noindex を付けます（そのビルドの canonical は正式URLを指します）。

### 確認用サイト（GitHub Pages・一時的）

作業ブランチ `claude/kind-euler-84bl9t` に push すると、`.github/workflows/preview-pages.yml` が
サイトをビルドして `https://11251219tr-coder.github.io/cafe-grandy/` に公開します。

- ベースパス `/cafe-grandy` を付けてビルドします（環境変数 `PAGES_BASE`）。サイト内リンクは `src/lib/url.ts` の `withBase()` で付けています。
- 公開先のURLを `https://<アカウント名>.github.io` にしてビルドします（環境変数 `SITE_URL`）。
  canonical・OGP・構造化データのURLは確認用サイトのものになり、正式公開のURLとは混ざりません。
- 全ページに `<meta name="robots" content="noindex, nofollow">` を付けます（環境変数 `PREVIEW_NOINDEX`）。
  GitHub Pages のプロジェクトページでは `robots.txt` が効かないため、こちらで検索エンジンへの登録を防ぎます。
  あわせて `robots.txt` は全体を拒否する内容になり、`sitemap.xml` は作りません。
- 通常の `npm run build`（正式公開用）は、これらの環境変数を使いません。

初回だけ、リポジトリの設定が必要です。

1. Settings → Pages → Build and deployment の Source を「GitHub Actions」にする
2. Settings → Environments → `github-pages` → Deployment branches and tags に `claude/kind-euler-84bl9t` を追加する
3. Actions タブで「Preview site (GitHub Pages)」を実行（Run workflow）するか、作業ブランチに push する

確認用サイトをやめるときは、Settings → Pages で公開を止め（Unpublish site）、このワークフローファイルを削除します。
