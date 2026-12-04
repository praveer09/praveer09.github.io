// Default social card for non-post pages (home, blog index, tags, about).
import type { APIRoute } from 'astro';
import { SITE_DESCRIPTION } from '../consts';
import { pngResponse, renderOgImage } from '../utils/og';

export const GET: APIRoute = async () =>
	pngResponse(
		await renderOgImage({
			title: SITE_DESCRIPTION,
			meta: 'praveergupta.in',
		}),
	);
