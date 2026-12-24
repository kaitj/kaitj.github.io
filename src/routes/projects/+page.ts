import { projects } from '#lib/projects.js';
import type { PageLoad } from './$types';

export const load: PageLoad = () => ({ projects });
