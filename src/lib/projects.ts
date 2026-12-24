import raw from '#lib/data/projects.json';

interface Project {
	name: string;
	description: string;
	repo: string;
	website?: string | null;
	tools: string[];
}

export type ProjectWithImage = Project & { image: string | null };

// JSON entries have inconsistent `website` keys; TS would infer a union of shapes otherwise
const data: Project[] = raw;

// Vite types `query: '?url'` + `eager: true` as Record<string, string> — no cast needed
const images = Object.fromEntries(
	Object.entries(
		import.meta.glob('/src/lib/assets/images/projects/*.{svg,webp}', {
			eager: true,
			query: '?url',
			import: 'default'
		})
	).map(([path, url]) => [path.match(/([^/]+)\.(svg|webp)$/)![1], url])
);

export const projects: ProjectWithImage[] = data.map((p) => ({
	...p,
	image: images[p.name.toLowerCase()] ?? null,
	tools: p.tools.toSorted((a, b) => a.localeCompare(b))
}));
