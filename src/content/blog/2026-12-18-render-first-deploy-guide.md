---
title: "Render で初めての Web アプリをデプロイする手順 — 授業やゼミで無料・安価に始めるガイド"
description: "Render 公式ドキュメント（Your First Render Deploy）をもとに、無料枠を使って最初の Web サービスや静的サイトを公開する手順、コーディングエージェントでのプロンプト例、教育用途で始めやすい理由と注意点、初心者向け用語集をまとめます。"
author: "サイト管理者"
pubDate: 2026-12-18
updatedDate: 2026-12-18
heroImage: "../../assets/blog/2026-12-18-render-first-deploy-guide-hero.jpg"
tags: ["ガイド", "アプリ", "ゼミ", "AIエージェント"]
---

先の [Railway の活用記事](../2026-12-18-railway-websites-ideas/) に続いて、もうひとつの有力なクラウドプラットフォームである **Render** のデプロイ手順を紹介します。

Render の公式チュートリアル（[Your First Render Deploy](https://render.com/docs/your-first-deploy)）に沿って、Web アプリや静的サイトを初めてインターネットへ公開する流れと、**授業やゼミなどの教育用途で無料・安価に始めやすいポイント**を整理しました。

## Render が教育用途で始めやすい理由

授業の課題やゼミでのプロトタイプ制作では、「環境構築でつまずきにくいこと」と「まずはお金をかけずに試せること」が重要です。Render には次のような特長があります。

- **支払い登録なしで無料から始められる**: 公式の初回デプロイチュートリアルも無料リソース（Free プラン）だけで完結し、クレジットカード登録や事前課金なしで試せます。
- **静的サイトも動的 Web アプリも無料枠がある**: HTML / CSS / JavaScript の静的サイト（Static Site）だけでなく、Node.js・Python・Ruby・Go・Docker などで動く動的アプリ（Web Service）も無料で公開できます。
- **HTTPS の公開 URL が自動で付く**: デプロイすると専用の `onrender.com` URL と管理済み TLS 証明書（HTTPS）が自動発行されるため、ドメイン取得や証明書設定なしで成果物をすぐ共有できます。
- **データベースも無料枠で試せる**: ワークスペースあたり 1 台まで、マネージド PostgreSQL（Render Postgres）や Redis 互換の Key Value も無料で試用できます。
- **必要になった分だけ安価に有料化できる**: まずは無料の Hobby ワークスペース＋Free インスタンスで始め、常時稼働が必要になったサービスだけ有料コンピュートプランへ個別に切り替えられます（最新の料金は [Render 料金ページ](https://render.com/pricing) を確認してください）。

## まず選ぶ 2 つのサービスタイプ

Render で最初にデプロイするときは、作るものに合わせて次のどちらかを選びます。

| サービスタイプ | 向いているもの | 代表的なフレームワーク例 |
| :--- | :--- | :--- |
| **Static Site（静的サイト）** | HTML / CSS / JavaScript だけで構成されるサイト（ポートフォリオ、ブログ、ドキュメントなど） | Astro、Hugo、Docusaurus、Next.js（静的エクスポート） |
| **Web Service（Web サービス）** | サーバー側の処理があり、HTTP リクエストを受け付けるアプリ（フルスタックアプリ、API サーバーなど） | Express、Next.js、Fastify、Django、FastAPI、Flask、Rails |

## 初めてのデプロイ手順（5 ステップ）

公式ドキュメントに沿って、もっともわかりやすい **Render Dashboard（ブラウザ画面）** を使う手順を確認します。あらかじめ公開したいアプリを GitHub などのリポジトリに置いておきます。

### ステップ 1: 無料アカウントを作成する

[Render](https://render.com/) にアクセスし、無料アカウントを作成します。

### ステップ 2: Git プロバイダーを連携する

Render は GitHub、GitLab、Bitbucket などのリポジトリと連携してデプロイできます。

1. Render の [Account Settings](https://dashboard.render.com/u/settings#account-security) を開き、**Account Security** セクションへ進みます。
2. **Git Deployment Credentials** の **Add credential** をクリックし、利用している Git プロバイダー（GitHub など）を認可します。

### ステップ 3: サービスを新規作成しリポジトリを選ぶ

1. [Render Dashboard](https://dashboard.render.com/) 右上の **+ New** をクリックし、**Web Service** または **Static Site** を選びます。
2. リポジトリ一覧から公開したいリポジトリを選んで **Connect** をクリックします。

### ステップ 4: ビルド・起動設定とプラン（Free）を指定してデプロイ

作成フォームで必要な項目を入力します。

- **Branch**: デプロイ対象のブランチ（例：`main`）。以降、このブランチへプッシュすると自動で再デプロイされます。
- **Root Directory**: リポジトリ内のサブフォルダにアプリがある場合に指定します（通常は空欄のままで問題ありません）。
- **Build Command**: 依存パッケージのインストールやビルドを行うコマンドを指定します。
  - Node.js（Web Service の例）: `npm install`
  - Python（Web Service の例）: `pip install -r requirements.txt`
  - Astro / Next.js / Vue.js（Static Site の例）: `npm install && npm run build`
- **Start Command（Web Service のみ）**: アプリを起動するコマンドを指定します。
  - Node.js の例: `npm start`
  - Python の例: `gunicorn your_application.wsgi`（ローカルでは `flask run` を使うアプリでも、公開時は `gunicorn` のような本番用サーバーを指定します）
- **Publish Directory（Static Site のみ）**: ビルド結果が出力されるフォルダを指定します（例：Astro なら `dist`、Next.js 静的エクスポートなら `out`、Vue / React 系なら `build`）。
- **Compute（Web Service のみ）**: ここで **Free**（0.1 CPU / 512 MB RAM）を選びます。
- **Environment Variables**: API キーや設定値が必要な場合に登録します（あとから追加して再デプロイすることも可能です）。

設定が終わったら画面下部の **Deploy** をクリックします。

### ステップ 5: ログでデプロイ完了を確認する

サービス画面の **Deploys** タブを開くと、ビルドと起動のログがリアルタイムで流れます。

- 成功するとステータスが **Live** になり、`Your service is live`（静的サイトなら `Your site is live`）と表示され、発行された `onrender.com` URL からアクセスできるようになります。
- 失敗した場合はステータスが **Failed** になります。ログでエラー原因を確認し、コードを修正して Git にプッシュすると自動で再デプロイが始まります。

## CLI やコーディングエージェントからのデプロイにも対応

ブラウザ画面（Dashboard）だけでなく、慣れてきたら次の 2 通りの方法でもデプロイできます。

### Render CLI を使う方法

ターミナルから操作したい場合は Render CLI をインストールし、`render login` でログインしたあと、`render services create` でサービスを作成・デプロイできます。

```bash
# 例: Node.js の Web Service を無料プランで作成
render services create \
  --name express-hello-world-example \
  --type web_service \
  --repo https://github.com/render-examples/express-hello-world \
  --runtime node \
  --build-command "npm install" \
  --start-command "npm start" \
  --plan free
```

デプロイ中のログも `render logs --resources <サービスID> --tail` でリアルタイムに確認できます。

### コーディングエージェントを使う方法

Render は Claude Code、Codex、Cursor、OpenCode などのコーディングエージェント向けに公式のスキル（`render-deploy` / `render-debug`）を提供しています。Render CLI をインストールして `render login` を済ませたあと、次のコマンドでスキルを導入し、エージェントを再起動して読み込みます（プライベートリポジトリをデプロイする場合は、先に Render Dashboard で Git プロバイダーを連携しておきます）。

```bash
# Claude Code 向けの導入例（codex / cursor / opencode も指定可能）
render skills install --tool claude --skill render-deploy --skill render-debug
```

導入後は、コーディングエージェントに自然言語のプロンプトで指示するだけで、リポジトリの解析からビルド設定の判断、無料プランでのデプロイやエラー調査まで任せられます。

#### プロンプト例 1: 無料プランで Web Service を初めてデプロイする

公式ドキュメントでは、たとえば次のようなプロンプトが紹介されています（英語でも日本語でも指示できます）。

```text
このリポジトリ（https://github.com/<ユーザー名>/<リポジトリ名>）を、
Render の Free プランで Web Service としてデプロイしてください。
サービス名は "my-seminar-app"、対象ブランチは main にしてください。
リポジトリの構成からビルドコマンドとスタートコマンドを判断し、
デプロイ完了後に公開 URL（onrender.com）と設定内容を教えてください。
有料プランになる設定は選ばないでください。
```

#### プロンプト例 2: 静的サイト（Static Site）を無料で公開する

```text
この Astro（または Vite）のリポジトリを、Render の Static Site として無料で公開してください。
ビルドコマンドと公開ディレクトリをコードから確認して設定し、
デプロイ完了後に公開 URL と実行内容を報告してください。
```

#### プロンプト例 3: デプロイ失敗やエラーの原因をログから調べる

```text
Render にデプロイしたサービス "my-seminar-app" が Failed（または起動エラー）になっています。
render-debug スキルやデプロイログを使って原因を調べ、
初心者にもわかるように原因と修正方針を説明してください。
コードの修正や再デプロイは、私が確認してから進めてください。
```

#### プロンプト例 4: 環境変数の設定を安全に進める

```text
このアプリを Render 上で動かすために必要な環境変数の一覧をコードから調べて教えてください。
実際の API キーやパスワードの値は私自身が Render Dashboard から入力するので、
必要な変数名と用途だけを一覧でまとめてください。
```

#### コーディングエージェントに任せるときの注意点

- **ログインと Git 連携は自分で済ませておく**: `render login` や Render Dashboard での Git プロバイダー連携は、あらかじめ自分の手で完了させておきます。
- **Free プランであることを明記する**: 意図しない課金を防ぐため、「Free プランを使うこと」「有料設定や削除の前には必ず確認すること」をプロンプトに添えておくと安心です。
- **API キーなどの機密情報をプロンプトに直接貼らない**: 秘密情報の値はチャット欄に入力せず、必要な変数名だけを確認して Render Dashboard の Environment 画面から自分で設定します。

## 教育・学習で無料枠を使うときの注意点

Render の無料枠（Free プラン）は授業課題やプロトタイプ検証には非常に便利ですが、本番運用向けではないため次の制限を知っておくと安心です（詳細は [Deploy for Free](https://render.com/docs/free) を参照してください）。

- **15 分間アクセスがないとスリープ（spin down）する**: Free の Web Service は 15 分間通信がないと自動停止し、次のアクセス時に起動まで **約 1 分** かかります。発表やデモの直前に一度アクセスして起こしておくとスムーズです。
- **無料稼働時間は月 750 時間まで**: ワークスペース単位で月 750 時間の無料枠があり、スリープ中は消費されません。上限に達すると翌月まで Free Web Service が一時停止されます。
- **ローカルファイルは再デプロイ・スリープで消える**: Render のファイルシステムは一時的（エフェメラル）なため、アップロード画像やローカルの SQLite ファイルなどは再起動やスリープのたびに失われます。Free の Web Service には永続ディスクを付けられないため、データ保存が必要な場合はデータベースを利用します。
- **無料の Render Postgres は 30 日で期限切れになる**: 無料の PostgreSQL データベース（1 GB 上限・ワークスペースあたり 1 台まで）は作成から **30 日** で期限切れとなり、その後 14 日間の猶予期間を過ぎるとデータごと削除されます。長期間残したい授業成果物やデータは、期限前にバックアップを取るか有料プランを検討してください。
- **無料の Key Value はメモリ上のみ**: 再起動するとデータが消えます。また、Free プランは Static Site・Web Service・Postgres・Key Value が対象で、Cron Job や Background Worker などには利用できません。

## 初心者向け用語集

この記事に登場する Web 開発・クラウド関連の用語を簡単にまとめました。

- **デプロイ**: 自分のパソコンで作った Web サイトやアプリを、サーバー上に配置してインターネットからアクセスできる状態にすること。
- **リポジトリ（Git プロバイダー）**: プログラムのソースコードや変更履歴を保管・共有する場所のこと。GitHub、GitLab、Bitbucket などのサービスが代表的。
- **ブランチ**: リポジトリ内で作業の流れを枝分かれさせて管理する仕組み。通常は公開用の基準ブランチとして `main` が使われる。
- **Static Site（静的サイト） / Web Service（Web サービス）**: あらかじめ作った HTML・CSS・JavaScript をそのまま配信するのが静的サイト、サーバー側でプログラムを実行してリクエストごとに処理を行うのが Web サービス。
- **ビルドコマンド / スタートコマンド**: 「ビルドコマンド」は依存パッケージのインストールや公開用ファイルの生成を行う命令、「スタートコマンド」は出来上がった Web アプリをサーバー上で起動する命令のこと。
- **Publish Directory（公開ディレクトリ）**: 静的サイトをビルドした際に、公開対象となる HTML などのファイルが出力されるフォルダのこと（`dist` や `build`、`out` など）。
- **環境変数（Environment Variables）**: API キーやデータベースの接続先など、プログラムのコードに直接書きたくない設定値を外側から安全に渡す仕組み。
- **TLS / HTTPS**: ブラウザとサーバーの間の通信を暗号化し、盗聴や改ざんを防ぐ仕組み。URL が `https://` で始まる。
- **スリープ（Spin down）**: 無料プランなどで一定時間アクセスがないときにサーバーを一時停止して資源を節約する仕組み。次のアクセス時に再起動するため、最初の表示だけ待ち時間が発生する。
- **エフェメラル（一時的）ファイルシステム**: サーバーの再起動や再デプロイのたびに中身が初期化される保存領域のこと。永続的に残したいデータはデータベースなど別の場所に保存する必要がある。
- **CLI（Command Line Interface）**: マウスで操作する画面（GUI / Dashboard）ではなく、ターミナルに文字コマンドを入力してツールやクラウドサービスを操作する方法。
- **マネージドデータベース（Render Postgres / Key Value）**: データベースの導入や運用をクラウド事業者が代行してくれるサービス。Render では関係データベースの PostgreSQL や、高速なキャッシュなどに使う Redis 互換の Key Value が用意されている。
- **コーディングエージェント**: Claude Code や Codex、Cursor のように、ソースコードの読み書きや CLI コマンドの実行を通じて開発・デプロイ作業を手伝ってくれる AI ツール。
- **プロンプト / スキル（`render-deploy` / `render-debug`）**: AI エージェントに自然言語で伝える指示文を「プロンプト」、Render のデプロイやログ調査の手順をエージェントに覚えさせる公式の拡張機能を「スキル」と呼ぶ。

---

**参考リンク**

- [Your First Render Deploy － Render Docs](https://render.com/docs/your-first-deploy)
- [Deploy for Free － Render Docs](https://render.com/docs/free)
- [Render 公式サイト](https://render.com/)
- [Render 料金ページ](https://render.com/pricing)
- [無料静的ホスティング「Railway Websites」が登場 — ゼミでの Railway 活用を考えてみよう](../2026-12-18-railway-websites-ideas/)
- [初心者向け：Railway CLI を使ってターミナルから Web アプリをデプロイする方法](../2026-12-18-railway-cli-deploy-guide/)
