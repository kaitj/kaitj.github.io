import type { PageLoad } from './$types';
import publications from '#lib/data/publications.json';

export const load: PageLoad = () => {
	// get_publications.py writes these newest first, so the years come out in order
	const years = [...new Set(publications.map((p) => p.year))];
	return {
		groups: years.map((year) => ({ year, pubs: publications.filter((p) => p.year === year) }))
	};
};
