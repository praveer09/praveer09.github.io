// @ts-check

import mdx from '@astrojs/mdx';
import { unified } from '@astrojs/markdown-remark';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig, fontProviders } from 'astro/config';
import rehypeMermaid from '@beoe/rehype-mermaid';

// https://astro.build/config
export default defineConfig({
	site: 'https://praveergupta.in',
	integrations: [mdx(), sitemap()],
	markdown: {
		// Let ```mermaid blocks pass through Astro's Shiki highlighter untouched so
		// rehype-mermaid can transform them (otherwise they're rendered as code).
		syntaxHighlight: { type: 'shiki', excludeLangs: ['mermaid'] },
		// Light and dark code colours, switched by the site theme in global.css
		// (defaultColor: false emits CSS variables instead of fixed colours).
		shikiConfig: {
			themes: { light: 'github-light', dark: 'github-dark' },
			defaultColor: false,
		},
		// Render ```mermaid code blocks to static inline SVG at build time
		// (zero client JS) via headless Chromium, emitting
		// <figure class="beoe mermaid"><svg>…</svg></figure>.
		processor: unified({
			rehypePlugins: [
				[
					/** @type {any} */ (rehypeMermaid),
					{
						strategy: 'inline',
						// Keep SVGO minification but preserve the accessible <title> that
						// Mermaid's accTitle generates (SVGO's preset-default removeTitle
						// would otherwise strip it and leave a dangling aria-labelledby).
						svgo: {
							plugins: [
								{
									name: 'preset-default',
									params: {
										overrides: {
											removeViewBox: false,
											convertShapeToPath: false,
											removeTitle: false,
										},
									},
								},
							],
						},
						mermaidConfig: { theme: 'neutral', fontFamily: 'arial,sans-serif' },
					},
				],
			],
		}),
	},
	vite: {
		plugins: [tailwindcss()],
	},
	fonts: [
		// Serif for headings and reading; sans for navigation and small UI text.
		// Downloaded at build time and served from this site.
		{
			provider: fontProviders.google(),
			name: 'Newsreader',
			cssVariable: '--font-serif',
			weights: [400, 500, 600],
			styles: ['normal', 'italic'],
			subsets: ['latin'],
			fallbacks: ['Georgia', 'serif'],
		},
		{
			provider: fontProviders.google(),
			name: 'Inter',
			cssVariable: '--font-sans',
			weights: [400, 500, 600],
			styles: ['normal'],
			subsets: ['latin'],
			fallbacks: ['system-ui', 'sans-serif'],
		},
	],
});
