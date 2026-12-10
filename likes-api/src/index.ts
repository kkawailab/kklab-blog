// ブログ記事の「いいね」を数える API（Cloudflare Workers + D1）。
//
//   GET  /likes/<slug>?voter=<id>          → { count, liked }
//   POST /likes/<slug>  { voter, liked }   → { count, liked }
//
// slug は記事のファイル名から .md を除いたもの。voter は読者のブラウザーが作るランダムな ID で、
// 同じ読者が同じ記事に付けられるいいねを 1 件にするためだけに使う。

interface Env {
	DB: D1Database;
	WRITE_LIMITER: RateLimit;
	/** この API を呼び出してよいオリジン（カンマ区切り） */
	ALLOWED_ORIGINS: string;
}

const SLUG_PATTERN = /^[a-z0-9][a-z0-9-]{0,99}$/;
const VOTER_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

const STATE_SQL =
	'SELECT COUNT(*) AS count, COALESCE(SUM(voter = ?1), 0) AS liked FROM likes WHERE slug = ?2';

interface LikeState {
	count: number;
	liked: boolean;
}

function toState(row: { count: number; liked: number } | null | undefined): LikeState {
	return { count: row?.count ?? 0, liked: (row?.liked ?? 0) > 0 };
}

export default {
	async fetch(request, env): Promise<Response> {
		const origin = request.headers.get('Origin');
		const allowedOrigins = env.ALLOWED_ORIGINS.split(',').map((value) => value.trim());
		const originAllowed = origin !== null && allowedOrigins.includes(origin);

		const headers = new Headers({
			'Content-Type': 'application/json; charset=utf-8',
			'Cache-Control': 'no-store',
			Vary: 'Origin',
		});
		if (originAllowed) headers.set('Access-Control-Allow-Origin', origin);
		const json = (body: unknown, status = 200) =>
			new Response(JSON.stringify(body), { status, headers });

		if (request.method === 'OPTIONS') {
			headers.set('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
			headers.set('Access-Control-Allow-Headers', 'Content-Type');
			headers.set('Access-Control-Max-Age', '86400');
			return new Response(null, { status: 204, headers });
		}

		const url = new URL(request.url);
		const match = /^\/likes\/([^/]+)\/?$/.exec(url.pathname);
		if (!match) return json({ error: 'not_found' }, 404);
		const slug = match[1];
		if (!SLUG_PATTERN.test(slug)) return json({ error: 'invalid_slug' }, 400);

		if (request.method === 'GET') {
			const voter = url.searchParams.get('voter') ?? '';
			if (voter !== '' && !VOTER_PATTERN.test(voter)) return json({ error: 'invalid_voter' }, 400);
			const row = await env.DB.prepare(STATE_SQL)
				.bind(voter, slug)
				.first<{ count: number; liked: number }>();
			return json(toState(row));
		}

		if (request.method === 'POST') {
			// ブラウザーからの書き込みは、ブログのページからのものだけを受け付ける。
			if (!originAllowed) return json({ error: 'forbidden_origin' }, 403);

			let body: { voter?: unknown; liked?: unknown };
			try {
				body = await request.json();
			} catch {
				return json({ error: 'invalid_body' }, 400);
			}
			const { voter, liked } = body ?? {};
			if (typeof voter !== 'string' || !VOTER_PATTERN.test(voter)) {
				return json({ error: 'invalid_voter' }, 400);
			}
			if (typeof liked !== 'boolean') return json({ error: 'invalid_liked' }, 400);

			const ip = request.headers.get('CF-Connecting-IP') ?? 'unknown';
			const { success } = await env.WRITE_LIMITER.limit({ key: ip });
			if (!success) return json({ error: 'rate_limited' }, 429);

			const write = liked
				? env.DB.prepare(
						'INSERT OR IGNORE INTO likes (slug, voter, created_at) VALUES (?1, ?2, ?3)',
					).bind(slug, voter, Date.now())
				: env.DB.prepare('DELETE FROM likes WHERE slug = ?1 AND voter = ?2').bind(slug, voter);
			const [, state] = await env.DB.batch<{ count: number; liked: number }>([
				write,
				env.DB.prepare(STATE_SQL).bind(voter, slug),
			]);
			return json(toState(state.results[0]));
		}

		headers.set('Allow', 'GET, POST, OPTIONS');
		return json({ error: 'method_not_allowed' }, 405);
	},
} satisfies ExportedHandler<Env>;
