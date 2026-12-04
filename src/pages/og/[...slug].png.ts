// One social card per published post, at /og/<slug>.png. Posts with their
// own `cover` image still get a card, but BlogPost uses the cover instead.
import type { APIRoute, GetStaticPaths } from 'astro';
import type { CollectionEntry } from 'astro:content';
import { pngResponse, renderOgImage } from '../../utils/og';
import { getPosts } from '../../utils/posts';

export const getStaticPaths = (async () => {
	const posts = await getPosts();
	return posts.map((post) => ({ params: { slug: post.id }, props: post }));
}) satisfies GetStaticPaths;

export const GET: APIRoute = async ({ props }) => {
	const { title, pubDate, tags } = (props as CollectionEntry<'blog'>).data;
	const date = pubDate.toLocaleDateString('en-GB', {
		day: 'numeric',
		month: 'short',
		year: 'numeric',
	});
	const meta = [date, ...tags.slice(0, 2).map((t) => `#${t}`)].join(' · ');
	return pngResponse(await renderOgImage({ title, meta }));
};
