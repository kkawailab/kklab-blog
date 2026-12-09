# ゼミ用ブログ投稿マニュアル - スクリーンショット付き詳細ガイド

## 概要

このドキュメントは、ゼミメンバー全員が簡単に投稿できるようにするための、ステップバイステップのガイドです。

---

## 📋 目次

1. [環境セットアップ](#環境セットアップ)
2. [投稿ファイルの作成](#投稿ファイルの作成)
3. [フロントマターの記載](#フロントマターの記載)
4. [記事の執筆](#記事の執筆)
5. [画像の追加](#画像の追加)
6. [ローカルでのプレビュー](#ローカルでのプレビュー)
7. [投稿の公開](#投稿の公開)
8. [Q&A](#qa)

---

## 🛠️ 環境セットアップ

### ステップ 1: リポジトリをクローン

初回のみ必要です。

```bash
git clone https://github.com/kkawailab/kklab-blog.git
cd kklab-blog
```

**実行結果例:**
```
Cloning into 'kklab-blog'...
remote: Enumerating objects: 42, done.
remote: Counting objects: 100% (42/42), done.
remote: Compressing objects: 100% (38/38), done.
remote: Receiving objects: 100% (42/42), 2.50 MiB, done.
Resolving deltas: 100% (0/0), done.
```

### ステップ 2: 依存パッケージをインストール

初回のみ必要です。

```bash
npm install
```

**実行時間**: 1～3分程度

**実行結果例:**
```
added 234 packages in 45s
```

> **💡 ヒント**: 2回目以降の投稿では、このステップをスキップできます。

---

## 📂 投稿ファイルの作成

### ステップ 1: VSCode を開く

プロジェクトディレクトリをVSCodeで開きます。

```bash
code .
```

または、VSCode のメニューから `File > Open Folder` でプロジェクトを選択します。

### ステップ 2: ブログ投稿フォルダに移動

左パネルのファイル探索欄で、以下のパスに移動します：
```
src/content/blog/
```

### ステップ 3: 新しいファイルを作成

フォルダを右クリックして `New File` を選択するか、フォルダが選択された状態で `Ctrl+N` を押します。

**ファイル名の形式（推奨）:**
```
YYYY-MM-DD-title.md
```

**例:**
```
2026-12-10-seminar-report.md
2026-12-15-research-findings.md
2026-12-20-project-update.md
```

> **📝 ファイル名のルール:**
> - 日付（YYYY-MM-DD）から始めると、投稿が時系列で整理されます
> - 英数字とハイフンのみ使用してください
> - 必ず `.md` で終わること

---

## ⚙️ フロントマターの記載

新しく作成した `.md` ファイルを開き、以下の内容をコピーします：

### テンプレート

```yaml
---
title: "タイトルをここに書く"
description: "この投稿についての簡潔な説明（150字以内推奨）"
author: "あなたの名前"
pubDate: 2026-12-10
updatedDate: 2026-12-11
heroImage: "../../assets/blog-placeholder-1.jpg"
tags: ["タグ1", "タグ2", "タグ3"]
---
```

### フィールドの詳細説明

| フィールド | 必須 | 説明 | 注意点 |
|-----------|------|------|--------|
| `title` | ✅ | 投稿のタイトル | 何についての投稿かわかりやすく |
| `description` | ✅ | 投稿の説明 | 150字以内推奨、検索結果に表示 |
| `author` | ✅ | 投稿者の名前 | 本名やニックネーム |
| `pubDate` | ✅ | 公開日（YYYY-MM-DD） | タイムゾーン不要 |
| `updatedDate` | ❌ | 更新日（YYYY-MM-DD） | 編集したときのみ記載 |
| `heroImage` | ❌ | 投稿のトップ画像 | 後で指定可能、ホルダーは以下 |
| `tags` | ❌ | カテゴリー・タグ | 複数指定可、空配列でOK |

### heroImage の選択肢

自分の画像が無い場合は、あらかじめ用意された画像を使えます（パスは投稿ファイルからの相対パスで書きます）：
- `../../assets/blog-placeholder-1.jpg`
- `../../assets/blog-placeholder-2.jpg`
- `../../assets/blog-placeholder-3.jpg`
- `../../assets/blog-placeholder-4.jpg`
- `../../assets/blog-placeholder-5.jpg`
- `../../assets/blog-placeholder-about.jpg`

### 実例

```yaml
---
title: "12月ゼミ報告会の内容まとめ"
description: "今月のゼミ報告会で発表された各メンバーの研究進捗と主な議論内容"
author: "山田太郎"
pubDate: 2026-12-10
updatedDate: 2026-12-11
heroImage: "../../assets/blog-placeholder-3.jpg"
tags: ["報告会", "研究進捗", "December"]
---
```

---

## ✍️ 記事の執筆

フロントマターの後に、マークダウン形式で記事を書きます。

### マークダウン文法リファレンス

#### 見出し

```markdown
# 見出しレベル1（ページのタイトル）
## 見出しレベル2（主要セクション）
### 見出しレベル3（サブセクション）
#### 見出しレベル4（詳細セクション）
```

**レンダリング結果:**
- 各見出しは自動的に目次に含まれます

#### テキスト装飾

```markdown
**太字** - 重要な言葉を強調
*斜体* - 軽い強調や外来語
~~打消し線~~ - 訂正や削除内容の表示
```

#### リスト

```markdown
- 箇条書きアイテム1
- 箇条書きアイテム2
  - ネストされたアイテム
    - さらにネストされたアイテム

1. 番号付きリスト1
2. 番号付きリスト2
   1. ネストされた番号付きリスト
```

#### ブロッククォート

```markdown
> これは重要な引用です
> 複数行の場合は各行の先頭に > を付けます

> **注意** 
> 見出しを含めることもできます
```

#### リンク

```markdown
[テキスト](URL)
[GitHub](https://github.com)
[ブログ内の別の記事](../2026-12-10-welcome/)
```

#### コード

**インラインコード:**
```markdown
`npm run dev` コマンドで開発サーバーを起動します
```

**コードブロック:**
```markdown
\`\`\`javascript
function greet(name) {
  console.log(`Hello, ${name}!`);
}
\`\`\`

\`\`\`bash
npm install
npm run dev
\`\`\`

\`\`\`yaml
title: "Example"
author: "Me"
pubDate: 2026-12-10
\`\`\`
```

#### 表

```markdown
| 列1 | 列2 | 列3 |
|-----|-----|-----|
| データ | データ | データ |
| データ | データ | データ |
```

#### 区切り線

```markdown
---
```

### 実例：完全な投稿

```markdown
---
title: "第1回ゼミ報告会レポート"
description: "12月10日開催のゼミ報告会の要点と議論内容をまとめました"
author: "山田太郎"
pubDate: 2026-12-10
tags: ["報告会", "研究進捗"]
---

## 開催概要

**開催日時**: 2026年12月10日（木） 14:00-16:00
**場所**: B棟 302号室
**参加者**: 6名

## 発表内容

### 山田花子さん: 深層学習プロジェクトの進捗

深層学習を用いた画像認識モデルの開発状況について発表がありました。

**主な成果:**
- モデルの精度が前月比で **5%向上**
- 新しいデータセットの収集が完了

> **重要** このアプローチは業界で新しい試みです

### 鈴木健太さん: 自然言語処理の研究

テキスト分類タスクへの応用について発表。

**課題:**
1. データセットのバランスが悪い
2. 計算時間が長い
3. 一部モデルが収束しない

## 議論内容

議論では以下の点が指摘されました：

- データ前処理の重要性
- 複数モデルのアンサンブル学習の検討
- より高性能なGPUの活用

## 次回の予定

| 項目 | 内容 |
|-----|-----|
| 開催日 | 12月25日（木）|
| 時間 | 14:00-16:00 |
| 場所 | B棟 302号室 |
| 予定 | 中間発表会 |

---

**詳細な資料は各メンバーから別途共有予定です。**
```

---

## 🖼️ 画像の追加

### ステップ 1: 画像フォルダを作成（初回のみ）

`src/assets/` に `blog` フォルダが無い場合、作成します：
```
src/assets/blog/
```

### ステップ 2: 画像をアップロード

自分の画像ファイルを `src/assets/blog/` フォルダにコピーします。

**対応形式:**
- JPG / JPEG
- PNG
- WebP
- GIF

### ステップ 3: 記事内で画像を参照

マークダウン形式で以下のように記載します：

```markdown
![画像の説明文](../../assets/blog/my-image.png)
```

> **📝 重要**
> - 相対パスを正しく指定してください
> - `../../` は投稿ファイル（`src/content/blog/`）から `src/` までのパスです
> - `/` で始まるパス（例: `/my-image.png`）は使えません。ビルドエラーになります
> - ファイル名は大文字小文字を区別します

### ステップ 4: トップ画像として設定

フロントマターで `heroImage` を指定すると、投稿のトップに大きく表示されます：

```yaml
heroImage: "../../assets/blog/my-featured-image.jpg"
```

---

## 👀 ローカルでのプレビュー

### ステップ 1: 開発サーバーを起動

```bash
npm run dev
```

**実行結果:**
```
 astro  v7.4.14 ready in 1494 ms
┃ Local    http://localhost:4321/kklab-blog/
┃ Network  use --host to expose
watching for file changes...
```

### ステップ 2: ブラウザで確認

ブラウザを開いて以下のURLにアクセス：
```
http://localhost:4321/kklab-blog/
```

### ステップ 3: ブログページで投稿を確認

上部メニューの「ブログ」をクリックして、あなたの投稿が表示されているか確認します。

**新しい投稿が反映されない場合:**
1. ファイルが `src/content/blog/` に保存されているか確認
2. ファイル名が `.md` で終わっているか確認
3. フロントマターが正しく記載されているか確認
4. ターミナルでエラーメッセージを確認

### ステップ 4: 終了

ターミナルで `Ctrl + C` キーを押してサーバーを停止します。

---

## 📤 投稿の公開

### ステップ 1: Git に変更を加える

投稿が完成したら、以下のコマンドを実行します：

```bash
git add .
```

### ステップ 2: コミット

```bash
git commit -m "新規投稿: 投稿のタイトル"
```

**例:**
```bash
git commit -m "新規投稿: 第1回ゼミ報告会"
git commit -m "新規投稿: 画像認識モデルの実装方法"
```

### ステップ 3: プッシュ

```bash
git push origin main
```

**実行結果:**
```
Enumerating objects: 4, done.
Counting objects: 100% (4/4), done.
Delta compression using up to 8 threads
Compressing objects: 100% (3/3), done.
Writing objects: 100% (3/3), 1.23 KiB | 1.23 MiB/s, done.
Total 3 (delta 1), reused 0 (delta 0), pack-reused 0
remote: Resolving deltas: 100% (1/1), done.
To github.com:kkawailab/kklab-blog.git
   fc36af1..a1b2c3d  main -> main
```

> **✅ 完了！**
> 
> あなたの投稿が公開されました。リポジトリの設定に応じて、自動的にサイトが更新されます。

---

## Q&A

### Q1: 日本語が文字化けする

**A:** VSCode のファイルの文字エンコーディングが UTF-8 になっていることを確認してください。

**確認方法:**
1. ウィンドウの右下を見ます
2. 「UTF-8」と表示されていることを確認
3. 表示されていない場合は、右下の文字コードをクリックして「UTF-8」を選択

### Q2: 画像が表示されない

**A:** 以下を確認してください：

- [ ] 画像ファイルが `src/assets/blog/` に保存されている
- [ ] マークダウンでの参照パスが正しい（`../../assets/blog/`）
- [ ] ファイル名のスペルが正確（大文字小文字を区別）
- [ ] ファイル拡張子が正しい（.jpg, .png など）
- [ ] ファイルが破損していない

### Q3: 投稿が表示されない

**A:** 以下を確認してください：

- [ ] ファイルが `src/content/blog/` に保存されている
- [ ] ファイル名が `.md` で終わっている
- [ ] フロントマターが正しく記載されている（`---` で囲まれている）
- [ ] `title`、`description`、`author`、`pubDate` が指定されている
- [ ] `pubDate` の形式が `YYYY-MM-DD` である

### Q4: 過去の投稿を編集したい

**A:** 該当の `.md` ファイルを編集するだけです。ローカルで確認した後、プッシュします。

```bash
# 編集・保存後
git add .
git commit -m "投稿編集: タイトル"
git push origin main
```

**更新日を更新する場合:**
```yaml
updatedDate: 2026-12-11
```

### Q5: 投稿を削除したい

**A:** 以下のコマンドを実行します：

```bash
git rm src/content/blog/post-name.md
git commit -m "投稿削除: タイトル"
git push origin main
```

### Q6: 複数の投稿を同時に作成したい

**A:** 複数の `.md` ファイルを `src/content/blog/` に作成して、まとめてコミット・プッシュします：

```bash
git add .
git commit -m "複数の新規投稿を追加"
git push origin main
```

### Q7: マークダウン形式を詳しく知りたい

**A:** Astro テンプレートに含まれる `markdown-style-guide.md` をご覧ください。

また、以下のオンラインリソースも参考になります：
- [Markdown Cheatsheet](https://github.com/adam-p/markdown-here/wiki/Markdown-Cheatsheet)
- [Markdownガイド（日本語）](https://www.markdown.jp/)

### Q8: コマンドラインを使いたくない

**A:** GitHub の Web インターフェースを使用できます：

1. GitHub でリポジトリを開く
2. `src/content/blog/` フォルダを選択
3. `Add file > Create new file` をクリック
4. ファイル名と内容を入力
5. `Commit changes` をクリック

ただし、コマンドラインを使う方がより効率的です。

---

## 🔧 トラブルシューティング

### サーバーが起動しない

```bash
# キャッシュをクリア
rm -rf .astro

# サーバーを再起動
npm run dev
```

### ビルドエラーが発生する

```bash
# ビルドをテスト
npm run build
```

エラーメッセージを確認して、フロントマターやマークダウンの形式をチェックしてください。

### 依存パッケージが見つからない

```bash
# 再インストール
rm -rf node_modules
npm install
```

---

## 📚 チェックリスト

投稿する前に、以下を確認してください：

- [ ] ファイルが `src/content/blog/` に保存されている
- [ ] ファイル名が `YYYY-MM-DD-title.md` 形式
- [ ] フロントマターが正しく記載されている
- [ ] 必須フィールド（title, description, author, pubDate）がすべて指定されている
- [ ] `pubDate` の形式が `YYYY-MM-DD`
- [ ] 画像を使用している場合は、パスが正しい
- [ ] マークダウン文法が正しい
- [ ] `npm run dev` でローカル確認している
- [ ] `git add .` と `git commit` を実行している
- [ ] `git push origin main` でプッシュしている

---

## 🚀 次のステップ

投稿の公開後：

1. **リンクを共有** - ゼミメンバーに投稿のリンクを共有
2. **フィードバックを受ける** - コメントや意見を募る
3. **定期的に更新** - 研究の進捗を共有し続ける

---

**ご質問やサポートが必要な場合は、ゼミのメンバーにお気軽にお聞きください。**

**ハッピー投稿！** 🎉
