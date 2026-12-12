import { type CollectionEntry, getCollection } from 'astro:content';

type Post = CollectionEntry<'blog'>;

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

/** Posts published before this year carry an "archive" note. */
export const ARCHIVE_BEFORE_YEAR = 2019;

export const isArchived = (pubDate: Date) =>
	pubDate.getFullYear() < ARCHIVE_BEFORE_YEAR;

const WORDS_PER_MINUTE = 220;

/** Estimated reading time in whole minutes, from the post's Markdown. */
export function readingMinutes(markdown = '') {
	const prose = markdown
		.replace(/^---[\s\S]*?---/, '') // frontmatter
		.replace(/```[\s\S]*?```/g, ' ') // code blocks and diagrams
		.replace(/<[^>]+>/g, ' '); // inline HTML
	const words = prose.split(/\s+/).filter(Boolean).length;
	return Math.max(1, Math.round(words / WORDS_PER_MINUTE));
}

/**
 * Up to `limit` other posts, ranked by how many tags they share with `post`
 * and then by recency. Posts sharing no tags are left out.
 */
export function relatedPosts(post: Post, posts: Post[], limit = 3) {
	const tags = new Set(post.data.tags);
	return posts
		.filter((other) => other.id !== post.id)
		.map((other) => ({
			other,
			shared: other.data.tags.filter((tag) => tags.has(tag)).length,
		}))
		.filter(({ shared }) => shared > 0)
		.sort(
			(a, b) =>
				b.shared - a.shared ||
				b.other.data.pubDate.valueOf() - a.other.data.pubDate.valueOf(),
		)
		.slice(0, limit)
		.map(({ other }) => other);
}

// Tag names are lowercase slugs; these read better with their usual casing.
const TAG_LABELS: Record<string, string> = {
	ai: 'AI',
	devops: 'DevOps',
	rest: 'REST',
	api: 'API',
};

/** A tag slug as readers should see it: "functional-programming" → "Functional programming". */
export function tagLabel(tag: string) {
	if (TAG_LABELS[tag]) return TAG_LABELS[tag];
	const words = tag.split('-').map((w) => TAG_LABELS[w] ?? w);
	const first = words[0] ?? '';
	return [
		first.charAt(0).toUpperCase() + first.slice(1),
		...words.slice(1),
	].join(' ');
}

/** Tags across `posts`, most used first, with how many posts use each. */
export function tagCounts(posts: Post[]) {
	const counts = new Map<string, number>();
	for (const post of posts)
		for (const tag of post.data.tags)
			counts.set(tag, (counts.get(tag) ?? 0) + 1);
	return [...counts]
		.map(([tag, count]) => ({ tag, count }))
		.sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag));
}
