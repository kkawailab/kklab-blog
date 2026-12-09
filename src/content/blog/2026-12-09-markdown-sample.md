---
title: "Markdown 記法サンプル"
description: "このブログで使える Markdown の書き方と、実際の表示を確認できる見本記事です。"
author: "ゼミ管理者"
pubDate: 2026-12-09
heroImage: "../../assets/blog-placeholder-1.jpg"
tags: ["ガイド"]
---

記事を書くときの見本です。この記事の元ファイル（`src/content/blog/2026-12-09-markdown-sample.md`）と見比べると、書き方と表示の対応がわかります。

## 見出し

記事のタイトルが一番大きな見出しになるので、本文では `##` から使います。

```markdown
## 大きな見出し
### 中くらいの見出し
#### 小さな見出し
```

## 文字の装飾

**太字**、*斜体*、~~取り消し線~~、`コード` が使えます。

```markdown
**太字**、*斜体*、~~取り消し線~~、`コード`
```

## リスト

- 箇条書き
- 箇条書き
  - 字下げした項目

1. 番号付き
2. 番号付き

```markdown
- 箇条書き
  - 字下げした項目

1. 番号付き
2. 番号付き
```

## リンク

[研究室サイト](https://kklab.mobi/) のように書きます。

```markdown
[研究室サイト](https://kklab.mobi/)
```

## 画像

画像ファイルは `src/assets/blog/` に置き、記事からは `../../assets/blog/ファイル名` で参照します。

![サンプル画像](../../assets/blog/sample.jpg)

```markdown
![サンプル画像](../../assets/blog/sample.jpg)
```

記事の上部に大きく表示するトップ画像は、フロントマターの `heroImage` に同じ形式のパスで指定します。

```yaml
heroImage: "../../assets/blog/sample.jpg"
```

## 引用

> 引用文はこのように表示されます。

```markdown
> 引用文はこのように表示されます。
```

## 表

| 項目 | 内容 | 備考 |
| :--- | :--- | :--- |
| データ数 | 1,000 件 | 前処理済み |
| 精度 | 92.5% | 検証データ |

```markdown
| 項目 | 内容 | 備考 |
| :--- | :--- | :--- |
| データ数 | 1,000 件 | 前処理済み |
| 精度 | 92.5% | 検証データ |
```

## コードブロック

バッククォート 3 つで囲み、言語名を書くと色付けされます。

```python
def mean(values):
    return sum(values) / len(values)

print(mean([1, 2, 3]))
```

## 区切り線

`---` と書くと区切り線になります。

---

以上です。わからないことがあれば[投稿マニュアル](https://github.com/kkawailab/kklab-blog/blob/main/POSTING_GUIDE.md)も参照してください。
