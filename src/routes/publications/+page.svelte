<script lang="ts">
	import PublicationItem from '#lib/components/PublicationItem.svelte';
	import SeoHead from '#lib/components/SeoHead.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<SeoHead
	title="Publications — Jason Kai"
	description="Peer-reviewed publications and preprints by Jason Kai."
	path="/publications"
/>

<div class="container mx-auto max-w-5xl px-4 pt-10 pb-12">
	<h1 class="mb-6 font-serif text-4xl font-semibold md:text-5xl">Publications</h1>

	{#each data.groups as { year, pubs } (year)}
		<section class="mb-6 flex flex-col sm:flex-row sm:gap-8">
			<h2 class="mt-3 w-20 shrink-0 font-serif text-2xl font-semibold">{year}</h2>
			<div class="min-w-0 flex-1">
				{#each pubs as publication (publication.pmid)}
					<PublicationItem {publication} showDoi />
				{/each}
			</div>
		</section>
	{/each}
</div>
