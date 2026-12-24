<script lang="ts">
	import ExternalAnchor from '#lib/components/ExternalAnchor.svelte';

	let {
		publication,
		showDoi = false
	}: {
		publication: { title: string; authors: string[]; journal: string; doi: string };
		showDoi?: boolean;
	} = $props();

	const url = $derived(`https://doi.org/${publication.doi}`);
	const me = 'Kai J';

	// Long author lists keep the first three, me, and the last author; `null` marks a gap
	const authors = $derived.by(() => {
		const all = publication.authors;
		if (all.length <= 9) return all;
		return all
			.map((a, i) => (i < 3 || a === me || i === all.length - 1 ? a : null))
			.filter((a, i, list) => a !== null || list[i - 1] !== null);
	});
</script>

<article class="border-border border-b py-4">
	{#if publication.doi}
		<ExternalAnchor
			href={url}
			class="block leading-snug font-semibold underline-offset-4 hover:underline"
		>
			{publication.title}
		</ExternalAnchor>
	{:else}
		<p class="leading-snug font-semibold">{publication.title}</p>
	{/if}
	<p class="text-muted-foreground mt-1.5 text-sm">
		{#each authors as author, i}
			{#if i > 0},
			{/if}
			{#if author === me}
				<strong class="text-foreground">{author}</strong>
			{:else}
				{author ?? '…'}
			{/if}
		{/each}. <em>{publication.journal}</em>.
	</p>
	{#if showDoi && publication.doi}
		<p class="text-muted-foreground mt-1 text-sm break-words">
			doi: <ExternalAnchor href={url} class="text-link">
				{publication.doi}
			</ExternalAnchor>
		</p>
	{/if}
</article>
