import publications from '#lib/data/publications.json';
import { projects } from '#lib/projects.js';
import type { PageLoad } from './$types';

const selected = ['Neuromaps-PRIME', 'bids2table', 'NiftyOne'];

export const load: PageLoad = () => ({
	// A misspelled name fails the prerender instead of silently dropping a card
	projects: selected.map((name) => projects.find((p) => p.name === name)!),
	publications: publications
		.toSorted((a, b) => b.year - a.year || b.month - a.month || b.day - a.day)
		.slice(0, 3)
});
