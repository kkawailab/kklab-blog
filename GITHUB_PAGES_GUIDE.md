# GitHub Pages デプロイガイド

## 🚀 デプロイ完了！

ゼミ用ブログが GitHub Pages で公開されました。

---

## 📍 公開URL

### メインサイト
```
https://kkawailab.github.io/kklab-blog
```

### ブログページ
```
https://kkawailab.github.io/kklab-blog/blog
```

---

## 🔄 デプロイの仕組み

### GitHub Actions による自動デプロイ

以下の設定により、自動的にデプロイされます：

**ワークフローファイル**: `.github/workflows/deploy.yml`

**デプロイのトリガー:**
1. `main` ブランチへの `git push` 時に自動デプロイ
2. GitHub の Actions タブから手動トリガーも可能

**デプロイフロー:**
```
git push origin main
  ↓
GitHub Actions がコミットを検出
  ↓
npm install → npm run build
  ↓
静的サイトを生成（dist/ フォルダ）
  ↓
GitHub Pages にデプロイ
  ↓
https://kkawailab.github.io/kklab-blog で公開
```

### デプロイ時間

通常 1～3分で完了します。

---

## ✅ デプロイ状態の確認

### 方法 1: GitHub Actions タブで確認

1. GitHub リポジトリにアクセス
2. `Actions` タブをクリック
3. ワークフロー実行状況を確認
   - ✅ 緑色: デプロイ成功
   - ❌ 赤色: デプロイ失敗

### 方法 2: リポジトリ設定で確認

1. Settings > Pages
2. "Your site is live at: https://..." と表示
3. URL をクリックしてアクセス可能か確認

---

## 📝 投稿が反映されるまでの流れ

```
新しい投稿を作成（.md ファイル）
  ↓
npm run dev でローカル確認
  ↓
git add .
git commit -m "新規投稿: タイトル"
git push origin main
  ↓
GitHub Actions が自動実行
  ↓
npm run build でサイト生成
  ↓
GitHub Pages にデプロイ（1～3分）
  ↓
https://kkawailab.github.io/kklab-blog で公開
```

---

## 🔧 設定ファイル

### astro.config.mjs

```javascript
export default defineConfig({
	site: 'https://kkawailab.github.io/kklab-blog',  // サイトURL
	base: '/kklab-blog',                              // ベースパス
	output: 'static',                                 // 静的サイト出力
	integrations: [mdx(), sitemap()],
	// ...
});
```

**設定項目の説明:**
- `site`: ブログの完全URL（GitHub Pages の URL）
- `base`: サブディレクトリパス（`/kklab-blog` が必要）
- `output: 'static'`: 静的サイト生成モード

### .github/workflows/deploy.yml

GitHub Actions の自動デプロイ設定。以下の処理を実行：
1. リポジトリをチェックアウト
2. `npm install` で依存パッケージをインストール
3. `npm run build` でサイトをビルド
4. `dist/` フォルダを GitHub Pages にデプロイ

---

## 🆘 トラブルシューティング

### サイトが表示されない

**確認項目:**
1. GitHub Actions のワークフロー実行状況を確認
   - `Actions` タブで最新の実行ログを確認
   - エラーメッセージがないか確認

2. GitHub Pages の設定を確認
   - Settings > Pages
   - Branch が `gh-pages` になっているか確認
   - 自動的に `gh-pages` ブランチが作成されるはずです

3. URL が正しいか確認
   - `https://kkawailab.github.io/kklab-blog`
   - 末尾の `/kklab-blog` を忘れずに

### デプロイ失敗エラー

**一般的なエラーと対処:**

#### エラー: "npm ERR!"
- `npm install` が失敗している可能性
- **対処:** 
  ```bash
  rm -rf node_modules package-lock.json
  npm install
  git add .
  git commit -m "依存パッケージを再インストール"
  git push origin main
  ```

#### エラー: "build failed"
- マークダウン形式やフロントマターが不正な可能性
- **対処:**
  ```bash
  npm run build
  # エラーメッセージを確認
  ```

#### エラー: "404 Not Found"
- リンクが正しくない可能性（`/kklab-blog` パスが必要）
- **対処:** 相対リンクを確認

---

## 📊 デプロイ履歴の確認

### GitHub Actions から確認

```
リポジトリ > Actions > Deploy to GitHub Pages
```

ここで過去のすべてのデプロイ実行が表示されます。

**表示内容:**
- 実行日時
- トリガー元（push / 手動）
- 実行時間
- 成功/失敗ステータス
- ビルドログ

---

## 🔑 重要なポイント

✅ **コミット・プッシュするだけで自動デプロイ**
- 手動でビルド・アップロードは不要
- GitHub Actions が自動実行

✅ **タイムラグは 1～3分**
- 投稿後、すぐには反映されない
- 1～3分待つ必要があります

✅ **main ブランチ以外は自動デプロイされない**
- 他のブランチは個別設定が必要
- 通常は main でのみ運用

✅ **すべての変更を記録**
- Git の履歴に全てのデプロイが記録
- ロールバックも可能

---

## 🎯 メンバー向けの説明

**メンバーに伝えるべきこと:**

> 投稿を作成して `git push origin main` するだけで、自動的にブログに公開されます！
> 
> 1～3分くらいで https://kkawailab.github.io/kklab-blog に反映されます。
> 
> デプロイ中にアクセスしても大丈夫。GitHub Actions が完了するまで待つだけです。

---

## 📚 参考資料

- [Astro 公式: GitHub Pages デプロイ](https://docs.astro.build/en/guides/deploy/github/)
- [GitHub Pages 公式ドキュメント](https://pages.github.com/)
- [GitHub Actions 公式ドキュメント](https://docs.github.com/en/actions)

---

**🎉 完全に自動化されたブログシステムの完成です！**
