import { getCollection } from 'astro:content';

/** 公開日の新しい順に並べた全記事を返す。 */
export async function getSortedPosts() {
	const posts = await getCollection('blog');
	return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}
