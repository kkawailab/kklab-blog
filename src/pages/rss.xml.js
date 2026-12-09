import rss from '@astrojs/rss';
import { SITE_DESCRIPTION, SITE_TITLE } from '../consts';
import { getSortedPosts } from '../utils/posts';
import { withBase } from '../utils/url';

export async function GET(context) {
	const posts = await getSortedPosts();
	return rss({
		title: SITE_TITLE,
		description: SITE_DESCRIPTION,
		// フィード自体のリンク先はブログのトップ（ベースパス込み）にする。
		site: new URL(withBase('/'), context.site).href,
		items: posts.map((post) => ({
			title: post.data.title,
			description: post.data.description,
			pubDate: post.data.pubDate,
			author: post.data.author,
			categories: post.data.tags,
			link: new URL(withBase(`/blog/${post.id}/`), context.site).href,
		})),
		customData: '<language>ja</language>',
	});
}
