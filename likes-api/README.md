# いいね API

ブログ記事の「いいね」の数を保存する API です。Cloudflare Workers と D1（データベース）で動きます。
ブログ本体（GitHub Pages）とは別にデプロイします。`main` へのプッシュでは更新されません。

- ボタン: `src/components/LikeButton.astro`
- API の URL の設定: `src/consts.ts` の `LIKES_API_PRODUCTION_URL`

## 仕組み

| リクエスト | 内容 |
| :--- | :--- |
| `GET /likes/<記事ID>?voter=<ID>` | いいねの数と、その読者が押しているかを返す |
| `POST /likes/<記事ID>`（本文 `{ "voter": "<ID>", "liked": true }`） | いいねを付ける（`false` で取り消す） |

- `voter` は、読者が初めていいねを押したときにブラウザーが作るランダムな ID です（ブラウザーの localStorage に保存）。同じ読者の同じ記事へのいいねを 1 件にするために使います。名前や IP アドレスは保存しません。
- 書き込みは、`wrangler.jsonc` の `ALLOWED_ORIGINS` に書いたサイトからのものだけを受け付けます。
- 同じ IP アドレスからの書き込みは 1 分間に 20 回までです。
- ログインなしで押せる仕組みなので、ブラウザーのデータを消せば同じ人がもう一度押せます。厳密な集計ではありません。

## ローカルで試す

```sh
cd likes-api
npm install
npm run migrate:local   # 初回だけ
npm run dev             # http://localhost:8787 で起動
```

別のターミナルで、ブログを API の URL を指定して起動します。

```sh
PUBLIC_LIKES_API_URL=http://localhost:8787 npx astro dev
```

`PUBLIC_LIKES_API_URL` を指定しない通常のプレビューでは、いいねボタンは表示されません。

## デプロイ

```sh
cd likes-api
npx wrangler login       # 初回だけ
npm run migrate:remote   # migrations/ に追加があったとき
npm run deploy
```

## いいねの数を確認する

```sh
npx wrangler d1 execute kklab-blog-likes --remote \
  --command "SELECT slug, COUNT(*) AS likes FROM likes GROUP BY slug ORDER BY likes DESC"
```
