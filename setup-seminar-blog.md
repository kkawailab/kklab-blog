# ゼミ用ブログ - 完全セットアップガイド

## 🎉 プロジェクト完成！

ゼミメンバー全員が簡単に投稿できるブログシステムが完成しました。

---

## 📚 ドキュメント一覧

このプロジェクトには、以下のドキュメントが含まれています：

### 1. **README.md** （必読）
プロジェクトの概要と基本情報

### 2. **POSTING_GUIDE.md** （推奨）
シンプルな投稿マニュアル（マークダウン形式）
- クイックスタート
- ファイルの作成方法
- フロントマターの記載方法
- マークダウン文法
- トラブルシューティング

### 3. **POSTING_GUIDE_DETAILED.md** （詳細版）
詳細で例が豊富な投稿マニュアル
- ステップバイステップガイド
- 完全な実例
- スクリーンショット用の説明
- 豊富なQ&A
- チェックリスト

### 4. **POSTING_GUIDE_HTML.html** （HTML版）
ブラウザで表示可能な美しいマニュアル
- スタイリング済み
- 目次付き
- インタラクティブなチェックリスト
- 印刷対応

### 5. **POSTING_TEMPLATE.md** （テンプレート）
投稿ファイルのテンプレート
- コピー&ペーストで使用可能
- 必須フィールドを含む

### 6. **AGENT_POSTING_GUIDE.md** （エージェント向け）
Claude Code などのコーディングエージェントから投稿する手順
- 依頼文の例
- エージェントに守らせるルール（同じ内容を `AGENTS.md` にも記載）
- 公開前の確認点

### 7. **DEPLOYMENT.md** （デプロイガイド）
公開の仕組みとトラブル対応

### 8. **setup-seminar-blog.md** （このファイル）
プロジェクトの全体的な説明

---

## 🚀 クイックスタート（2分以内）

### 初回セットアップ

```bash
# 1. リポジトリをクローン
git clone https://github.com/kkawailab/kklab-blog.git
cd kklab-blog

# 2. 依存パッケージをインストール
npm install

# 3. 開発サーバーを起動
npm run dev

# 4. ブラウザで確認
# http://localhost:4321/kklab-blog/ を開く
```

### 投稿を作成・公開

```bash
# 1. src/content/blog/ に新しい .md ファイルを作成
# 例: 2026-12-10-my-post.md

# 2. ファイルにメタデータと記事を記載
# POSTING_GUIDE.md を参考に

# 3. ローカルで確認
npm run dev
# http://localhost:4321/kklab-blog/blog/ で確認

# 4. 公開
git add .
git commit -m "新規投稿: タイトル"
git push origin main
```

---

## 📂 プロジェクト構成

```
kklab-blog/
├── README.md                    # プロジェクト概要
├── POSTING_GUIDE.md            # シンプルなマニュアル
├── POSTING_GUIDE_DETAILED.md   # 詳細なマニュアル
├── POSTING_GUIDE_HTML.html     # HTML版マニュアル
├── POSTING_TEMPLATE.md         # 投稿テンプレート
├── AGENT_POSTING_GUIDE.md      # エージェントから投稿する手順
├── AGENTS.md                   # エージェントが自動で読む指示書
├── DEPLOYMENT.md               # デプロイガイド
├── setup-seminar-blog.md       # このファイル
├── astro.config.mjs            # Astro設定
├── package.json                # 依存パッケージ
├── src/
│   ├── content/
│   │   ├── blog/              # 📝 投稿ファイルはここ！
│   │   │   ├── 2026-12-10-welcome.md
│   │   │   └── ... 他の投稿
│   ├── content.config.ts      # コンテンツ設定（フロントマターの定義）
│   ├── consts.ts              # サイト名・説明文などの設定
│   ├── assets/
│   │   ├── blog/              # 🖼️ 投稿用の画像はここ！
│   │   └── fonts/
│   ├── components/            # Astro コンポーネント
│   ├── layouts/               # ページレイアウト
│   ├── pages/                 # ページコンポーネント（guide.astro は POSTING_GUIDE.md を表示）
│   ├── styles/                # CSS スタイル
│   └── utils/                 # リンク生成などの共通処理
└── public/                     # 静的アセット

🔑 重要なフォルダ:
  - src/content/blog/ ← 投稿ファイル（.md）をここに配置
  - src/assets/blog/  ← 画像ファイルをここに配置
```

---

## ✨ 主な機能

### 1. **複数メンバーの投稿対応**
- 誰もが簡単に投稿可能
- Git/GitHub ベースで管理
- バージョン管理も自動

### 2. **豊富なメタデータ**
- 投稿のタイトル
- 説明文（SEO対応）
- 作成者情報（`author` フィールド）
- 公開日・更新日
- トップ画像
- タグ・カテゴリー

### 3. **マークダウン対応**
- 見出し、リスト、表、コード
- 画像の埋め込み
- 内部リンク

### 4. **高性能**
- 高速ロード
- SEO最適化

### 5. **その他**
- RSS フィード
- Sitemap 自動生成
- MDX（JSX in Markdown）対応

---

## 👥 ゼミメンバー向けの推奨手順

### ステップ 1: 環境準備（リーダーまたは1人のみ）
```bash
git clone https://github.com/kkawailab/kklab-blog.git
cd kklab-blog
npm install
```

### ステップ 2: リーダーがメンバーを招待
GitHub リポジトリに Collaborator として招待します。

### ステップ 3: 各メンバーがクローン
```bash
git clone https://github.com/kkawailab/kklab-blog.git
cd kklab-blog
npm install
```

### ステップ 4: 投稿作成・公開
1. `POSTING_GUIDE.md` を読む
2. `src/content/blog/` に `.md` ファイルを作成
3. `npm run dev` でプレビュー
4. `git push origin main` で公開

---

## 🎯 一般的な使用例

### 例 1: 研究の進捗報告

```markdown
---
title: "機械学習プロジェクト（12月）進捗報告"
description: "データセットの準備が完了し、モデルの学習を開始しました"
author: "山田太郎"
pubDate: 2026-12-10
tags: ["研究進捗", "機械学習"]
heroImage: "../../assets/blog-placeholder-1.jpg"
---

## 先月の目標

1. データセットの収集
2. 前処理スクリプトの作成
3. ベースラインモデルの実装

## 完了した内容

...
```

### 例 2: ゼミ活動の記録

```markdown
---
title: "第1回ゼミ報告会レポート"
description: "12月のゼミ報告会での各メンバーの発表内容"
author: "鈴木花子"
pubDate: 2026-12-10
tags: ["報告会", "December"]
---

## 開催概要

**日時**: 2026年12月10日 14:00-16:00
**場所**: B棟 302号室
**参加者**: 6名

...
```

### 例 3: 技術的なナレッジの共有

```markdown
---
title: "PyTorchでのGPU利用方法"
description: "効率的にGPUを活用してモデル学習を高速化する方法"
author: "佐藤健一"
pubDate: 2026-12-10
tags: ["技術", "PyTorch", "GPU"]
---

## 環境構築

...

## ベストプラクティス

...
```

---

## 🔧 カスタマイズ方法

### サイトのタイトル・説明を変更

`src/consts.ts` を編集：

```typescript
export const SITE_TITLE = 'KKLab ブログ';
export const SITE_DESCRIPTION = '名古屋市立大学 河合勝彦研究室 (KKLab) のゼミブログ。…';
```

### サイトのデザインを変更

`src/styles/global.css` を編集

### ヘッダー・フッターを変更

`src/components/Header.astro`
`src/components/Footer.astro` を編集

---

## 📊 コンテンツ設定の詳細

### フロントマター スキーマ（`src/content.config.ts`）

```typescript
// 必須フィールド
title: string              // 投稿のタイトル
description: string       // 説明文
pubDate: Date             // 公開日

// オプションフィールド
author?: string           // 投稿者名（省略すると「匿名」）
updatedDate?: Date        // 更新日
heroImage?: ImageMetadata // トップ画像
tags?: string[]           // タグ（配列）
```

---

## ✅ チェックリスト

セットアップ完了後、以下を確認してください：

- [ ] GitHub にリポジトリが作成されている
- [ ] `npm install` が成功している
- [ ] `npm run dev` でサーバーが起動する
- [ ] ブラウザで http://localhost:4321/kklab-blog/ にアクセスできる
- [ ] ブログページにウェルカム投稿が表示されている
- [ ] 投稿マニュアルをメンバーに配布した
- [ ] メンバーを GitHub Collaborator として招待した

---

## 🆘 トラブルシューティング

### サーバーが起動しない
```bash
rm -rf .astro
npm run dev
```

### ビルドエラー
```bash
npm run build
# エラーメッセージを確認
```

### パッケージがインストールされていない
```bash
rm -rf node_modules package-lock.json
npm install
```

### 投稿が表示されない
1. ファイルが `src/content/blog/` に保存されているか確認
2. ファイル名が `.md` で終わっているか確認
3. フロントマターが正しいか確認
4. `pubDate` が指定されているか確認

---

## 📖 推奨リソース

- [Astro 公式ドキュメント](https://docs.astro.build)
- [Markdown ガイド](https://www.markdown.jp/)
- [Git 初心者向けガイド](https://github.com/firstcontributions/first-contributions)

---

## 🎉 まとめ

✅ **セットアップ完了！**

このブログシステムは以下が特徴です：

1. **簡単** - マークダウンで記事を書くだけ
2. **協調的** - Git を使ってメンバーが一緒に管理
3. **高速** - Astro による高性能な静的サイト生成
4. **スケーラブル** - メンバーが増えてもすぐに対応可能
5. **SEO対応** - 検索エンジンに最適化

---

**ゼミメンバーの皆さん、ハッピー投稿！** 🚀

ご質問や問題がある場合は、このリポジトリの Issue を作成するか、ゼミのリーダーに相談してください。
