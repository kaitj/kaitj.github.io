<script lang="ts">
	import ExternalAnchor from '#lib/components/ExternalAnchor.svelte';
	import SeoHead from '#lib/components/SeoHead.svelte';
	import headshot from '#lib/assets/images/headshot.jpg?enhanced';
	import ogImage from '#lib/assets/images/headshot.jpg?url';
</script>

<SeoHead
	title="Jason Kai — Senior Scientific Software Developer"
	description="Personal site of Jason Kai, who builds scalable data pipelines, infrastructure, and open-source software."
	path="/"
	image={ogImage}
/>

<div class="container mx-auto max-w-4xl px-4 py-8 md:py-16">
	<div class="flex flex-col items-center gap-8 md:flex-row md:items-start md:gap-12">
		<div class="my-auto flex shrink-0 flex-col items-center gap-3">
			<enhanced:img
				src={headshot}
				alt="Headshot"
				loading="lazy"
				class="ring-border min-w-48 rounded-full ring-4 md:min-w-56"
			/>
			<div
				class="bg-secondary mt-4 flex w-fit max-w-64 flex-col items-center rounded-lg px-3 py-2 text-center"
			>
				<span class="text-sm leading-snug font-medium"> Senior Scientific Software Developer </span>
				<span class="text-muted-foreground text-xs leading-snug"> Child Mind Institute </span>
			</div>
		</div>

		<div class="space-y-4 text-base md:text-xl">
			<p>
				I architect scalable data pipelines for large-scale multi-domain analysis and manage the
				infrastructure behind them, from HPC clusters and self-hosted CI/CD to multi-tenant local
				LLM deployments, along with the observability stacks that monitor them. I'm also an active
				supporter of open-source software, contributing to and maintaining tooling.
			</p>
			<p>
				I earned my PhD in Medical Biophysics, studying the brain, at the <ExternalAnchor
					href="https://khanlab.ca"
					class="hover:text-primary font-medium underline underline-offset-4"
				>
					Khan Computational Imaging Lab
				</ExternalAnchor> (University of Western Ontario), building processing pipelines and applying
				machine learning to high-dimensional datasets, and hold a Bachelor of Engineering in Electrical
				& Biomedical Engineering from McMaster University.
			</p>
		</div>
	</div>
</div>
