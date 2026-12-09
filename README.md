# KKLab ブログ

名古屋市立大学 河合勝彦研究室 (KKLab) のゼミブログです。[Astro](https://astro.build/) で作られており、Markdown ファイルを追加してプッシュするだけで記事を公開できます。

**公開 URL: https://kklab.mobi/kklab-blog/**

## ドキュメント

| ファイル | 内容 |
| :--- | :--- |
| [POSTING_GUIDE.md](./POSTING_GUIDE.md) | 投稿マニュアル（まずはこれ）。サイトの「[投稿の仕方](https://kklab.mobi/kklab-blog/guide/)」ページにも同じ内容が表示されます |
| [AGENT_POSTING_GUIDE.md](./AGENT_POSTING_GUIDE.md) | コーディングエージェント（Claude Code など）から投稿する手順。サイトの「[コーディングエージェントから投稿する](https://kklab.mobi/kklab-blog/guide/agent/)」ページにも表示されます |
| [AGENTS.md](./AGENTS.md) | エージェントが自動で読む指示書（投稿時のルール） |
| [POSTING_GUIDE_DETAILED.md](./POSTING_GUIDE_DETAILED.md) | 投稿マニュアル（詳細版） |
| [POSTING_GUIDE_HTML.html](./POSTING_GUIDE_HTML.html) | 投稿マニュアル（ブラウザ表示・印刷用） |
| [POSTING_TEMPLATE.md](./POSTING_TEMPLATE.md) | 記事のひな形 |
| [DEPLOYMENT.md](./DEPLOYMENT.md) | 公開の仕組みとトラブル対応 |
| [setup-seminar-blog.md](./setup-seminar-blog.md) | プロジェクト全体の説明 |

## はじめかた

Node.js 22.23.4 以上が必要です。

```bash
git clone https://github.com/kkawailab/kklab-blog.git
cd kklab-blog
npm install
npm run dev
```

ブラウザで http://localhost:4321/kklab-blog/ を開くとプレビューできます。

## 記事を投稿する

1. `POSTING_TEMPLATE.md` を `src/content/blog/` にコピーし、`2026-12-10-my-post.md` のような名前を付ける
2. フロントマター（タイトル・説明・投稿者・公開日・タグ）と本文を書く
3. `npm run dev` で表示を確認する
4. `main` ブランチにプッシュすると、数分で自動的に公開される

画像は `src/assets/blog/` に置き、記事からは `../../assets/blog/ファイル名` で参照します。

## コマンド

| コマンド | 動作 |
| :--- | :--- |
| `npm install` | 依存パッケージをインストール |
| `npm run dev` | 開発サーバーを起動（http://localhost:4321/kklab-blog/） |
| `npm run build` | 本番用サイトを `./dist/` に生成 |
| `npm run preview` | 生成したサイトをローカルで確認 |

## 構成

```text
├── .github/workflows/deploy.yml  # 自動デプロイの設定
├── astro.config.mjs              # Astro の設定（公開 URL など）
├── public/                       # そのまま配信するファイル（favicon など）
└── src/
    ├── assets/
    │   └── blog/                 # 記事用の画像
    ├── components/               # ヘッダー・フッターなどの部品
    ├── content/
    │   └── blog/                 # 記事（.md / .mdx）
    ├── content.config.ts         # フロントマターの定義
    ├── consts.ts                 # サイト名・説明文
    ├── layouts/                  # 記事ページのレイアウト
    ├── pages/                    # トップ・記事一覧などのページ
    ├── styles/                   # CSS
    └── utils/                    # リンク生成などの共通処理
```

サイト内リンクを書くときは、ベースパス（`/kklab-blog`）を付けるために `src/utils/url.ts` の `withBase()` を使ってください。

## クレジット

テーマは Astro 公式のブログテンプレート（[Bear Blog](https://github.com/HermanMartinus/bearblog/) ベース）を元にしています。
