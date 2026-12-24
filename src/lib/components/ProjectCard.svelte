<script lang="ts">
	import ExternalAnchor from '#lib/components/ExternalAnchor.svelte';
	import type { ProjectWithImage } from '#lib/projects.js';

	let { project, eager = false }: { project: ProjectWithImage; eager?: boolean } = $props();
</script>

<article
	class="bg-card border-card-border shadow-card flex flex-col overflow-hidden rounded-xl border"
>
	<div class="border-card-border flex h-36 items-center justify-center border-b p-4 dark:bg-white">
		{#if project.image}
			<img
				src={project.image}
				alt=""
				width="320"
				height="112"
				loading={eager ? 'eager' : 'lazy'}
				decoding="async"
				class="h-full w-full object-contain mix-blend-multiply"
			/>
		{:else}
			<!-- Visual stand-in for a logo; the heading below already names the project -->
			<span aria-hidden="true" class="font-serif text-2xl text-slate-900 md:text-3xl">
				{project.name}
			</span>
		{/if}
	</div>

	<div class="flex flex-1 flex-col gap-2 p-4 md:p-5">
		<h3 class="font-serif text-lg font-semibold break-words md:text-xl">{project.name}</h3>
		<p class="text-muted-foreground">{project.description}</p>
		<p class="text-muted-foreground mt-auto pt-2 text-xs">{project.tools.join(', ')}</p>
		<div class="flex gap-4 text-sm">
			<ExternalAnchor href={project.repo} class="text-link">Code</ExternalAnchor>
			{#if project.website}
				<ExternalAnchor href={project.website} class="text-link">Website</ExternalAnchor>
			{/if}
		</div>
	</div>
</article>
