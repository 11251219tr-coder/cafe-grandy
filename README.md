# Cafe Grandy 公式ホームページ

[Astro](https://astro.build/) で作る静的サイトです。白・ベージュ・グレーを基調に、余白を広くとり、料理写真が映えるデザインを目指しています。

> 現在は制作中です。店舗情報・メニュー・写真はすべて **仮** のものです。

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
public/                  そのまま配信するファイル（favicon, robots.txt）
src/
├── config/site.ts       店名・ナビゲーション・店舗情報・SNS（ここを編集すると全ページに反映）
├── data/news.ts         お知らせ一覧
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
│   └── home/            トップページの各セクション
├── assets/images/       写真を置く場所（自動でWebP・複数サイズに変換）
└── pages/               1ファイル = 1ページ
    ├── index.astro      トップページ
    └── 404.astro
```

## 編集のしかた

### 店舗情報・ナビゲーションを変える

`src/config/site.ts` を編集します。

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

### 写真を入れる

1. 写真を `src/assets/images/` に置きます（例: `dish-01.jpg`）。
2. 使う場所で読み込み、`Photo` の `src` に渡します。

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

まだ公開設定はしていません。`public/robots.txt` で検索エンジンへの登録も止めています。
公開時には `astro.config.mjs` の `site`（必要に応じて `base`）と `robots.txt` を更新します。
