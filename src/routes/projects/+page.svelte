<script lang="ts">
	import ExternalAnchor from '#lib/components/ExternalAnchor.svelte';
	import ProjectCard from '#lib/components/ProjectCard.svelte';
	import SeoHead from '#lib/components/SeoHead.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<SeoHead
	title="Projects — Jason Kai"
	description="Open-source and research software projects Jason Kai has contributed to."
	path="/projects"
/>

<div class="container mx-auto max-w-5xl px-4 pt-10 pb-12">
	<h1 class="font-serif text-4xl font-semibold md:text-5xl">Projects</h1>
	<p class="text-muted-foreground mt-3 mb-8 text-lg">
		A selection of projects I've contributed to. For a complete list, visit my <ExternalAnchor
			href="https://github.com/kaitj"
			class="text-foreground text-link"
		>
			GitHub
		</ExternalAnchor>.
	</p>

	<!-- Keeps heading levels in order: h1, then this, then the h3 on each card -->
	<h2 class="sr-only">All projects</h2>
	<div class="grid gap-3 sm:grid-cols-2 md:gap-5 lg:grid-cols-3">
		{#each data.projects as project, i (project.name)}
			<!-- The first row is visible on load -->
			<ProjectCard {project} eager={i < 3} />
		{/each}
	</div>
</div>
