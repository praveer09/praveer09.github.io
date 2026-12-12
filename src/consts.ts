// Place any global data in this file.
// You can import this data from anywhere in your site by using the `import` keyword.

export const SITE_TITLE = "Praveer's Musings";
export const SITE_DESCRIPTION =
	'Praveer Gupta writes to think more deeply about solving problems, the craft of building software, and adapting to AI.';

export const LINKEDIN_URL =
	'https://www.linkedin.com/in/praveer-gupta-550159a/';

// Post ids (folder names under src/content/blog) shown under "Start here" on
// the home page, in this order. Change them as better posts arrive.
// How many of the newest (non-archive) posts the Writing page shows in full,
// with descriptions. Older posts move into the table below.
export const LATEST_POSTS_COUNT = 5;

export const FEATURED_POSTS = [
	'keeping-up-with-the-code-an-agentic-workflow-for-reviewing-pull-requests',
	'a-new-way-to-learn-and-build-software',
	'build-once-deploy-many-the-anatomy-of-this-blog',
];

// giscus (GitHub Discussions-backed comments). Fill repoId + categoryId from
// https://giscus.app after enabling Discussions and installing the giscus app.
// While the IDs start with "REPLACE", the Comments island renders nothing.
export const GISCUS = {
	repo: 'praveer09/praveer09.github.io',
	repoId: 'MDEwOlJlcG9zaXRvcnkyMDE4ODk1MA==',
	category: 'Announcements',
	categoryId: 'DIC_kwDOATQPFs4C-kIG',
};

// Cloudflare Web Analytics beacon token (public — it ships in client HTML).
// Get it from Cloudflare dashboard > Analytics & Logs > Web Analytics > add
// praveergupta.in. While it starts with "REPLACE", no beacon is emitted.
// Cloudflare Web Analytics is cookieless, so no consent banner is required.
export const CF_ANALYTICS_TOKEN = '1da7d200941741af88503eebf0c09c7f';
