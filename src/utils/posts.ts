import { getCollection } from 'astro:content';

/**
 * Posts to show, newest first. Drafts (`draft: true`) are included only in
 * `astro dev`, so authors can preview them; production builds never contain
 * them.
 */
export async function getPosts() {
	return (await getCollection('blog'))
		.filter((post) => import.meta.env.DEV || !post.data.draft)
		.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}
