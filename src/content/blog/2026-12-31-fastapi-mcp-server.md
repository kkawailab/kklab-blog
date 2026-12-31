---
title: "FastAPI で MCP サーバを構築しよう"
description: "FastAPI の API サーバ構築チュートリアルに続き、FastAPI で MCP サーバを構築する方法と、MCP を使う利点を紹介します。"
author: "河合勝彦"
pubDate: 2026-12-31
heroImage: "../../assets/blog/2026-12-31-fastapi-mcp-server-hero.png"
tags: ["ゼミ", "ガイド", "AIエージェント"]
---

FastAPI で API サーバを構築するチュートリアルに続き、MCP サーバを構築する方法を紹介します。

詳しいチュートリアルは **Teams で配布します**。この記事では、FastAPI 公式チュートリアルの次のページをもとに、概要を紹介します。

- [MCP - Model Context Protocol（FastAPI 公式チュートリアル、英語）](https://fastapi.tiangolo.com/tutorial/mcp/)

## MCP とは

MCP（Model Context Protocol）は、AI アプリを外部のデータやツールにつなぐための、オープンソースの標準規格です。[MCP の公式サイト](https://modelcontextprotocol.io/docs/getting-started/intro)では、「AI アプリにとっての USB-C ポートのようなもの」と説明されています。

たとえば、在庫を調べる Python の関数を MCP のツールとして公開すると、AI アシスタントがそれを呼び出して「この商品の在庫はある？」という質問に答えられるようになります。

## MCP を使う利点

- **一度作れば、いろいろな AI から使える**: 接続方法が標準化されているので、AI アプリごとに連携の仕組みを作り直す手間を減らせます。公式サイトでは、対応するアプリとして Claude、ChatGPT、Visual Studio Code、Cursor などが挙げられています。
- **AI がツールを自分で見つけられる**: AI アプリは、サーバにどんなツールがあるかを一覧で取得できます。ツールの名前、引数の型、説明文も一緒に伝わります。
- **AI にできることが増える**: 学習済みの知識だけに頼らず、手元のデータを調べたり、利用者に代わって操作したりできるようになります。
- **API の知識とコードをそのまま生かせる**: FastAPI なら、同じ関数を普通の API と MCP ツールの両方として公開できます。

普通の API が主に「プログラムから使う出口」だとすると、MCP サーバは「AI から使う出口」です。

## 作ってみる

### 1. インストール

`uv` で作ったプロジェクトの中で、MCP 対応の FastAPI を追加します。

```bash
uv add "fastapi[standard,mcp]"
```

### 2. サーバを書く

`main.py` に次のコードを書きます。

```python
from fastapi import FastAPI

app = FastAPI()
mcp = app.mcp()

stock = {"plumbus": 5, "portal-gun": 2}


@mcp.tool
@app.get("/items/{item}/stock")
def get_stock(item: str) -> int:
    """Get the number of units of an item in stock."""
    return stock.get(item, 0)
```

ポイントは 3 つです。

- `app.mcp()` で、`/mcp` に MCP サーバができる
- `@mcp.tool` を付けた関数が、AI から使えるツールになる
- `@app.get(...)` も付けると、同じ関数が普通の API としても動く

関数の説明文（docstring）と型ヒントは AI にも伝わるので、わかりやすく書いておきましょう。

### 3. 動かして確かめる

サーバを起動します。

```bash
uv run fastapi dev
```

別のターミナルを開き、ツールの一覧を取得して、呼び出してみます。

```bash
uv run fastmcp list http://127.0.0.1:8000/mcp
uv run fastmcp call http://127.0.0.1:8000/mcp get_stock item=plumbus
```

一覧に `get_stock` が表示され、呼び出しの結果が `5` になれば成功です。

## 公開する前に: 認証に注意

初期設定では、**MCP サーバにアクセスできる人は誰でもツールを呼び出せます**。

また、FastAPI の `Depends()` で API に付けた認証は、MCP ツールには効きません。同じ関数を両方で公開していても、守られるのは API の側だけです。MCP サーバを守るには、`app.mcp(auth=...)` で別に認証を設定します。

まずは自分のパソコンの中だけで試し、インターネットに公開するときは、公式チュートリアルの「Dependencies and authentication」を読んでからにしましょう。

## おわりに

詳しい手順は、Teams で配布するチュートリアルを見ながら試してみてください。

では、みなさん、よいお年を迎えてください。

---

**参考資料**

- [MCP - Model Context Protocol（FastAPI）](https://fastapi.tiangolo.com/tutorial/mcp/)
- [What is the Model Context Protocol (MCP)?](https://modelcontextprotocol.io/docs/getting-started/intro)
- [「エージェントビルダー」の次は「API 職人」へ](../2026-12-24-api-craftsman/)
