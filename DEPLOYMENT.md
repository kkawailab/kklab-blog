# デプロイガイド（GitHub Pages）

このブログは、`main` ブランチにプッシュすると GitHub Actions が自動でビルドし、GitHub Pages に公開します。

## 公開 URL

| ページ | URL |
| :--- | :--- |
| トップ | https://kklab.mobi/kklab-blog/ |
| 記事一覧 | https://kklab.mobi/kklab-blog/blog/ |
| RSS | https://kklab.mobi/kklab-blog/rss.xml |

`https://kkawailab.github.io/kklab-blog/` にアクセスしても、上記の独自ドメイン（kklab.mobi）へ自動的に転送されます。

## 公開までの流れ

1. メンバーが `main` ブランチにプッシュする
2. GitHub Actions のワークフロー「Deploy to GitHub Pages」（`.github/workflows/deploy.yml`）が起動する
3. `withastro/action` が依存パッケージをインストールし、`astro build` でサイトを生成する
4. `actions/deploy-pages` が生成物を GitHub Pages に公開する

通常 1〜3 分で反映されます。`gh-pages` ブランチは使いません（ビルド結果は Actions の成果物として直接公開されます）。

## 関係する設定

### GitHub リポジトリ側

**Settings → Pages → Build and deployment → Source** は **GitHub Actions** にします。

「Deploy from a branch」になっていると、プッシュのたびに GitHub が Jekyll でのビルドも試み、「pages build and deployment」という別のワークフローが毎回失敗します（サイト自体は表示されますが、失敗通知が届きます）。

### `astro.config.mjs`

```js
export default defineConfig({
	site: 'https://kklab.mobi', // オリジンのみ
	base: '/kklab-blog',        // リポジトリ名のパス
	// ...
});
```

サイトはサブパス `/kklab-blog/` で公開されるため、サイト内リンクには必ずベースパスを付ける必要があります。ページやコンポーネントでリンクを書くときは `src/utils/url.ts` の `withBase()` を使ってください。

```astro
---
import { withBase } from '../utils/url';
---
<a href={withBase('/blog/')}>ブログ</a>
```

`<a href="/blog/">` のように直接書くと `https://kklab.mobi/blog/` を指してしまい、リンク切れになります。

## デプロイ状況の確認

- 実行履歴: https://github.com/kkawailab/kklab-blog/actions
- 緑のチェックなら成功、赤い × なら失敗です。失敗した実行を開くとログでエラー内容を確認できます。

## トラブルシューティング

### プッシュしたのに反映されない

1. Actions の実行履歴で、最新の「Deploy to GitHub Pages」が成功しているか確認する
2. 成功しているなら、ブラウザのキャッシュを無視して再読み込みする（Ctrl+Shift+R / Cmd+Shift+R）

### ビルドが失敗する

プッシュ前にローカルで `npm run build` を実行すると、同じエラーを手元で確認できます。よくある原因は次のとおりです。

- フロントマターの必須項目（`title` / `description` / `pubDate`）が抜けている
- フロントマターの書式が崩れている（`---` の閉じ忘れ、引用符の閉じ忘れなど）
- `heroImage` や本文の画像パスが間違っている（`/` で始まるパスは不可。`../../assets/...` の相対パスで書く）

### Node.js のバージョンエラー

Astro 7 は Node.js 22.23.4 以上が必要です。ローカルで `node --version` を確認してください。

## メンバーへの案内テンプレート

> **ゼミブログを公開しました**
>
> ブログ: https://kklab.mobi/kklab-blog/
>
> 投稿の手順
>
> 1. リポジトリをクローンして準備する
>    ```bash
>    git clone https://github.com/kkawailab/kklab-blog.git
>    cd kklab-blog
>    npm install
>    ```
> 2. `POSTING_TEMPLATE.md` を `src/content/blog/` にコピーし、`2026-12-10-my-first-post.md` のような名前を付けて記事を書く
> 3. `npm run dev` を実行し、http://localhost:4321/kklab-blog/ で表示を確認する
> 4. プッシュして公開する
>    ```bash
>    git add .
>    git commit -m "新規投稿: タイトル"
>    git push origin main
>    ```
>
> 詳しくは `POSTING_GUIDE.md` を見てください。
