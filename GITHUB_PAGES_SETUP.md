# GitHub Pages 設定完了ガイド

## 🎯 設定の最終確認

GitHub Pages の設定を完了させるには、以下の手順に従ってください。

---

## 📝 設定手順

### ステップ 1: GitHub リポジトリの Settings を開く

以下のリンクにアクセス：
```
https://github.com/kkawailab/kklab-blog/settings/pages
```

または：
1. GitHub で `kkawailab/kklab-blog` リポジトリを開く
2. `Settings` タブをクリック
3. 左サイドバーから `Pages` を選択

### ステップ 2: Deploy from a branch を確認

**GitHub Pages** セクションで以下を確認：

```
Source
├── Branch
│   └── gh-pages  ← この項目があるか確認
└── Folder
    └── / (root)
```

**現在の状態:**
- もし `gh-pages` ブランチが表示されていない場合：
  → GitHub Actions のワークフローが初回実行待ちの可能性

**解決方法:**
1. ワークフローが実行されるまで待つ（1～3分）
2. または、main ブランチにコミットをプッシュ
   ```bash
   git push origin main
   ```

### ステップ 3: gh-pages ブランチの確認

GitHub Actions ワークフロー実行後、自動的に `gh-pages` ブランチが作成されます。

確認方法：
```
https://github.com/kkawailab/kklab-blog/branches
```

リストに `gh-pages` があればOK ✅

### ステップ 4: GitHub Actions の実行状況を確認

```
https://github.com/kkawailab/kklab-blog/actions
```

最新のワークフロー「Deploy to GitHub Pages」が表示されます。

**ステータス確認:**
- ✅ 緑色（すべてのチェックが成功）→ デプロイ完了
- ❌ 赤色（エラー）→ ログを確認してトラブルシューティング

---

## ✅ デプロイ完了の確認

### 確認事項チェックリスト

以下のすべてが満たされていることを確認：

- [ ] GitHub Pages の Settings > Pages ページにアクセス可能
- [ ] `Branch` が `gh-pages` に設定されている
- [ ] `Folder` が `/ (root)` に設定されている
- [ ] GitHub Actions タブで `Deploy to GitHub Pages` ワークフロー表示
- [ ] 最新の実行が ✅ 成功（グリーン）
- [ ] 以下の URL にアクセス可能：
  - [ ] https://kkawailab.github.io/kklab-blog
  - [ ] https://kkawailab.github.io/kklab-blog/blog

### サイトにアクセス

デプロイが完了すると、以下の URL でブログが公開されます：

```
https://kkawailab.github.io/kklab-blog
```

**ページが表示される流れ:**
1. GitHub Actions ワークフローが実行
2. `npm run build` でサイトをビルド
3. `dist/` フォルダを `gh-pages` ブランチにデプロイ
4. GitHub Pages がホストする
5. 1～3分後にアクセス可能に

---

## 🔄 初回デプロイの待機方法

**初回のみ、以下の流れになります：**

1. **コミット・プッシュ**
   ```bash
   git push origin main
   ```

2. **GitHub Actions が自動実行**
   ```
   リポジトリ > Actions タブ
   ```
   ここで実行状況を確認

3. **デプロイ完了**
   ```
   Actions タブで ✅ 成功表示
   ```

4. **サイトが公開**
   ```
   https://kkawailab.github.io/kklab-blog
   ```

**通常 1～3分で完了します**

---

## 🆘 デプロイが開始されない場合

### 原因と対処

#### 1. ワークフローが表示されない
**原因:** `.github/workflows/deploy.yml` がコミットされていない

**対処:**
```bash
git status
# deploy.yml が表示されるか確認
git add .github/workflows/deploy.yml
git commit -m "GitHub Actions ワークフロー追加"
git push origin main
```

#### 2. ワークフロー実行がスキップされている
**原因:** GitHub Actions が有効になっていない可能性

**対処:**
1. Settings > Actions > General
2. "Allow all actions and reusable workflows" を選択
3. Save

#### 3. ワークフロー実行がエラーで失敗している
**原因:** ビルドエラーまたは設定エラー

**対処:**
1. Actions タブで失敗したワークフロー をクリック
2. ログを確認
3. エラーメッセージから原因を特定
4. 修正して再度プッシュ

---

## 📊 Pages 設定の詳細

### 現在の設定内容

**ファイル:** `.github/workflows/deploy.yml`

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [ main ]           # main ブランチへのプッシュ時に実行
  workflow_dispatch:             # 手動トリガーにも対応

permissions:
  contents: read
  pages: write                   # GitHub Pages への書き込み権限
  id-token: write

jobs:
  build:                         # ビルドジョブ
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: withastro/action@v2  # Astro 用の公式アクション

  deploy:                        # デプロイジョブ
    needs: build
    environment:
      name: github-pages
    steps:
      - uses: actions/deploy-pages@v4  # GitHub Pages デプロイ
```

**Astro 設定:** `astro.config.mjs`

```javascript
export default defineConfig({
	site: 'https://kkawailab.github.io/kklab-blog',  // 公開 URL
	base: '/kklab-blog',                              // ベースパス
	output: 'static',                                 // 静的出力
	// ...
});
```

---

## 🎯 設定完了後

### すぐに利用可能

✅ ブログが公開される
✅ メンバーが投稿を追加できる
✅ 自動でデプロイされる

### メンバーへの案内

各メンバーに以下を伝えてください：

> ブログが公開されました！
> 
> **公開 URL:** https://kkawailab.github.io/kklab-blog
> 
> 投稿する方法：
> 1. リポジトリをクローン
> 2. `src/content/blog/` に `.md` ファイルを作成
> 3. `git push origin main`
> 4. 1～3分で自動的に公開されます
> 
> 詳しくは `POSTING_GUIDE.md` を参照してください。

---

## 📚 トラブルシューティング

### Q1: "404 Not Found" が表示される

**A:** サイトがまだ生成中の可能性があります

**対処:**
1. 数分待つ
2. ブラウザのキャッシュをクリア（Ctrl+Shift+Delete）
3. URL が正しいか確認：
   ```
   https://kkawailab.github.io/kklab-blog/
   ```
   末尾の `/` を忘れずに

### Q2: GitHub Actions ワークフロー実行がタイムアウトしている

**A:** ビルドに時間がかかっている可能性

**対処:**
- ログを確認
- `npm install` のキャッシュをクリア
- 大きなファイルがないか確認

### Q3: `base: /kklab-blog` のパスがおかしい

**A:** Astro 設定が GitHub Pages 用に正しく設定されています

**確認:**
```javascript
// astro.config.mjs
export default defineConfig({
	site: 'https://kkawailab.github.io/kklab-blog',
	base: '/kklab-blog',  // ← 重要！
	output: 'static',
});
```

変更しないでください。これが正しい設定です。

---

## 🎉 完了時の確認

以下のすべてが実行されたら、設定完了です！

```
✅ Astro プロジェクト初期化
✅ GitHub リポジトリにプッシュ
✅ GitHub Actions ワークフロー設定
✅ GitHub Pages デプロイ実行
✅ サイト公開（https://kkawailab.github.io/kklab-blog）
✅ 自動デプロイ確認
✅ メンバーへ案内
```

---

## 📖 参考資料

- [Astro デプロイガイド - GitHub Pages](https://docs.astro.build/en/guides/deploy/github/)
- [GitHub Pages 公式](https://pages.github.com/)
- [GitHub Actions 公式](https://docs.github.com/en/actions)

---

**🚀 GitHub Pages が完全に設定されました！**
