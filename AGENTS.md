## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)

## ブログ記事の投稿（エージェント向けルール）

このリポジトリは研究室のゼミブログです。`main` ブランチへプッシュすると、そのまま https://kklab.mobi/kklab-blog/ に公開されます。記事の作成・修正・公開を頼まれたときは、次のルールに従ってください。人向けの詳しい説明は `AGENT_POSTING_GUIDE.md` にあります。

### 記事ファイル

- 記事は `src/content/blog/` に `YYYY-MM-DD-short-english-name.md` という名前で作る。ファイル名は URL になるので、半角英小文字・数字・ハイフンだけを使う
- フロントマターは `title` / `description` / `pubDate`（`YYYY-MM-DD`）が必須。`author` は必ず依頼者に確認して書く（省略すると「匿名」になる）。`tags` は既存の記事のタグに合わせる。`updatedDate` は公開済みの記事を直したときだけ書く。定義は `src/content.config.ts`
- 本文の見出しは `##` から使う
- 書き方の見本は `src/content/blog/2026-12-09-markdown-sample.md`、ひな形は `POSTING_TEMPLATE.md`

### 画像とリンク

- 画像は `src/assets/blog/` に置き、記事からは `../../assets/blog/ファイル名` で参照する。`heroImage` も同じ形式の相対パスで書く
- `/` で始まる画像パスは使わない（ビルドエラーになる）
- 画像には内容がわかる代替テキストを付ける
- ブログ内の別の記事へのリンクは `../記事のファイル名/` という相対パスで書く

### 内容

- 依頼者が渡していない事実（数値、実験結果、引用、人名、日付、参考文献）を作らない。情報が足りないときは質問する
- 依頼者の文章の意味や主張を変えない
- 出典や利用条件が確認できない他人の文章・画像を載せない

### 変更してよい範囲

- 記事の投稿で変更してよいのは `src/content/blog/` と `src/assets/blog/` の中だけ
- デザイン、設定、ワークフロー（`src/components/`、`src/pages/`、`astro.config.mjs`、`.github/` など）は、はっきり頼まれた場合を除いて変更しない
- 他のメンバーの記事を変更・削除しない

### 確認と公開

- コミットの前に `npm run build` を実行し、成功することを確かめる
- プレビューは `npx astro dev --background` で起動し、http://localhost:4321/kklab-blog/ を案内する。終わったら `npx astro dev stop` で止める
- 依頼者がはっきり指示するまで、コミットもプッシュもしない
- コミットするのは今回の記事と画像のファイルだけにする（`git add .` は使わず、ファイルを指定する）
- コミットメッセージは `新規投稿: 記事のタイトル`、修正のときは `記事を修正: 記事のタイトル`
- プッシュの前に `git pull --rebase origin main` を実行する。衝突したら解決せずに止めて報告する
- プッシュ後は `gh run watch` などでデプロイの成功を確かめ、公開 URL（`https://kklab.mobi/kklab-blog/blog/<ファイル名から .md を除いたもの>/`）を報告する
- 失敗したら、原因と状況をそのまま報告する

## サイト本体を変更するとき

サイトはサブパス `/kklab-blog/` で公開されている。ページやコンポーネントにサイト内リンクを書くときは、`src/utils/url.ts` の `withBase()` を使う（`<a href="/blog/">` と直接書くとリンク切れになる）。
