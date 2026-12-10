// サイト全体で使う設定値。ここを書き換えるとヘッダー・フッター・RSS などに反映されます。

export const SITE_TITLE = 'KKLab ブログ';
export const SITE_DESCRIPTION =
	'名古屋市立大学 河合勝彦研究室 (KKLab) のゼミブログ。研究の進捗、ゼミ活動の記録、技術メモをメンバーが発信します。';

/** 研究室の名称（フッターの著作権表示など） */
export const LAB_NAME = '河合勝彦研究室 (KKLab)';
/** 研究室の公式サイト */
export const LAB_URL = 'https://kklab.mobi/';
/** このブログの GitHub リポジトリ */
export const REPO_URL = 'https://github.com/kkawailab/kklab-blog';

/** 本番の「いいね」API の URL（`likes-api/` をデプロイしたときに表示される URL） */
const LIKES_API_PRODUCTION_URL = 'https://kklab-blog-likes.katzkawai.workers.dev';

/**
 * 記事の「いいね」を保存する API（`likes-api/` の Cloudflare Worker）の URL。末尾に `/` は付けない。
 * 本番の API はブログの公開 URL からの呼び出しだけを受け付けるため、ローカルのプレビュー（astro dev）では
 * 空にしてボタンを出さない。ローカルで試すときは、`likes-api/` で `npm run dev` を起動し、
 * 環境変数 `PUBLIC_LIKES_API_URL=http://localhost:8787` を付けて astro dev を起動する。
 */
export const LIKES_API_URL: string = (
	import.meta.env.PUBLIC_LIKES_API_URL ?? (import.meta.env.DEV ? '' : LIKES_API_PRODUCTION_URL)
).replace(/\/+$/, '');
