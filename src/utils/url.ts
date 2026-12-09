// サイトは https://kklab.mobi/kklab-blog/ というサブパスで公開されるため、
// サイト内リンクには必ずベースパス（astro.config.mjs の `base`）を付ける。
const base = import.meta.env.BASE_URL.replace(/\/+$/, '');

/** サイト内パス（例: "/blog/"）にベースパスを付けて返す。 */
export function withBase(path: string): string {
	return `${base}${path.startsWith('/') ? path : `/${path}`}`;
}

/** ベースパスを取り除いた現在のパスを返す（例: "/kklab-blog/blog/x/" → "/blog/x/"）。 */
export function stripBase(pathname: string): string {
	const stripped = base && pathname.startsWith(base) ? pathname.slice(base.length) : pathname;
	return stripped.startsWith('/') ? stripped : `/${stripped}`;
}
