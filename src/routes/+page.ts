import publications from '#lib/data/publications.json';
import { projects } from '#lib/projects.js';
import type { PageLoad } from './$types';

const selected = ['Neuromaps-PRIME', 'bids2table', 'NiftyOne'];

export const load: PageLoad = () => ({
	// A misspelled name fails the prerender instead of silently dropping a card
	projects: selected.map((name) => projects.find((p) => p.name === name)!),
	// get_publications.py writes these newest first
	publications: publications.slice(0, 3)
});
