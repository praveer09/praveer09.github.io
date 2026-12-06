import { getContainerRenderer as getMDXRenderer } from '@astrojs/mdx/container-renderer';
import rss from '@astrojs/rss';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { loadRenderers } from 'astro:container';
import { render } from 'astro:content';
import { SITE_DESCRIPTION, SITE_TITLE } from '../consts';
import { getPosts } from '../utils/posts';

// Feed readers resolve relative URLs unreliably, so make root-relative links
// and image sources absolute.
const absolutise = (html, site) =>
	html.replace(/(\s(?:href|src))="\/(?!\/)/g, `$1="${site.origin}/`);

export async function GET(context) {
	const posts = await getPosts();
	const container = await AstroContainer.create({
		renderers: await loadRenderers([getMDXRenderer()]),
	});
	const items = await Promise.all(
		posts.map(async (post) => {
			const { Content } = await render(post);
			const html = await container.renderToString(Content);
			return {
				title: post.data.title,
				description: post.data.description,
				pubDate: post.data.pubDate,
				categories: post.data.tags,
				link: `/blog/${post.id}/`,
				// Full post, so feed readers can show the whole article.
				content: absolutise(html, context.site),
			};
		}),
	);
	return rss({
		title: SITE_TITLE,
		description: SITE_DESCRIPTION,
		site: context.site,
		items,
	});
}
