# デプロイ修正報告 - GitHub Actions Node.js バージョン問題

## 🔍 問題の発見と解決

### 発生していた問題

GitHub Actions ワークフローでのデプロイが失敗していました。

**エラーメッセージ:**
```
Node.js v20.20.2 is not supported by Astro!
Please upgrade Node.js to a supported version: ">=22.23.4"
```

**原因:**
- GitHub Actions の ubuntu-latest が Node.js v20.20.2 を使用
- Astro v7+ は Node.js >= 22.23.4 が必須
- `withastro/action@v2` が node-version を '20' にオーバーライド

### 実施した修正

#### 修正 1: actions/setup-node を追加

```yaml
- name: Setup Node.js
  uses: actions/setup-node@v4
  with:
    node-version: '22'
```

#### 修正 2: withastro/action に node-version パラメータ追加

```yaml
- name: Install, build, and upload your site
  uses: withastro/action@v2
  with:
    node-version: '22'
```

### 修正後の結果

✅ **デプロイ成功！**

```
✅ ステータス: success
✅ 実行時間: 32 秒
✅ エラー: なし
```

---

## 📋 修正ファイル

**ファイル:** `.github/workflows/deploy.yml`

**修正内容:**
- Node.js セットアップアクション追加
- withastro/action に node-version パラメータ追加

---

## 🔄 これからのデプロイ

修正後は、メンバーがプッシュするたび自動的に：

1. GitHub Actions が実行
2. Node.js v22 で環境構築
3. `npm run build` でサイト生成
4. GitHub Pages へデプロイ
5. 1～3分で公開

**すべて自動化されています！**

---

## 📊 コミット履歴

```
477fbfd - GitHub Actions ワークフロー修正: withastro/action に node-version パラメータ追加
27d3726 - GitHub Actions ワークフローを修正: Node.js バージョン指定
```

---

## ✅ 確認ポイント

以下で正常動作を確認できます：

- **GitHub Actions:** https://github.com/kkawailab/kklab-blog/actions
  - 最新のワークフロー実行が ✅ success

- **GitHub Pages 設定:** https://github.com/kkawailab/kklab-blog/settings/pages
  - `Branch: gh-pages` が表示

- **ブログサイト:** https://kkawailab.github.io/kklab-blog
  - 正常にアクセス可能

---

## 🎓 学んだこと

### GitHub Actions での Astro デプロイ

1. **Node.js バージョン管理が重要**
   - Astro のバージョン要件を確認
   - GitHub Actions のランナーバージョンを把握

2. **アクション間の干渉に注意**
   - 後続のアクションが設定を上書きする可能性
   - 明示的にパラメータを指定

3. **セットアップの順序**
   - Node.js セットアップは早い段階で実行
   - その後のアクションに設定が引き継がれる

---

## 🚀 デプロイ完全解決

これで、GitHub Pages へのデプロイが完全に稼働します！

ゼミメンバーは投稿を追加して git push するだけで、自動的にブログに公開されます。

**ハッピー投稿！** ✨
