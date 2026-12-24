<script lang="ts">
	import ogImage from '#lib/assets/images/headshot.jpg?url';
	import ExternalAnchor from '#lib/components/ExternalAnchor.svelte';
	import ProjectCard from '#lib/components/ProjectCard.svelte';
	import PublicationItem from '#lib/components/PublicationItem.svelte';
	import SeoHead from '#lib/components/SeoHead.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	const linkClass = 'underline underline-offset-4 transition-opacity hover:opacity-75';
</script>

<SeoHead
	title="Jason Kai — Senior Scientific Software Developer"
	description="Personal site of Jason Kai, who builds scalable data pipelines, infrastructure, and open-source software."
	path="/"
	image={ogImage}
/>

<div class="container mx-auto max-w-5xl px-4 pb-12">
	<section class="flex flex-col items-center gap-8 pt-10 md:flex-row md:items-start md:gap-14">
		<enhanced:img
			src="#lib/assets/images/headshot.jpg?w=200"
			alt="Headshot of Jason Kai"
			class="size-48 shrink-0 rounded-2xl object-cover md:size-60"
		/>

		<div class="min-w-0 flex-1">
			<h1 class="font-serif text-5xl font-semibold md:text-6xl">Jason Kai</h1>
			<p class="text-muted-foreground mt-3 text-lg md:text-xl">
				Senior Scientific Software Developer, Child Mind Institute
			</p>

			<div class="mt-6 space-y-4 text-lg">
				<p>
					I architect scalable data pipelines for large-scale multi-domain analysis and manage the
					infrastructure behind them, from HPC clusters and self-hosted CI/CD to multi-tenant local
					LLM deployments, along with the observability stacks that monitor them. I'm also an active
					supporter of open-source software, contributing to and maintaining developer tools.
				</p>
				<p>
					I earned my PhD in Medical Biophysics, studying the brain, at the <ExternalAnchor
						href="https://khanlab.ca"
						class={linkClass}
					>
						Khan Computational Imaging Lab
					</ExternalAnchor> (University of Western Ontario), building processing pipelines and applying
					machine learning to high-dimensional datasets, and hold a Bachelor of Engineering in Electrical
					& Biomedical Engineering from McMaster University.
				</p>
			</div>

			<a
				href="mailto:jasonkai7@gmail.com"
				class="bg-primary text-primary-foreground mt-7 inline-flex min-h-11 items-center rounded-lg px-5 font-medium transition-opacity hover:opacity-85"
			>
				Get in touch
			</a>
		</div>
	</section>

	<section class="mt-20">
		<div class="mb-5 flex items-baseline justify-between gap-4">
			<h2 class="font-serif text-2xl font-semibold sm:text-3xl">Selected projects</h2>
			<a href="/projects" class="{linkClass} shrink-0">All projects</a>
		</div>
		<div class="grid gap-3 sm:grid-cols-3 md:gap-5">
			{#each data.projects as project (project.name)}
				<ProjectCard {project} />
			{/each}
		</div>
	</section>

	<section class="mt-20">
		<div class="mb-2 flex items-baseline justify-between gap-4">
			<h2 class="font-serif text-2xl font-semibold sm:text-3xl">Recent publications</h2>
			<a href="/research" class="{linkClass} shrink-0">All publications</a>
		</div>
		{#each data.publications as publication (publication.doi)}
			<PublicationItem {publication} />
		{/each}
	</section>
</div>
