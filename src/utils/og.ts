// Social card (Open Graph) image renderer. Builds a 1200×630 PNG at build time
// with Satori (layout → SVG) and resvg (SVG → PNG), so shares on LinkedIn, X,
// Slack etc. get a large, readable preview. No runtime code ships to readers.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { Resvg } from '@resvg/resvg-js';
import satori from 'satori';
import { SITE_TITLE } from '../consts';

export const OG_WIDTH = 1200;
export const OG_HEIGHT = 630;

const fontDir = join(process.cwd(), 'src', 'assets', 'fonts');
const fonts = [
	{
		name: 'Atkinson',
		data: readFileSync(join(fontDir, 'atkinson-regular.woff')),
		weight: 400 as const,
		style: 'normal' as const,
	},
	{
		name: 'Atkinson',
		data: readFileSync(join(fontDir, 'atkinson-bold.woff')),
		weight: 700 as const,
		style: 'normal' as const,
	},
];

const ACCENT = '#2337ff';
const INK = '#0f1219';
const MUTED = '#60739f';

interface CardOptions {
	title: string;
	/** Small line under the author, e.g. "6 Sep 2026 · #ai". */
	meta?: string;
}

// Minimal element helper: Satori takes React-like { type, props } objects, so
// this avoids pulling in React/JSX just to describe one layout.
type Node = { type: string; props: Record<string, unknown> };
const h = (
	type: string,
	style: Record<string, unknown>,
	...children: (Node | string)[]
): Node => ({
	type,
	props: {
		style,
		children: children.length === 1 ? children[0] : children,
	},
});

const titleSize = (title: string) =>
	title.length > 90 ? 52 : title.length > 60 ? 60 : 68;

export async function renderOgImage({ title, meta }: CardOptions) {
	const card = h(
		'div',
		{
			// Satori sizes boxes as content-box: subtract the padding and the
			// left border so the card fits exactly in OG_WIDTH × OG_HEIGHT.
			width: OG_WIDTH - 24 - 144,
			height: OG_HEIGHT - 112,
			display: 'flex',
			flexDirection: 'column',
			paddingTop: 56,
			paddingBottom: 56,
			paddingLeft: 72,
			paddingRight: 72,
			background: '#ffffff',
			borderLeft: `24px solid ${ACCENT}`,
			fontFamily: 'Atkinson',
			color: INK,
		},
		h(
			'div',
			{ fontSize: 30, fontWeight: 700, color: ACCENT, display: 'flex' },
			SITE_TITLE,
		),
		h(
			'div',
			{
				flexGrow: 1,
				fontSize: titleSize(title),
				fontWeight: 700,
				lineHeight: 1.15,
				display: 'flex',
				alignItems: 'center',
			},
			title,
		),
		h(
			'div',
			{ display: 'flex', alignItems: 'center', gap: 24 },
			h(
				'div',
				{
					width: 72,
					height: 72,
					borderRadius: 36,
					background: ACCENT,
					color: '#ffffff',
					fontSize: 30,
					fontWeight: 700,
					display: 'flex',
					alignItems: 'center',
					justifyContent: 'center',
				},
				'PG',
			),
			h(
				'div',
				{ display: 'flex', flexDirection: 'column' },
				h(
					'div',
					{ fontSize: 30, fontWeight: 700, display: 'flex' },
					'Praveer Gupta',
				),
				...(meta
					? [h('div', { fontSize: 26, color: MUTED, display: 'flex' }, meta)]
					: []),
			),
		),
	);

	const svg = await satori(card as never, {
		width: OG_WIDTH,
		height: OG_HEIGHT,
		fonts,
	});
	return new Resvg(svg, { fitTo: { mode: 'width', value: OG_WIDTH } })
		.render()
		.asPng();
}

export const pngResponse = (png: Uint8Array) =>
	new Response(png as BodyInit, { headers: { 'Content-Type': 'image/png' } });
