<script lang="ts">
	import ExternalAnchor from '#lib/components/ExternalAnchor.svelte';
	import type { ProjectWithImage } from '#lib/projects.js';

	let { project }: { project: ProjectWithImage } = $props();

	const linkClass = 'underline underline-offset-4 transition-opacity hover:opacity-75';
</script>

<article
	class="bg-card border-card-border shadow-card flex flex-col overflow-hidden rounded-xl border"
>
	<div class="border-card-border flex h-36 items-center justify-center border-b p-4 dark:bg-white">
		{#if project.image}
			<img
				src={project.image}
				alt=""
				loading="lazy"
				decoding="async"
				class="h-full w-full object-contain mix-blend-multiply"
			/>
		{:else}
			<span class="font-serif text-2xl text-slate-900 md:text-3xl">{project.name}</span>
		{/if}
	</div>

	<div class="flex flex-1 flex-col gap-2 p-4 md:p-5">
		<h3 class="font-serif text-lg font-semibold break-words md:text-xl">{project.name}</h3>
		<p class="text-muted-foreground">{project.description}</p>
		<p class="text-muted-foreground mt-auto pt-2 text-xs">{project.tools.join(', ')}</p>
		<div class="flex gap-4 text-sm">
			<ExternalAnchor href={project.repo} class={linkClass}>Code</ExternalAnchor>
			{#if project.website}
				<ExternalAnchor href={project.website} class={linkClass}>Website</ExternalAnchor>
			{/if}
		</div>
	</div>
</article>
